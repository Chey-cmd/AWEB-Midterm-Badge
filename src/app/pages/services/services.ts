// FIXED IMPORTS
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { DataService, Post } from '../../services/data'; 
import { TruncatePipe } from '../../pipes/truncate-pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent implements OnInit {
  posts$!: Observable<Post[]>;
  searchTerm$ = new BehaviorSubject<string>('');
  filteredPosts$!: Observable<Post[]>;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.posts$ = this.dataService.getPosts();

    // Search Logic
    this.filteredPosts$ = combineLatest([this.posts$, this.searchTerm$]).pipe(
      map(([posts, term]) => {
        const lowerTerm = term.toLowerCase();
        return posts.filter(p => 
          p.title.toLowerCase().includes(lowerTerm) || 
          p.body.toLowerCase().includes(lowerTerm)
        );
      })
    );
  }

  onSearch(event: any) {
    this.searchTerm$.next(event.target.value);
  }
}