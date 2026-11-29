import { Injectable, inject } from '@angular/core';
import { Observable, defer } from 'rxjs';
import { Paged, Submission, SubmissionListItem, SubmissionQuery, SubmissionStatus } from '../../models';
import { CURRENT_USER } from '../../mock-data/people.data';
import { uid } from '../../mock-data/time';
import { SubmissionsApi } from '../api.contracts';
import { MockDb, respond } from './mock-db';

@Injectable()
export class MockSubmissionsApi extends SubmissionsApi {
  private db = inject(MockDb);

  list(q: SubmissionQuery): Observable<Paged<SubmissionListItem>> {
    return defer(() => {
      let items = this.db.submissions.map((s) => this.db.toListItem(s));
      const search = q.search?.trim().toLowerCase();
      if (search) {
        items = items.filter((s) =>
          [s.insuredName, s.reference, s.broker.name, s.broker.agency, s.lob, s.state].some((v) => v.toLowerCase().includes(search)),
        );
      }
      if (q.status && q.status !== 'all') items = items.filter((s) => s.status === q.status);
      if (q.lob && q.lob !== 'all') items = items.filter((s) => s.lob === q.lob);
      if (q.appetite && q.appetite !== 'all') items = items.filter((s) => s.appetiteFit === q.appetite);
      if (q.assignedToMe) items = items.filter((s) => s.underwriter.id === CURRENT_USER.id);
      const sort = q.sort ?? { field: 'receivedAt', dir: 'desc' };
      items.sort((a, b) => {
        const av = a[sort.field] as unknown as string | number;
        const bv = b[sort.field] as unknown as string | number;
        const r = av > bv ? 1 : av < bv ? -1 : 0;
        return sort.dir === 'asc' ? r : -r;
      });
      const page = q.page ?? 1;
      const pageSize = q.pageSize ?? 50;
      return respond({ items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize });
    });
  }

  get(id: string): Observable<Submission> {
    return defer(() => respond(this.db.submission(id)));
  }

  updateStatus(id: string, status: SubmissionStatus, note?: string): Observable<Submission> {
    return defer(() => {
      const s = this.db.submission(id);
      s.status = status;
      s.timeline.unshift({
        id: uid('t'), at: new Date().toISOString(), channel: 'web', actor: CURRENT_USER.name, kind: 'status',
        text: `Status changed to ${status.replace('_', ' ')}${note ? ` — ${note}` : ''}`,
      });
      return respond(s);
    });
  }

  updateField(id: string, key: string, value: string): Observable<Submission> {
    return defer(() => {
      const s = this.db.submission(id);
      const f = s.extraction.fields.find((x) => x.key === key);
      if (f) {
        f.value = value;
        f.edited = true;
        f.confidence = 1;
      }
      return respond(s);
    });
  }

  resolveMissingInfo(id: string, missingId: string): Observable<Submission> {
    return defer(() => {
      const s = this.db.submission(id);
      const m = s.missingInfo.find((x) => x.id === missingId);
      if (m) m.resolved = true;
      return respond(s);
    });
  }

  addNote(id: string, text: string): Observable<Submission> {
    return defer(() => {
      const s = this.db.submission(id);
      s.timeline.unshift({ id: uid('t'), at: new Date().toISOString(), channel: 'web', actor: CURRENT_USER.name, kind: 'note', text });
      return respond(s);
    });
  }
}
