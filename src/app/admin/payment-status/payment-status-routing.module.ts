import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentStatusListComponent } from './payment-status-list/payment-status-list.component';

const routes: Routes = [
  {
    path: 'payment-status-list' , component: PaymentStatusListComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentStatusRoutingModule { }
