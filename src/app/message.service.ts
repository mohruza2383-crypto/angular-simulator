import { Injectable } from '@angular/core';
import { IMessage } from './message';
import { MessageType } from '../enums/MessageType';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  public messages: IMessage[] = [];

  private nextId = 1;

  public addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      id: this.nextId++,
      text,
      type
    };

    this.messages.unshift(message);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter(
      message => message.id !== id
    );
  }
}