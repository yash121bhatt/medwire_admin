import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddCommissionComponent } from './add-commission/add-commission.component';
import { CommissionListComponent } from './commission-list/commission-list.component';
import { EditCommissionComponent } from './edit-commission/edit-commission.component';

const routes: Routes = [
  {
    path: 'commission-list' , component:CommissionListComponent
  },
  {
    path: 'add-commission' , component:AddCommissionComponent
  },
  {
    path: 'edit-commission/:id' , component:EditCommissionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommissionForRoutingModule { }
