import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PayoutRequestComponent } from './payout-request/payout-request.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: PayoutRequestComponent, canActivate: [AuthGuard] },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
