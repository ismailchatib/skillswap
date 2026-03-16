import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReviewService } from '../review.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.css'
})
export class StatsComponent {

  stats:any;

  constructor(private service: ReviewService){}

  ngOnInit(){

    this.service.getPlatformStats().subscribe({
      next:(res:any)=> this.stats = res
    });

  }

}
