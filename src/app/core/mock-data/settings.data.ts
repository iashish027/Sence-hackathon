import { AppetiteGuideline, IntegrationStatus } from '../models';
import { minutesAgo } from './time';

export const INTEGRATIONS: IntegrationStatus[] = [
  {
    id: 'outlook', name: 'Microsoft Outlook', description: 'Picks up submissions from your shared mailbox and sends broker emails',
    connected: true, account: 'submissions@northbridge-demo.com', lastSyncAt: minutesAgo(1), health: 'healthy',
    scopes: ['Mail.Read', 'Mail.ReadWrite', 'Mail.Send'],
  },
  {
    id: 'teams', name: 'Microsoft Teams', description: 'Teams chats, nudges and one-click approvals inside Sense',
    connected: true, account: 'Northbridge Underwriting', lastSyncAt: minutesAgo(2), health: 'healthy',
    scopes: ['Chat.ReadWrite', 'ChannelMessage.Send', 'TeamsActivity.Send'],
  },
  {
    id: 'policy_admin', name: 'Policy Administration', description: 'Push bound policies and pull renewals (Guidewire, Duck Creek…)',
    connected: false, health: 'disconnected',
  },
  {
    id: 'rater', name: 'Rating Engine', description: 'Price quotes against your filed rating algorithms',
    connected: true, account: 'Northbridge Rater', lastSyncAt: minutesAgo(9), health: 'healthy',
  },
  {
    id: 'cat_model', name: 'CAT Modelling', description: 'AAL / PML from Verisk, Moody’s RMS or KatRisk',
    connected: true, account: 'Verisk Touchstone', lastSyncAt: minutesAgo(30), health: 'degraded',
  },
  {
    id: 'data_enrichment', name: 'Data Enrichment', description: 'Company details, location hazards & web research',
    connected: true, account: '3 providers', lastSyncAt: minutesAgo(4), health: 'healthy',
  },
];

export const APPETITE_GUIDELINES: AppetiteGuideline[] = [
  { id: 'g1', lob: 'Commercial Property', rule: 'Prohibited classes: petrochemical, fireworks, cannabis cultivation', type: 'hard', enabled: true },
  { id: 'g2', lob: 'Commercial Property', rule: 'TIV above personal authority requires referral', type: 'hard', enabled: true },
  { id: 'g3', lob: 'Commercial Property', rule: 'Coastal (≤ 5 mi) TIV concentration < 40% of schedule', type: 'soft', enabled: true },
  { id: 'g4', lob: 'Commercial Property', rule: 'Sprinklered ≥ 75% of TIV', type: 'soft', enabled: true },
  { id: 'g5', lob: 'Commercial Property', rule: '5-year loss ratio < 45%', type: 'soft', enabled: true },
  { id: 'g6', lob: 'General Liability', rule: 'Residential construction < 15% of receipts', type: 'hard', enabled: true },
  { id: 'g7', lob: 'Commercial Auto', rule: 'Fleet ≤ 150 power units; long-haul ≤ 40%', type: 'hard', enabled: true },
  { id: 'g8', lob: 'Cyber', rule: 'MFA on email & remote access is mandatory', type: 'hard', enabled: true },
  { id: 'g9', lob: 'Umbrella', rule: 'K-12 education excluded', type: 'hard', enabled: true },
];
