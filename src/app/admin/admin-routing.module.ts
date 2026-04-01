import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { LaboratoryListComponent } from './laboratory-list/laboratory-list.component';
import { ViewPatientComponent } from "./view-patient/view-patient.component";
import { MyProfileComponent } from "./my-profile/my-profile.component";
import { EditProfileComponent } from "./edit-profile/edit-profile.component";
import { RadiologyListComponent } from "./radiology-list/radiology-list.component";
import { NewPatientComponent } from './new-patient/new-patient.component';
import { RadiologyReportDetailComponent } from './radiology-report-detail/radiology-report-detail.component';
import { LabReportDetailComponent } from './lab-report-detail/lab-report-detail.component';
import { OperatorListComponent } from "./operator-list/operator-list.component";
import { AddOperatorComponent } from "./add-operator/add-operator.component";
import { EditOperatorComponent } from "./edit-operator/edit-operator.component";
import { OperatorPermissionComponent } from "./operator-permission/operator-permission.component";
import { ClinicListComponent } from "./clinic-list/clinic-list.component";
import { DoctorListComponent } from "./doctor-list/doctor-list.component";
import { PricePlanComponent } from "./price-plan/price-plan.component";
import { AddPlanComponent } from "./add-plan/add-plan.component";
import { EditPlanComponent } from "./edit-plan/edit-plan.component";


const routes: Routes = [
  {
    path: 'new-patient' ,
    component: NewPatientComponent
  },
  {
    path: 'lab-report-detail' ,
    component: LabReportDetailComponent
  },
  {
    path: 'radiology-report-detail' ,
    component: RadiologyReportDetailComponent
  },

  {
    path: "billing-history",
    loadChildren: () =>
      import("./billing-history/billing-history.module").then(
        (m) => m.BillingHistoryModule
      ),
  },

  {
    path: "prescription-detail",
    loadChildren: () =>
      import("./prescription-detail/prescription-detail.module").then(
        (m) => m.PrescriptionDetailModule
      ),
  },

  {
    path: "dashboard",
    loadChildren: () =>
      import("./dashboard/dashboard.module").then((m) => m.DashboardModule),
  },
  {
    path: "appointment",
    loadChildren: () =>
      import("./appointment/appointment.module").then(
        (m) => m.AppointmentModule
      ),
  },
  {
    path: "doctors",
    loadChildren: () =>
      import("./doctors/doctors.module").then((m) => m.DoctorsModule),
  },
  {
    path: "staff",
    loadChildren: () =>
      import("./staff/staff.module").then((m) => m.StaffModule),
  },
  {
    path: "patients",
    loadChildren: () =>
      import("./patients/patients.module").then((m) => m.PatientsModule),
  },
  {
    path: "billing",
    loadChildren: () =>
      import("./billing/billing.module").then((m) => m.BillingModule),
  },
  {
    path: "room",
    loadChildren: () => import("./room/room.module").then((m) => m.RoomModule),
  },
  {
    path: "departments",
    loadChildren: () =>
      import("./departments/departments.module").then(
        (m) => m.DepartmentsModule
      ),
  },
  {
    path: "inventory",
    loadChildren: () =>
      import("./inventory/inventory.module").then((m) => m.InventoryModule),
  },
  {
    path: "records",
    loadChildren: () =>
      import("./records/records.module").then((m) => m.RecordsModule),
  },
  {
    path: "ambulance",
    loadChildren: () =>
      import("./ambulance/ambulance.module").then((m) => m.AmbulanceModule),
  },
  {
    path: "pharmacy",
    loadChildren: () =>
      import("./pharmacy/pharmacy.module").then((m) => m.PharmacyModule),
  },
  {
    path: "commission-for",
    loadChildren: () =>
      import("./commission-for/commission-for.module").then((m) => m.CommissionForModule),
  },
  {
    path: "payment-status",
    loadChildren: () =>
      import("./payment-status/payment-status.module").then((m) => m.PaymentStatusModule),
  },
  {
    path: 'laboratory-list' , component: LaboratoryListComponent
  },
  {
    path: 'radiology-list' , component: RadiologyListComponent
  },
  {
    path: 'view-patient/:type' , component: ViewPatientComponent
  },
  {
    path: 'my-profile' , component: MyProfileComponent
  },
  {
    path: 'edit-profile' , component: EditProfileComponent
  },
  {
    path: 'operator-list' , component: OperatorListComponent
  },
  {
    path: 'add-operator' , component: AddOperatorComponent
  },
  {
    path: 'edit-operator/:id' , component: EditOperatorComponent
  },
  {
    path: 'radiology-report-detail/:id' , component: RadiologyReportDetailComponent
  },
  {
    path: 'lab-report-detail/:id' , component: LabReportDetailComponent
  },
  {
    path: 'operator-permission/:type' , component: OperatorPermissionComponent
  },
  {
    path: 'clinic-list' , component: ClinicListComponent
  },
  {
    path: 'doctor-list' , component: DoctorListComponent
  },
  {
    path: 'price-plan' , component: PricePlanComponent
  },
  {
    path: 'add-plan' , component: AddPlanComponent
  },
  {
    path: 'edit-plan/:type' , component: EditPlanComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
