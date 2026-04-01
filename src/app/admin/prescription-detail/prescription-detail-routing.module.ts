import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrescriptionDetailListComponent } from './prescription-detail-list/prescription-detail-list.component';

const routes: Routes = [
  {
    path: 'prescription-detail-list' ,
    component: PrescriptionDetailListComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrescriptionDetailRoutingModule { }
