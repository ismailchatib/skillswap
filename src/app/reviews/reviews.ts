import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReviewService } from '../review.service';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css'
})
export class ReviewsComponent {

  jobId = '';
  target_id = '';
  rating = '';
  comment = '';

  userId = '';
  reviews:any[] = [];

  constructor(private service: ReviewService) {}

  create(){

    const data = {
      target_id:this.target_id,
      rating:Number(this.rating),
      comment:this.comment
    };

    this.service.createReview(this.jobId,data).subscribe({
      next:()=>alert("created")
    });

  }

  load(){

    this.service.getUserReviews(this.userId).subscribe({
      next:(res:any)=> this.reviews=res
    });

  }

}