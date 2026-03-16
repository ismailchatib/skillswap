import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  constructor(private http: HttpClient) {}

  createReview(jobId: any, data: any) {
    return this.http.post(this.API + '/jobs/' + jobId + '/reviews', data);
  }

  getUserReviews(userId: any) {
    return this.http.get(this.API + '/reviews/user/' + userId);
  }

  getPlatformStats() {
    return this.http.get(this.API + '/platform/stats');
  }

}