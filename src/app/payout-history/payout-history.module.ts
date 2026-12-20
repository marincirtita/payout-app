import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PayoutHistoryRoutingModule } from './payout-history-routing.module';
import { PayoutHistoryComponent } from './payout-history.component';
import { PayoutRowComponent } from './payout-row/payout-row.component';


@NgModule({
  declarations: [
    PayoutHistoryComponent,
    PayoutRowComponent
  ],
  imports: [
    CommonModule,
    PayoutHistoryRoutingModule
  ]
})
export class PayoutHistoryModule { }
