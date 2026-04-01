import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CliniBillingHistoryComponent } from './clini-billing-history/clini-billing-history.component';
import { CliniListComponent } from './clini-list/clini-list.component';
import { CliniPaidListComponent } from './clini-paid-list/clini-paid-list.component';
import { CliniPaidUnpaidListComponent } from './clini-paid-unpaid-list/clini-paid-unpaid-list.component';
import { LabBillingHistoryComponent } from './lab-billing-history/lab-billing-history.component';
import { LabListComponent } from './lab-list/lab-list.component';
import { LabPaidListComponent } from './lab-paid-list/lab-paid-list.component';
import { LabPaidUnpaidListComponent } from './lab-paid-unpaid-list/lab-paid-unpaid-list.component';
import { PlanPurchaseHistoryComponent } from './plan-purchase-history/plan-purchase-history.component';
import { RadioBillingHistoryComponent } from './radio-billing-history/radio-billing-history.component';
import { RadioListComponent } from './radio-list/radio-list.component';
import { RadioPaidListComponent } from './radio-paid-list/radio-paid-list.component';
import { RadioPaidUnpaidListComponent } from './radio-paid-unpaid-list/radio-paid-unpaid-list.component';

const routes: Routes = [

   //  radiology
   {
    path: "lab-list",
    component: LabListComponent,
  },

  {
    path: "lab-paid-unpaid-list/:user_id",
    component: LabPaidUnpaidListComponent,
  },

  {
    path: "lab-billing-history/:user_id",
    component: LabBillingHistoryComponent,
  },

  {
    path: "lab-paid-list/:user_id",
    component: LabPaidListComponent,
  },

   // Radiology

   {
    path: "radio-list",
    component: RadioListComponent,
  },
  {
    path: 'plan-purchase-history' , component: PlanPurchaseHistoryComponent
  },
  {
    path: "radio-paid-unpaid-list/:user_id",
    component: RadioPaidUnpaidListComponent,
  },

  {
    path: "radio-billing-history/:user_id",
    component: RadioBillingHistoryComponent,
  },
  {
    path: "radio-paid-list/:user_id",
    component: RadioPaidListComponent,
  },

  //  Clinic

  {
    path: "clinic-list",
    component: CliniListComponent,
  },

  {
    path: "clinic-paid-unpaid-list/:user_id",
    component: CliniPaidUnpaidListComponent,
  },

  {
    path: "clinic-billing-history/:user_id",
    component: CliniBillingHistoryComponent,
  },

  {
    path: "clinic-paid-list/:user_id",
    component: CliniPaidListComponent,
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BillingHistoryRoutingModule { }
