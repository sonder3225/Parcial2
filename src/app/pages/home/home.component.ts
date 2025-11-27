import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(private router: Router) {}
  ngOnInit(): void {
    document.body.classList.add('no-scroll-home');
  }
  ngOnDestroy(): void {
    document.body.classList.remove('no-scroll-home');
  }
  navigateToHeroes(): void {
    this.router.navigate(['/heroes']);
  }
}
