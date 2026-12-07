import { Injectable } from '@angular/core';
import { Observable, delay, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PayoutService {
  create(payout: object): Observable<{ id: string }> {
    return of({ id: 'PO-' + Math.floor(Math.random() * 10000) }).pipe(
      delay(1500),
      tap(() => console.log('FAKE SERVER: payout saved', payout)),
    );
  }
}
