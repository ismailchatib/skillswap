import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposalService } from '../proposal.service';

@Component({
  selector: 'app-my-bids',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-bids.html',
  styleUrl: './my-bids.css'
})
export class MyBidsComponent {

  bids:any[] = [];

  constructor(private service: ProposalService) {}

  ngOnInit() {
    this.load();
  }

  load() {

    this.service.getMyBids().subscribe({
      next:(res:any)=> this.bids = res,
      error:(err:any)=> alert(err?.error?.error)
    });

  }

  delete(id:any){

    this.service.deleteProposal(id).subscribe({
      next:()=>{
        alert("deleted");
        this.load();
      }
    });

  }

}
