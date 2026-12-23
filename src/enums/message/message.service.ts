import { Injectable } from '@angular/core';
import { Message } from './message';
import { MessageType } from '../MessageType';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  messages: Message[] = [];

  showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }

  private addMessage(text: string, type: MessageType): void {
    this.messages.push({
      id: Date.now(),
      text,
      type,
    });
  }
}