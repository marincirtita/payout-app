import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PayoutHistoryComponent } from './payout-history.component';

const routes: Routes = [{ path: '', component: PayoutHistoryComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PayoutHistoryRoutingModule { }
