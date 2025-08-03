import { Injectable } from '@angular/core';
import * as signalR from "@microsoft/signalr";

@Injectable({ providedIn: 'root' })
export class ChatService {
  public messages: { user: string, message: string }[] = [];
  private hubConnection!: signalR.HubConnection;

  public startConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5003/ChatHub') // ✅ Update to your backend URL
      .build();

    this.hubConnection.start()
      .then(() => console.log('SignalR Connected'))
      .catch(err => console.log('Connection Error: ', err));

    this.hubConnection.on('ReceiveMessage', (user: string, message: string) => {
      this.messages.push({ user, message });
    });
  }

  public sendMessage(user: string, message: string) {
    this.hubConnection.invoke('SendMessage', user, message)
      .catch(err => console.error(err));
  }
}
