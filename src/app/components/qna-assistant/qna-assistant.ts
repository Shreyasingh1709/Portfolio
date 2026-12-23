
import { Component, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { findPortfolioAnswer } from './portfolio-knowledge';

type AssistantMode = 'ai' | 'function';

@Component({
  selector: 'app-qna-assistant',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './qna-assistant.html',
  styleUrl: './qna-assistant.css',
})
export class QnaAssistant {

  private apiUrl = 'https://portfolio-ai-backend-p5uy.onrender.com/chat';

  isOpen = false;
  isThinking = false;
  userInput = '';
  selectedMode: AssistantMode = 'ai';

  messages: { sender: 'user' | 'bot'; text: string }[] = [
    {
      sender: 'bot',
      text: 'Hi! 👋 I am your AI assistant. Ask me anything about my portfolio!'
    }
  ];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  
changeMode(mode: AssistantMode) {
  if (this.isThinking || this.selectedMode === mode) {
    return;
  }

  this.selectedMode = mode;

  // Clear the previous conversation
  this.messages = [];

  // Start a fresh conversation for the selected mode
  this.messages.push({
    sender: 'bot',
    text: mode === 'ai'
      ? '✨ Welcome to Gemini AI! Ask me anything about my portfolio.'
      : '⚡ Welcome to Quick Assistant! Ask me anything about Shreya’s portfolio. I can answer questions about education, skills, projects, internships, and achievements.'
  });

  this.cdr.markForCheck();
}


  sendMessage() {
    const question = this.userInput.trim();

    if (!question || this.isThinking) return;

    this.messages.push({
      sender: 'user',
      text: question
    });

    this.userInput = '';

    if (this.selectedMode === 'function') {
      this.messages.push({
        sender: 'bot',
        text: findPortfolioAnswer(question)
      });

      this.cdr.markForCheck();
      return;
    }

    this.isThinking = true;
    this.cdr.markForCheck();

    this.http.post<{ answer: string }>(
      this.apiUrl,
      { question }
    ).subscribe({
      next: (response) => {
        this.messages.push({
          sender: 'bot',
          text: response.answer || 'The assistant returned an empty answer.'
        });

        this.isThinking = false;
        this.cdr.markForCheck();
      },

      error: () => {
        this.selectedMode = 'function';

        this.messages.push({
          sender: 'bot',
          text:
            'Gemini is currently unavailable. ⚡ Switching to Quick Assistant for this question.\n\n' +
            findPortfolioAnswer(question)
        });

        this.isThinking = false;
        this.cdr.markForCheck();
      }
    });
  }
}
