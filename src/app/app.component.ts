import { LocalStorageService } from './local-storage.service';
import { NgTemplateOutlet } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { MessageType } from '../enums/MessageType';
import { MessageService } from './message.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {

  public companyName = 'My Company';

  public advantages = [
    {
      icon: '🧭',
      title: 'Опытный гид',
      description: 'Путешествуй с профессионалами.'
    },
    {
      icon: '🛡️',
      title: 'Безопасный поход',
      description: 'Мы заботимся о твоей безопасности.'
    },
    {
      icon: '🏷️',
      title: 'Лояльные цены',
      description: 'Лучшие предложения для путешествий.'
    }
  ];

  public popularDirections = [
    {
      image: '/lake.png',
      title: 'Озеро возле гор',
      rating: '4.8',
      price: '400 $'
    },
    {
      image: '/night-mountains.png',
      title: 'Ночь в горах',
      rating: '4.9',
      price: '500 $'
    },
    {
      image: '/mountain-yoga.png',
      title: 'Растяжка в горах',
      rating: '5.0',
      price: '230 $'
    }
  ];

  public blogPosts = [
    {
      image: '/italy.png',
      title: 'Красивая Италия, какая она в реальности?',
      description: 'Путешествие по самым красивым уголкам Италии.'
    },
    {
      image: '/flight.png',
      title: 'Долой сомнения! Весь мир открыт для вас',
      description: 'Откройте для себя новые страны и впечатления.'
    },
    {
      image: '/solo-travel.png',
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Полезные советы для самостоятельных путешественников.'
    },
    {
      image: '/india.png',
      title: 'Индия ... летим?',
      description: 'Путешествие в удивительную Индию.'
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

  constructor(
  public messageService: MessageService,
  private localStorageService: LocalStorageService
) {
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
    if (this.timerId) {
      clearInterval(this.timerId);
    }

    if (this.loadingId) {
      clearTimeout(this.loadingId);
    }
  }

  public isPrimaryColor(color: Color): boolean {
    return [
      Color.RED,
      Color.GREEN,
      Color.BLUE
    ].includes(color);
  }

  public saveLastVisit(): void {
  this.localStorageService.setItem(
    'lastVisit',
    new Date().toLocaleString()
  );
}

  public countVisits(): void {
  let count = this.localStorageService.getItem<number>('visits') || 0;
  count++;

  this.localStorageService.setItem('visits', count);
}

  public increaseCounter(): void {
    this.counter++;
  }

  public decreaseCounter(): void {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  public toggleDisplay(): void {
    this.showTimer = !this.showTimer;
  }

  public submitForm(): void {
    this.formMessage =
      `Вы выбрали: ${this.selectedTour}. Количество человек: ${this.peopleCount}`;
  }

  public showSuccess(): void {
    this.messageService.addMessage(
      'Операция выполнена успешно!',
      MessageType.SUCCESS
    );
  }

  public showError(): void {
    this.messageService.addMessage(
      'Произошла ошибка!',
      MessageType.ERROR
    );
  }

  public showWarning(): void {
    this.messageService.addMessage(
      'Внимание!',
      MessageType.WARNING
    );
  }

  public showInfo(): void {
    this.messageService.addMessage(
      'Информационное сообщение',
      MessageType.INFO
    );
  }

}
