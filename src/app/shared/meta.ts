import { ActionKind, AppetiteFit, Channel, SubmissionStatus, TriageBand } from '../core/models';

export interface Meta {
  label: string;
  pill: string;
  icon: string;
}

export const STATUS_META: Record<SubmissionStatus, Meta> = {
  new: { label: 'New', pill: 'pill-info', icon: 'bi-stars' },
  processing: { label: 'Processing', pill: 'pill-primary', icon: 'bi-arrow-repeat' },
  in_review: { label: 'In review', pill: 'pill-primary', icon: 'bi-eye' },
  awaiting_info: { label: 'Awaiting info', pill: 'pill-warning', icon: 'bi-hourglass-split' },
  referred: { label: 'Referred', pill: 'pill-warning', icon: 'bi-person-up' },
  quoted: { label: 'Quoted', pill: 'pill-success', icon: 'bi-file-earmark-check' },
  bound: { label: 'Bound', pill: 'pill-success', icon: 'bi-patch-check-fill' },
  declined: { label: 'Declined', pill: 'pill-neutral', icon: 'bi-x-circle' },
};

export const APPETITE_META: Record<AppetiteFit, Meta> = {
  in: { label: 'In appetite', pill: 'pill-success', icon: 'bi-check-circle-fill' },
  borderline: { label: 'Borderline', pill: 'pill-warning', icon: 'bi-dash-circle-fill' },
  out: { label: 'Out of appetite', pill: 'pill-danger', icon: 'bi-x-circle-fill' },
};

export const BAND_META: Record<TriageBand, Meta & { color: string }> = {
  hot: { label: 'Hot', pill: 'pill-danger', icon: 'bi-fire', color: '#e5484d' },
  warm: { label: 'Warm', pill: 'pill-warning', icon: 'bi-thermometer-half', color: '#d97706' },
  cold: { label: 'Cold', pill: 'pill-info', icon: 'bi-snow', color: '#2e7cf6' },
};

export const CHANNEL_META: Record<Channel, Meta> = {
  outlook: { label: 'Outlook', pill: 'pill-outlook', icon: 'bi-microsoft' },
  teams: { label: 'Teams', pill: 'pill-teams', icon: 'bi-microsoft-teams' },
  web: { label: 'Sense', pill: 'pill-primary', icon: 'bi-window' },
  system: { label: 'System', pill: 'pill-neutral', icon: 'bi-cpu' },
};

export const ACTION_META: Record<ActionKind, Meta> = {
  quote: { label: 'Quote', pill: 'pill-success', icon: 'bi-file-earmark-text' },
  referral_note: { label: 'Referral note', pill: 'pill-warning', icon: 'bi-person-up' },
  decline_letter: { label: 'Decline letter', pill: 'pill-danger', icon: 'bi-x-octagon' },
  broker_email: { label: 'Broker email', pill: 'pill-info', icon: 'bi-envelope' },
  info_request: { label: 'Info request', pill: 'pill-primary', icon: 'bi-question-circle' },
  status_update: { label: 'Status update', pill: 'pill-neutral', icon: 'bi-arrow-left-right' },
};
