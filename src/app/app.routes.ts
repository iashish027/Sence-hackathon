import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  {
    path: '',
    title: 'Sense: AI workbench for underwriters',
    loadComponent: () => import('./features/landing/landing.component').then((m) => m.LandingComponent),
  },
  {
    path: 'app',
    component: ShellComponent,
    // canActivate: [authGuard]  <- add once MSAL / SSO is wired (core/auth)
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard · Sense',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'inbox',
        title: 'Inbox · Sense',
        loadComponent: () => import('./features/inbox/inbox.component').then((m) => m.InboxComponent),
      },
      {
        path: 'submissions',
        title: 'Submissions · Sense',
        loadComponent: () => import('./features/submissions/submission-list.component').then((m) => m.SubmissionListComponent),
      },
      {
        path: 'submissions/:id',
        title: 'Submission · Sense',
        loadComponent: () => import('./features/submissions/submission-detail.component').then((m) => m.SubmissionDetailComponent),
      },
      {
        path: 'sense',
        title: 'Ask Sense',
        loadComponent: () => import('./features/agent/agent.component').then((m) => m.AgentComponent),
      },
      {
        path: 'sense/:conversationId',
        title: 'Ask Sense',
        loadComponent: () => import('./features/agent/agent.component').then((m) => m.AgentComponent),
      },
      {
        path: 'approvals',
        title: 'Approvals · Sense',
        loadComponent: () => import('./features/approvals/approvals.component').then((m) => m.ApprovalsComponent),
      },
      {
        path: 'nudges',
        title: 'Nudges · Sense',
        loadComponent: () => import('./features/nudges/nudges.component').then((m) => m.NudgesComponent),
      },
      {
        path: 'teams',
        title: 'Teams · Sense',
        loadComponent: () => import('./features/teams/teams.component').then((m) => m.TeamsComponent),
      },
      {
        path: 'settings',
        title: 'Settings · Sense',
        loadComponent: () => import('./features/settings/settings.component').then((m) => m.SettingsComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
