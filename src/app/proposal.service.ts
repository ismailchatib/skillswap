import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProposalService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  constructor(private http: HttpClient) {}

  submitProposal(jobId: any, data: any) {
    return this.http.post(this.API + '/jobs/' + jobId + '/proposals', data);
  }

  getJobProposals(jobId: any) {
    return this.http.get(this.API + '/jobs/' + jobId + '/proposals');
  }

  acceptProposal(id: any) {
    return this.http.patch(this.API + '/proposals/' + id + '/accept', {});
  }

  getMyBids() {
    return this.http.get(this.API + '/proposals/my-bids');
  }

  deleteProposal(id: any) {
    return this.http.delete(this.API + '/proposals/' + id);
  }
}