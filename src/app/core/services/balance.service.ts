import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BalanceService {
  private balance$ = new BehaviorSubject<number>(500000);

  getBalance(): Observable<number> {
    return this.balance$.asObservable();
  }

  getCurrentBalance(): number {
    return this.balance$.value;
  }

  updateBalance(newBalance: number): void {
    this.balance$.next(newBalance);
  }
}
