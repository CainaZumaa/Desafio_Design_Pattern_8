import { Message } from "../Message";

export abstract class MessageDecorator implements Message {
  constructor(protected message: Message) {}

  abstract getContent(): string;
}
