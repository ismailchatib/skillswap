import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  constructor(private http: HttpClient) {}

  searchJobs(filters: any = {}) {
    return this.http.post(this.API + '/jobs/search', filters);
  }

  createJob(data: any) {
    return this.http.post(this.API + '/jobs', data);
  }

  getJobById(id: number | string) {
    return this.http.get(this.API + '/jobs/' + id);
  }

  getMyPostings() {
    return this.http.get(this.API + '/jobs/my-postings');
  }

  completeJob(id: number | string) {
    return this.http.patch(this.API + '/jobs/' + id + '/complete', {});
  }

  updateJob(id: number | string, data: any) {
    return this.http.patch(this.API + '/jobs/' + id, data);
  }
}