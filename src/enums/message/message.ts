import { MessageType } from '../MessageType';

export interface Message {
  id: number;
  text: string;
  type: MessageType;
}