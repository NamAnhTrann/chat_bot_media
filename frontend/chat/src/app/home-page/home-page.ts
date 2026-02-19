import { Component, ElementRef, ViewChild } from '@angular/core';
import { ChatBot } from '../services/chat-bot';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule, CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  input = '';
  messages: { role: 'user' | 'assistant'; content: string }[] = [];
  constructor(private chatbot_service: ChatBot) {}
    @ViewChild('chatContainer')
  private chatContainer!: ElementRef;

    ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom() {
    if (!this.chatContainer) return;

    const el = this.chatContainer.nativeElement;
    el.scrollTop = el.scrollHeight;
  }
  send() {
    if (!this.input.trim()) return;

    const userMessage = this.input.trim();

    // Add user message immediately
    this.messages.push({
      role: 'user',
      content: userMessage,
    });

    this.input = '';

    this.chatbot_service.chat(userMessage).subscribe({
      next: (res) => {
        this.messages.push({
          role: 'assistant',
          content: res.reply,
        });
      },
      error: () => {
        this.messages.push({
          role: 'assistant',
          content: 'Something went wrong.',
        });
      },
    });
  }
}
