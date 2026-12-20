import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payout, PayoutRequest } from './models/payout.models';

@Injectable({ providedIn: 'root' })
export class PayoutService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  create(request: PayoutRequest): Observable<Payout> {
    return this.http.post<Payout>(`${this.apiUrl}/payouts`, {
      ...request,
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  }

  history(partnerId: string): Observable<Payout[]> {
    return this.http.get<Payout[]>(`${this.apiUrl}/payouts`, {
      params: { partnerId },
    });
  }
  getAll(): Observable<Payout[]> {
    return this.http.get<Payout[]>(`${this.apiUrl}/payouts`);
  }
  cancel(id: number): Observable<Payout> {
    return this.http.patch<Payout>(`${this.apiUrl}/payouts/${id}`, {
      status: 'cancelled',
    });
  }
}
