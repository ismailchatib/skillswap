import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProposalService } from '../proposal.service';

@Component({
  selector: 'app-proposals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proposals.html',
  styleUrl: './proposals.css'
})
export class ProposalsComponent {

  jobId = '';
  price = '';
  cover_letter = '';

  proposals: any[] = [];

  constructor(private service: ProposalService) {}

  submitProposal() {

    const data = {
      price: this.price,
      cover_letter: this.cover_letter
    };

    this.service.submitProposal(this.jobId, data).subscribe({
      next: () => alert('proposal sent'),
      error: (err:any) => alert(err?.error?.error)
    });

  }

  loadProposals() {

    this.service.getJobProposals(this.jobId).subscribe({
      next: (res:any) => this.proposals = res,
      error: (err:any) => alert(err?.error?.error)
    });

  }

  acceptProposal(id:any) {

    this.service.acceptProposal(id).subscribe({
      next: () => {
        alert('accepted');
        this.loadProposals();
      },
      error: (err:any) => alert(err?.error?.error)
    });

  }

}