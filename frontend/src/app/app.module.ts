// ============================================================
// app.module.ts — Root Angular Module
// Declares all components, imports required Angular modules
// ============================================================

import { NgModule }           from '@angular/core';
import { BrowserModule }      from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule }   from '@angular/common/http';

import { AppRoutingModule }   from './app-routing.module';
import { AppComponent }       from './app.component';

// ── Shared Layout Components ─────────────────────────────────
import { HeaderComponent }    from './components/header/header.component';
import { FooterComponent }    from './components/footer/footer.component';

// ── Auth Components ──────────────────────────────────────────
import { LoginComponent }     from './components/login/login.component';
import { RegisterComponent }  from './components/register/register.component';

// ── Job Components ───────────────────────────────────────────
import { JobListComponent }   from './components/job-list/job-list.component';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { ApplyJobComponent }  from './components/apply-job/apply-job.component';

// ── Dashboard ────────────────────────────────────────────────
import { DashboardComponent } from './components/dashboard/dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LoginComponent,
    RegisterComponent,
    JobListComponent,
    JobDetailComponent,
    ApplyJobComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule    // Required for HTTP service calls to our Express backend
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }