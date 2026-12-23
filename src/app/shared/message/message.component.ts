import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../../enums/message/message.service';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  constructor(public messageService: MessageService) {}
}