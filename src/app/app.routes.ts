import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';

import { JobsComponent } from './jobs/jobs';
import { CreateJobComponent } from './create-job/create-job';

import { ProposalsComponent } from './proposals/proposals';
import { MyBidsComponent } from './my-bids/my-bids';

import { ReviewsComponent } from './reviews/reviews';
import { StatsComponent } from './stats/stats';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  { path: 'register', component: RegisterComponent },

  { path: 'jobs', component: JobsComponent },

  { path: 'create-job', component: CreateJobComponent },

  { path: 'proposals', component: ProposalsComponent },

  { path: 'my-bids', component: MyBidsComponent },

  { path: 'reviews', component: ReviewsComponent },

  { path: 'stats', component: StatsComponent }

];