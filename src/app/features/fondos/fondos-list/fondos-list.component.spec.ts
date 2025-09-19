import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FondosListComponent } from './fondos-list.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FundsService } from '../../../core/services/funds.service';
import { BalanceService } from '../../../core/services/balance.service';
import { TransactionsService } from '../../../core/services/transactions.service';
import { provideHttpClient } from '@angular/common/http';

describe('FondosListComponent', () => {
  let component: FondosListComponent;
  let fixture: ComponentFixture<FondosListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FondosListComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        FundsService,
        BalanceService,
        TransactionsService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FondosListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
