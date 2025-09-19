import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { TransactionsService } from '../../../core/services/transactions.service';
import { ITransaction } from '../../../models/transaction.model';

@Component({
  selector: 'app-notificacion-selector',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './notificacion-selector.component.html',
  styleUrls: ['./notificacion-selector.component.scss']
})
export class NotificacionSelectorComponent implements OnInit {
  recent: ITransaction[] = [];
  cardColors: string[] = [];

  colors = [
    '#FFDDE2',
    '#DFF7DF',
    '#DDEFFD',
    '#FFF4DD',
    '#E7DDFF'
  ];

  constructor(private txService: TransactionsService) { }

  ngOnInit(): void {
    this.txService.getTransacciones().subscribe(txs => {
      this.recent = txs.slice(-10).reverse();//solo mostramos las ultimas 10

      // Asignar colores aleatorios a cada tarjeta
      this.cardColors = this.recent.map(() => {
        const index = Math.floor(Math.random() * this.colors.length);
        return this.colors[index];
      });
    });
  }
}
