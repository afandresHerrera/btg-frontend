import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { ITransaction } from '../../../models/transaction.model';
import { TransactionsService } from '../../../core/services/transactions.service';

@Component({
  selector: 'app-historial-list',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './historial-list.component.html',
  styleUrls: ['./historial-list.component.scss']
})
export class HistorialListComponent implements OnInit {
  displayedColumns = ['id', 'fondoId', 'tipo', 'monto', 'fecha'];
  dataSource: ITransaction[] = [];

  constructor(private transactionsService: TransactionsService) {}

  ngOnInit(): void {
    this.transactionsService.getTransacciones().subscribe(
      txs => this.dataSource = txs
    );
  }
}
