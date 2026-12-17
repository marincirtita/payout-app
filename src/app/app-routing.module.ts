import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PayoutRequestComponent } from './payout-request/payout-request.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { GuestGuard } from './guards/guest.guard';

const routes: Routes = [
  { path: '', component: PayoutRequestComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent, canActivate: [GuestGuard] },
  {
    path: 'payout-history',
    canMatch: [AuthGuard], // 6
    loadChildren: () =>
      import('./payout-history/payout-history.module').then(
        (m) => m.PayoutHistoryModule,
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
