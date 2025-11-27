import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.css']
})
export class BottomNavComponent {
  currentUrl: string = '';
  constructor(private _router: Router) {
    this.currentUrl = this._router.url || '';
    // update on navigation
    this._router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.currentUrl = e.urlAfterRedirects || e.url || '';
    });
  }

  go(path: string){
    // 'explorar' should navigate to home
    if (path === 'explorar') this._router.navigate(['/home']);
    else this._router.navigate([`/${path}`]);
  }

  isActive(path: string){
    if (path === 'explorar') return this.currentUrl === '/' || this.currentUrl.startsWith('/home');
    return this.currentUrl.startsWith(`/${path}`);
  }
}
