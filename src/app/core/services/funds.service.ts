import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IFund } from '../../models/acount.model';


@Injectable({
  providedIn: 'root'
})
export class FundsService  {
  private apiUrl = 'assets/mock-data/funds.json';

  constructor(private http: HttpClient) { 

    console.log(this.apiUrl);
    
  }

  getFunds(): Observable<IFund[]> {
    return this.http.get<IFund[]>(this.apiUrl);
  }
}
