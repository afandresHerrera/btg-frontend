import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

import { FundsService } from '../../../core/services/funds.service';
import { TransactionsService } from '../../../core/services/transactions.service';
import { IFund } from '../../../models/acount.model';
import { ITransaction } from '../../../models/transaction.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BalanceService } from '../../../core/services/balance.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-fondos-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatProgressSpinnerModule, MatSnackBarModule],
  templateUrl: './fondos-list.component.html',
  styleUrls: ['./fondos-list.component.scss']
})
export class FondosListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'nombre', 'montoMinimo', 'categoria', 'acciones'];
  dataSource: IFund[] = [];
  loading = true;
  saldo = 0;

  constructor(
    private fundsService: FundsService,
    private accountService: BalanceService,
    private transactionsService: TransactionsService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.accountService.getBalance().subscribe({
      next: (s: number) => this.saldo = s,
      error: (e: unknown) => {
        console.error('Error getting balance', e);
      }
    });

    this.fundsService.getFunds().subscribe({
      next: (fondos: IFund[]) => {
        setTimeout(() => {  // simulando 1s de carga
          this.dataSource = fondos;
          this.loading = false;
        }, 750);
      },
      error: (err: unknown) => {
        console.error('Error loading funds', err);
        this.loading = false;
      }
    });

  }

  subscribeToFund(fund: IFund): void {
    if (fund.montoMinimo > this.saldo) {
      this.snackBar.open('Saldo insuficiente', 'Cerrar', {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['snackbar-error']
      });
      return;
    }

    this.loading = true;
    setTimeout(() => { // simulando proceso de suscripción
      const nuevoSaldo = this.saldo - fund.montoMinimo;
      this.accountService.updateBalance(nuevoSaldo);

      const tx: ITransaction = {
        id: Date.now(),
        fondoId: fund.id,
        tipo: 'SUSCRIPCION',
        monto: fund.montoMinimo,
        fecha: new Date()
      };

      this.transactionsService.registrarTransaccion(tx);
      this.snackBar.open(`Suscripción exitosa a ${fund.nombre}`, 'OK', {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['snackbar-success']
      });

      this.loading = false; // ocultar spinner
    }, 550); //
  }

  cancelFund(fund: IFund): void {
    this.loading = true;
    setTimeout(() => {
      const nuevoSaldo = this.saldo + fund.montoMinimo;
      this.accountService.updateBalance(nuevoSaldo);

      const tx: ITransaction = {
        id: Date.now(),
        fondoId: fund.id,
        tipo: 'CANCELACION',
        monto: fund.montoMinimo,
        fecha: new Date()
      };

      this.transactionsService.registrarTransaccion(tx);

      this.snackBar.open(`Cancelación exitosa de ${fund.nombre}`, 'OK', {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['snackbar-success']
      });
      this.loading = false; // ocultar spinner
    }, 750);
  }

}
