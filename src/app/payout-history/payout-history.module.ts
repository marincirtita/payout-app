import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PayoutHistoryRoutingModule } from './payout-history-routing.module';
import { PayoutHistoryComponent } from './payout-history.component';


@NgModule({
  declarations: [
    PayoutHistoryComponent
  ],
  imports: [
    CommonModule,
    PayoutHistoryRoutingModule
  ]
})
export class PayoutHistoryModule { }
