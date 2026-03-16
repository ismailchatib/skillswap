import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { JobService } from '../job.service';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class JobsComponent {

  jobs: any[] = [];

  category = '';
  min_budget = '';

  constructor(private jobService: JobService) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {

    const filters: any = {};

    if (this.category.trim() !== '') {
      filters.category = this.category;
    }

    if (this.min_budget.trim() !== '') {
      filters.min_budget = this.min_budget;
    }

    this.jobService.searchJobs(filters).subscribe({
      next: (res: any) => {
        this.jobs = res;
      },
      error: (err: any) => {
        alert(err?.error?.error || 'Error loading jobs');
      }
    });

  }

}