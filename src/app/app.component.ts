import { Color } from '../enums/Color';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName = 'My Company';

  constructor() {
    this.saveLastVisit();
    this.countVisits();
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.RED ||
           color === Color.GREEN ||
           color === Color.BLUE;
  }

  saveLastVisit(): void {
    const date = new Date().toLocaleString();
    localStorage.setItem('lastVisit', date);
  }

  countVisits(): void {
    let count = Number(localStorage.getItem('visits')) || 0;
    count++;
    localStorage.setItem('visits', count.toString());
  }
}