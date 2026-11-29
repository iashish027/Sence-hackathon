import { Injectable, inject } from '@angular/core';
import { Observable, concatMap, defer, delay, from, of, tap } from 'rxjs';
import { MailMessage, PipelineEvent, PipelineStageId } from '../../models';
import { PENDING_EMAIL_SEEDS } from '../../mock-data/submissions.data';
import { buildSubmission } from '../../mock-data/submission.factory';
import { uid } from '../../mock-data/time';
import { MailboxApi } from '../api.contracts';
import { MockDb, respond } from './mock-db';

@Injectable()
export class MockMailboxApi extends MailboxApi {
  private db = inject(MockDb);

  list(): Observable<MailMessage[]> {
    return defer(() => respond([...this.db.mail].sort((a, b) => +new Date(b.receivedAt) - +new Date(a.receivedAt))));
  }

  get(id: string): Observable<MailMessage> {
    return defer(() => respond(this.db.mail.find((m) => m.id === id)!));
  }

  markRead(id: string, isRead: boolean): Observable<void> {
    return defer(() => {
      const m = this.db.mail.find((x) => x.id === id);
      if (m) m.isRead = isRead;
      return respond(undefined as void, 80);
    });
  }

  /** Simulates the server-side ingestion pipeline, emitting progress per stage. */
  process(messageId: string): Observable<PipelineEvent> {
    return defer(() => {
      const mail = this.db.mail.find((m) => m.id === messageId)!;
      const seed = PENDING_EMAIL_SEEDS[messageId];
      const existing = mail.pipeline.submissionId ? this.db.submissions.find((s) => s.id === mail.pipeline.submissionId) : undefined;
      mail.pipeline.state = 'processing';

      if (mail.pipeline.classification === 'Other' || (!seed && !existing)) {
        return this.steps([
          ['received', `Captured message from ${mail.from.address}`],
          ['classify', 'Classified as non-submission (newsletter / other) — skipped', undefined, 'failed'],
        ]).pipe(tap({ complete: () => (mail.pipeline.state = 'not_submission') }));
      }

      const target = existing ?? buildSubmission(seed!);
      const attachments = mail.attachments.length;
      return this.steps([
        ['received', `Captured message + ${attachments} attachment(s) via Graph subscription`],
        ['classify', `${target.isRenewal ? 'Renewal' : 'New Business'} · ${target.lob} (confidence 97%)`],
        ['extract', `Parsed ${target.documents.length} documents → ${target.extraction.fields.length} fields (avg confidence ${Math.round(target.extraction.overallConfidence * 100)}%)`, { fields: target.extraction.fields.length }],
        ['enrich', `Geocoded ${target.locationsCount} location(s); added CAT scores & firmographics`],
        ['appetite', `${target.appetite.fit === 'in' ? 'In appetite' : target.appetite.fit === 'borderline' ? 'Borderline' : 'Out of appetite'} · ${target.appetite.rules.filter((r) => r.result === 'pass').length}/${target.appetite.rules.length} rules passed`],
        ['triage', `Triage score ${target.triage.score} (${target.triage.band}) · ${target.missingInfo.length} missing item(s)`],
        ['route', `Assigned to ${target.underwriter.name} · posted to Teams`, undefined, 'done', target.id],
      ]).pipe(
        tap({
          complete: () => {
            if (!existing) {
              target.status = 'new';
              this.db.submissions.unshift(target);
              this.db.nudges.unshift({
                id: uid('n'), type: 'new_submission', severity: target.triage.band === 'hot' ? 'warning' : 'info',
                title: `New submission triaged – ${target.insuredName}`,
                body: `Score ${target.triage.score} · ${target.appetite.fit === 'in' ? 'In appetite' : 'Borderline'} · ${target.missingInfo.length} missing item(s).`,
                at: new Date().toISOString(), read: false, submissionId: target.id, submissionRef: target.reference,
                deliveredVia: ['teams', 'web'], suggestedAction: { label: 'Open submission', kind: 'open' },
              });
            }
            mail.pipeline = { state: 'completed', submissionId: target.id, classification: target.isRenewal ? 'Renewal' : 'New Business', confidence: 0.97 };
            mail.categories = ['Sense: Processed'];
            mail.attachments.forEach((a) => {
              const n = a.name.toLowerCase();
              a.detectedType = n.includes('sov') ? 'SOV' : n.includes('loss') ? 'Loss Run' : n.includes('acord') ? 'ACORD 125 / 140' : n.includes('app') ? 'Supplemental App' : 'Supporting doc';
            });
          },
        }),
      );
    });
  }

  private steps(
    defs: [PipelineStageId, string, Record<string, number>?, ('done' | 'failed')?, string?][],
  ): Observable<PipelineEvent> {
    return from(defs).pipe(
      concatMap(([stage, message, detail, status, submissionId]) =>
        from([
          { stage, status: 'running', message: 'Working…', at: new Date().toISOString() } as PipelineEvent,
          { stage, status: status ?? 'done', message, detail, submissionId, at: new Date().toISOString() } as PipelineEvent,
        ]).pipe(concatMap((e, i) => of(e).pipe(delay(i === 0 ? 120 : 650 + Math.random() * 500)))),
      ),
    );
  }
}
