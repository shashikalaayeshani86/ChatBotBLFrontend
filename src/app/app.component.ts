// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { ChatService } from './chat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  // <-- Import CommonModule



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,   // <-- Add this
  imports:  [FormsModule, CommonModule]  // <-- also import any modules used in the template, like FormsModule for ngModel

})
export class AppComponent implements OnInit {
  user = 'You';
  message = '';
  title = 'ChatBotUI';

  constructor(public chatService: ChatService) {}

  ngOnInit(): void {
    this.chatService.startConnection();
  }

  send() {
    if (this.message.trim()) {
      this.chatService.sendMessage(this.user, this.message);
      this.message = '';
    }
  }
}
