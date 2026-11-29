import { Submission, SubmissionListItem } from '../../models';

/**
 * DTO -> domain mappers.
 *
 * If the backend returns exactly the domain shape these are identity functions.
 * When the API differs (snake_case, nested objects, different enums), adapt here.
 * The rest of the app stays unchanged. Example:
 *
 *   export function mapSubmission(dto: SubmissionDto): Submission {
 *     return {
 *       id: dto.submission_id,
 *       insuredName: dto.insured?.name,
 *       triage: { score: dto.triage_score, band: bandFor(dto.triage_score), ... },
 *       ...
 *     };
 *   }
 */
export function mapSubmission(dto: unknown): Submission {
  return dto as Submission;
}

export function mapSubmissionListItem(dto: unknown): SubmissionListItem {
  return dto as SubmissionListItem;
}
