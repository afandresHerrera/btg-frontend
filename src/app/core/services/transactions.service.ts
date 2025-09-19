
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ITransaction } from '../../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {
  private transacciones$ = new BehaviorSubject<ITransaction[]>([]);

  getTransacciones(): Observable<ITransaction[]> {
    return this.transacciones$.asObservable();
  }

  registrarTransaccion(tx: ITransaction): void {
    const actuales = this.transacciones$.value;
    this.transacciones$.next([...actuales, tx]);
  }
}
