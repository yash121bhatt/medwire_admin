import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { NgApexchartsModule } from "ng-apexcharts";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatSelectModule } from "@angular/material/select";
import { MatMenuModule } from "@angular/material/menu";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatTabsModule } from "@angular/material/tabs";
import {MatTooltipModule} from '@angular/material/tooltip';
import { MatTableModule } from "@angular/material/table";
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from "ng-pick-datetime";
import { MatSortModule } from "@angular/material/sort";
import { MatRadioModule } from "@angular/material/radio";
import { MatTableExporterModule } from 'mat-table-exporter';

import { BillingHistoryRoutingModule } from './billing-history-routing.module';
import { ComponentsModule } from "src/app/shared/components/components.module";
import { LabListComponent } from './lab-list/lab-list.component';
import { LabPaidUnpaidListComponent } from './lab-paid-unpaid-list/lab-paid-unpaid-list.component';
import { LabBillingHistoryComponent } from './lab-billing-history/lab-billing-history.component';
import { LabPaidListComponent } from './lab-paid-list/lab-paid-list.component';
import { RadioListComponent } from './radio-list/radio-list.component';
import { RadioPaidUnpaidListComponent } from './radio-paid-unpaid-list/radio-paid-unpaid-list.component';
import { RadioPaidListComponent } from './radio-paid-list/radio-paid-list.component';
import { RadioBillingHistoryComponent } from './radio-billing-history/radio-billing-history.component';
import { CliniListComponent } from './clini-list/clini-list.component';
import { CliniPaidUnpaidListComponent } from './clini-paid-unpaid-list/clini-paid-unpaid-list.component';
import { CliniPaidListComponent } from './clini-paid-list/clini-paid-list.component';
import { CliniBillingHistoryComponent } from './clini-billing-history/clini-billing-history.component';
import { PlanPurchaseHistoryComponent } from './plan-purchase-history/plan-purchase-history.component';


@NgModule({
  declarations: [
    LabListComponent,
    LabPaidUnpaidListComponent,
    LabPaidListComponent,
    LabBillingHistoryComponent,
    RadioListComponent,
    RadioPaidUnpaidListComponent,
    RadioPaidListComponent,
    RadioBillingHistoryComponent,
    CliniListComponent,
    CliniPaidUnpaidListComponent,
    CliniPaidListComponent,
    CliniBillingHistoryComponent,
    PlanPurchaseHistoryComponent
  ],
  imports: [
    CommonModule,
    NgApexchartsModule,
    NgxDatatableModule,
    FormsModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatMenuModule,
    NgbModule,
    MatDatepickerModule,
    MatTabsModule,
    MatTooltipModule,
    MatTableModule,
    CKEditorModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    MatSortModule,
    MatRadioModule,
    MatTableExporterModule,
    ComponentsModule,
    BillingHistoryRoutingModule
  ]
})
export class BillingHistoryModule { }
