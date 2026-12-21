import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, of } from 'rxjs';
import { Payout } from '../models/payout.models';
import { PayoutService } from '../payout.service';

interface PayoutListState {
  loading: boolean;
  error: boolean;
  payouts: Payout[];
}

@Component({
  selector: 'app-payout-history',
  templateUrl: './payout-history.component.html',
  styleUrls: ['./payout-history.component.css'],
})
export class PayoutHistoryComponent implements OnInit {
  private stateSubject = new BehaviorSubject<PayoutListState>({
    loading: true,
    error: false,
    payouts: [],
  });
  state$: Observable<PayoutListState> = this.stateSubject.asObservable();

  constructor(private payoutService: PayoutService) {}

  ngOnInit(): void {
    this.payoutService
      .getAll()
      .pipe(
        map((payouts) => ({ loading: false, error: false, payouts })),
        catchError(() => of({ loading: false, error: true, payouts: [] })),
      )
      .subscribe((state) => this.stateSubject.next(state));
  }

  onCancelRequested(id: number): void {
    this.payoutService.cancel(id).subscribe({
      next: (updated) => {
        const current = this.stateSubject.value;
        this.stateSubject.next({
          ...current,
          payouts: current.payouts.map((p) =>
            p.id === updated.id ? updated : p,
          ),
        });
      },
      error: () => console.error('Cancel failed for payout', id),
    });
  }

  trackById(index: number, payout: Payout): number {
    return payout.id;
  }
}
