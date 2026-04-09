// ============================================================
// app-routing.module.ts — Angular Router Configuration
// Defines all application routes and applies AuthGuard
// ============================================================

import { NgModule }              from '@angular/core';
import { RouterModule, Routes }  from '@angular/router';

import { LoginComponent }        from './components/login/login.component';
import { RegisterComponent }     from './components/register/register.component';
import { JobListComponent }      from './components/job-list/job-list.component';
import { JobDetailComponent }    from './components/job-detail/job-detail.component';
import { ApplyJobComponent }     from './components/apply-job/apply-job.component';
import { DashboardComponent }    from './components/dashboard/dashboard.component';
import { AuthGuard }             from './services/auth.guard';

/*
 * How Angular Routing works here:
 * - RouterModule.forRoot(routes) sets up the router at app level.
 * - Each Route maps a URL path to a component.
 * - canActivate: [AuthGuard] protects routes from unauthenticated access.
 * - The <router-outlet> in app.component.html renders the matched component.
 */
const routes: Routes = [
  // ── Public Routes ──────────────────────────────────────────
  { path: '',        redirectTo: 'jobs',  pathMatch: 'full' },
  { path: 'login',   component: LoginComponent    },
  { path: 'register',component: RegisterComponent },

  // ── Protected Routes (require login) ───────────────────────
  { path: 'jobs',           component: JobListComponent,   canActivate: [AuthGuard] },
  { path: 'jobs/:id',       component: JobDetailComponent, canActivate: [AuthGuard] },
  { path: 'jobs/:id/apply', component: ApplyJobComponent,  canActivate: [AuthGuard] },
  { path: 'dashboard',      component: DashboardComponent, canActivate: [AuthGuard] },

  // ── Fallback ────────────────────────────────────────────────
  { path: '**', redirectTo: 'jobs' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }