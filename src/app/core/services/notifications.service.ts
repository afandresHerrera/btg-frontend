import { Injectable } from '@angular/core';
import { MethodNotification } from '../../models/notifications.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {

  private metodo: MethodNotification = 'EMAIL';


  constructor() { }

  setMethod(metodo: MethodNotification): void {
    this.metodo = metodo;
  }

  getMethod(): MethodNotification {
    return this.metodo;
  }

  sendNotification(mensaje: string): void {
    console.log(`Notificación por ${this.metodo}: ${mensaje}`);
  }

}

