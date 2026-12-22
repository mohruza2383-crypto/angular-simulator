import { MessageComponent } from './shared/message/message.component';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { FooterComponent } from './layout/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, FooterComponent, HeaderComponent, RouterOutlet, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {

  public companyName = 'My Company';

  public advantages = [
    {
      icon: '🧭',
      title: 'Опытный гид',
      description: 'Профессиональный гид поможет сделать путешествие комфортным.'
    },
    {
      icon: '🛡️',
      title: 'Безопасный поход',
      description: 'Безопасность и комфорт на протяжении всего маршрута.'
    },
    {
      icon: '🏷️',
      title: 'Лояльные цены',
      description: 'Доступные цены на наши туристические программы.'
    }
  ];

  public currentDate = new Date().toLocaleString();
  public counter = 0;
  public showTimer = true;

  public selectedTour = '';
  public peopleCount: number | null = null;
  public liveText = '';
  public formMessage = '';

  public isLoading = true;

  private timerId: ReturnType<typeof setInterval> | undefined;
  private loadingId: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.saveLastVisit();
    this.countVisits();
  }

  public ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.currentDate = new Date().toLocaleString();
    }, 1000);

    this.loadingId = setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  public ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
    if (this.loadingId) clearTimeout(this.loadingId);
  }

  public isPrimaryColor(color: Color): boolean {
    return color === Color.RED ||
      color === Color.GREEN ||
      color === Color.BLUE;
  }

  public saveLastVisit(): void {
    localStorage.setItem('lastVisit', new Date().toLocaleString());
  }

  public countVisits(): void {
    let count = Number(localStorage.getItem('visits')) || 0;
    count++;
    localStorage.setItem('visits', count.toString());
  }

  public increaseCounter(): void {
    this.counter++;
  }

  public decreaseCounter(): void {
    if (this.counter > 0) this.counter--;
  }

  public toggleDisplay(): void {
    this.showTimer = !this.showTimer;
  }

  public submitForm(): void {
    this.formMessage = 'Заявка подготовлена!';
  }
}
