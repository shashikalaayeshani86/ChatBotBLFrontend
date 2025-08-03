// src/app/chat.service.ts
import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Console } from 'node:console';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private hubConnection!: signalR.HubConnection;

  public messages: { user: string, message: string }[] = [];

  public startConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5003/ChatHub') // back-end URL
      .build();

    this.hubConnection.start().then(() => {
      console.log('SignalR Connected');
    });

    this.hubConnection.on('ReceiveMessage', (user: string, message: string) => {
      console.log('Received:', user, message);
      this.messages.push({ user, message });
    });
  }

  public sendMessage(user: string, message: string) {
    console.log('Sent:');
    this.hubConnection.invoke('SendMessage', user, message);
    
    
  }
}
