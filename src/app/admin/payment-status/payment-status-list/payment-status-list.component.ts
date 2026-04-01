import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
export interface Reportdoc {
  // image : string;
  doctor_name: String ;
  image:any;
  order_id: String ;
  clinic_name: String ;
  patient_name: string;
  no: number;
  reason : string;
  appointment_date_time:any;
  time_slot:any;
  booking_status : string;
  // payment_status : string;
  payment_id : string;
  payment : number;
  file : string
}
const ELEMENT_DATA: Reportdoc[] = [];

@Component({
  selector: 'app-payment-status-list',
  templateUrl: './payment-status-list.component.html',
  styleUrls: ['./payment-status-list.component.sass']
})
export class PaymentStatusListComponent implements OnInit {

  //mat-tablle-filter
@ViewChild('empTbSort') empTbSort = new MatSort();
sort: MatSort;
urlparameter: any;
imageURL = `${environment.documentUrl}`;
ngAfterViewInit() {
  this.dataSource3.sort = this.empTbSort;
}


displayedColumns: string[] = [
  "no",
  "profile_image_name",
  "order_id",
  "patient_name",
  "doctor_name",
  "reason",
  "appointment_date",
  "time_slot",
  "booking_status",
  "payment",
  "payment_id",
  // "payment_status",
  
];

@ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
dataSource3 = new MatTableDataSource(ELEMENT_DATA);
applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource3.filter = filterValue.trim().toLowerCase();
}

constructor(
  private modalService: NgbModal,
  private _snackBar: MatSnackBar,
  private authService: AuthService,
  private admin:AdminService 
) { }

ngOnInit(): void {
  this.dataSource3.paginator = this.paginator;
  this.paymentAppointments();
}

paymentAppointments(){
  let data = {
    admin_id : this.authService.currentUserValue.userid,
  }
  this.admin.paymentAppointments(data).subscribe((res:any)=>{
    console.log(res);
    this.dataSource3 = res.data;
    this.dataSource3 = new MatTableDataSource(res.data);
    this.dataSource3.sort = this.empTbSort;
    this.dataSource3.paginator = this.paginator;
  },(error:any)=>{
    console.log(error);
    Swal.fire(
      '',
      error,
      'error'
    )
  });
}

}
