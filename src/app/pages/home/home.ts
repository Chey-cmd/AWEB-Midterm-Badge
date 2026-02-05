import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Post } from '../../services/data'; 
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html', // References home.html
  styleUrls: ['./home.css']   // References home.css
})
export class HomeComponent implements OnInit {
  posts$: Observable<Post[]> | undefined;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.posts$ = this.dataService.getPosts();
  }
}