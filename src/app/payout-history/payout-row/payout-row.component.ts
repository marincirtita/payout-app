import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { Payout } from '../../models/payout.models';

@Component({
  selector: 'app-payout-row',
  templateUrl: './payout-row.component.html',
  styleUrls: ['./payout-row.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutRowComponent {
  @Input() payout!: Payout;
  @Output() cancelRequested = new EventEmitter<number>();

  requestCancel(): void {
    this.cancelRequested.emit(this.payout.id);
  }
}
