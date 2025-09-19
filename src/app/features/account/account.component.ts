import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TransactionsService } from '../../core/services/transactions.service';
import { ITransaction } from '../../models/transaction.model';
import { BalanceService } from '../../core/services/balance.service';


@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent implements OnInit {
  balance = 0;
  recentTransactions: ITransaction[] = [];

  constructor(
    private balanceService: BalanceService,
    private transactionsService: TransactionsService
  ) { }

  ngOnInit(): void {
    this.balanceService.getBalance().subscribe((b) => (this.balance = b));

    this.transactionsService.getTransacciones().subscribe(
      (txs) => (this.recentTransactions = txs.slice(-10).reverse())
    );
  }

  addBalance(): void {
    const newBalance = this.balance + 100000;
    this.balanceService.updateBalance(newBalance);
  }
}
