import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { JobService } from '../job.service';

@Component({
  selector: 'app-create-job',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-job.html',
  styleUrl: './create-job.css'
})
export class CreateJobComponent {

  title = '';
  description = '';
  budget = '';
  category = '';

  constructor(
    private jobService: JobService,
    private router: Router
  ) {}

  createJob() {

    const data = {
      title: this.title,
      description: this.description,
      budget: this.budget,
      category: this.category
    };

    this.jobService.createJob(data).subscribe({

      next: () => {
        alert("Job created");
        this.router.navigate(['/jobs']);
      },

      error: (err: any) => {
        alert(err?.error?.error || "Error");
      }

    });

  }

}