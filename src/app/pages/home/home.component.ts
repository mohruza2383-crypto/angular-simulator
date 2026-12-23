import { MessageService } from '../../../enums/message/message.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {

  advantages = [
    {
      icon: '🏔️',
      title: 'Красивые маршруты',
      description: 'Открывайте удивительные места вместе с нами.'
    },
    {
      icon: '👥',
      title: 'Дружная команда',
      description: 'Путешествуйте в компании единомышленников.'
    },
    {
      icon: '🌍',
      title: 'Новые впечатления',
      description: 'Получайте яркие эмоции и воспоминания.'
    }
  ];

    constructor(private messageService: MessageService) {}

  selectedTour = '';
  peopleCount: number | null = null;
  formMessage = '';
  liveText = '';

  submitForm() {
    this.formMessage = `Вы выбрали направление: ${this.selectedTour}. Количество человек: ${this.peopleCount}.`;
  }

}