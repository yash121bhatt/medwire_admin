import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AdminRoutingModule } from "./admin-routing.module";
import { NgApexchartsModule } from "ng-apexcharts";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatTableModule } from "@angular/material/table";
import {MatSortModule} from '@angular/material/sort';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatSelectModule } from "@angular/material/select";
import { MatMenuModule } from "@angular/material/menu";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ComponentsModule } from "../shared/components/components.module";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatTabsModule } from "@angular/material/tabs";
import { LaboratoryListComponent } from './laboratory-list/laboratory-list.component';
import { ViewPatientComponent } from './view-patient/view-patient.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { EditProfileComponent } from './edit-profile/edit-profile.component';
import {MatTooltipModule} from '@angular/material/tooltip';
import { NotificationComponent } from './notification/notification.component';
import { RadiologyListComponent } from './radiology-list/radiology-list.component';
import { NewPatientComponent } from './new-patient/new-patient.component';
import { RadiologyReportDetailComponent } from './radiology-report-detail/radiology-report-detail.component';
import { LabReportDetailComponent } from './lab-report-detail/lab-report-detail.component';
import { OperatorListComponent } from './operator-list/operator-list.component';
import { AddOperatorComponent } from './add-operator/add-operator.component';
import { EditOperatorComponent } from './edit-operator/edit-operator.component';
import { OperatorPermissionComponent } from './operator-permission/operator-permission.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { ClinicListComponent } from './clinic-list/clinic-list.component';
import { DoctorListComponent } from './doctor-list/doctor-list.component';
import { PricePlanComponent } from './price-plan/price-plan.component';
import { AddPlanComponent } from './add-plan/add-plan.component';
import { MatRadioModule } from "@angular/material/radio";
import { EditPlanComponent } from './edit-plan/edit-plan.component';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { MatTableExporterModule } from 'mat-table-exporter';
@NgModule({
  declarations: [
  
       LaboratoryListComponent,
       ViewPatientComponent,
       MyProfileComponent,
       EditProfileComponent,
       NotificationComponent,
       RadiologyListComponent,
       NewPatientComponent,
       RadiologyReportDetailComponent,
       LabReportDetailComponent,
       OperatorListComponent,
       AddOperatorComponent,
       EditOperatorComponent,
       OperatorPermissionComponent,
       ClinicListComponent,
       DoctorListComponent,
       PricePlanComponent,
       AddPlanComponent,
       EditPlanComponent
  ],
  imports: [
    CommonModule, 
    AdminRoutingModule , 
    NgxDatatableModule ,
    FormsModule, 
    ReactiveFormsModule,
    MatPaginatorModule,
    MatTableModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatMenuModule,
    NgbModule,
    ComponentsModule,
    MatDatepickerModule,
    MatTabsModule,
    MatTooltipModule,
    NgApexchartsModule,
    MatSlideToggleModule,
    MatRadioModule,
    CKEditorModule,
    MatTableExporterModule
  ],
})
export class AdminModule {}
