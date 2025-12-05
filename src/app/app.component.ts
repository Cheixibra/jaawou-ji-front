import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'jaawou-ji-agency';
  showFooter = true;
  showHeader = true;

  images = [
    {
      imgSrc: 'assets/images/palace.jpg',
      imgAlt: 'logo',
    },
    {
      imgSrc: 'assets/images/new-york.jpg',
      imgAlt: 'logo',
    },
    {
      imgSrc: 'assets/images/paris.jpg',
      imgAlt: 'logo',
    },
    {
      imgSrc: 'assets/images/elephants.jpg',
      imgAlt: 'logo',
    },
  ];

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Masquer le footer et header sur les pages d'authentification
      const isAuthPage = event.url.includes('/login') || event.url.includes('/register');
      this.showFooter = !isAuthPage;
      this.showHeader = !isAuthPage;
    });
  }
}
