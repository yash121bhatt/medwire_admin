import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';
export interface Reportdoc {
  // image : string;
  doctor_name: String ;
  order_id: String ;
  clinic_name: String ;
  patient_name: string;
  no: number;
  reason : string;
  date : string;
  time_slot : string;
  booking_status : string;
  payment_status : string;
  banking_status : string;
  medwire_status : string;
  payment_id : string;
  medwire_commission : string;
  payment : number;
  file : string;
}
const ELEMENT_DATA: Reportdoc[] = [];


@Component({
  selector: 'app-clini-billing-history',
  templateUrl: './clini-billing-history.component.html',
  styleUrls: ['./clini-billing-history.component.sass']
})
export class CliniBillingHistoryComponent implements OnInit {

 //mat-tablle-filter
 @ViewChild('empTbSort') empTbSort = new MatSort();
 sort: MatSort;
 urlparameter: any;
 ngAfterViewInit() {
   this.dataSource3.sort = this.empTbSort;
 }


 displayedColumns: string[] = [
   "no",
   "order_id",
   // "patient_name",
   // "doctor_name",
   "test_name",
   // "name",
   // "reason",
   "date",
   // "time_slot",
   "booking_status",
   "payment",
   "medwire_commission",
   // "paid_amount",
   "payment_id",
   "payment_status",
   "banking_status",
   "medwire_status",
   // "file",
 ];

 @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
 dataSource3 = new MatTableDataSource(ELEMENT_DATA);
 applyFilter(event: Event) {
   const filterValue = (event.target as HTMLInputElement).value;
   this.dataSource3.filter = filterValue.trim().toLowerCase();
 }

 constructor(

   private fb: FormBuilder,
   private route:ActivatedRoute,
   private adminService: AdminService,
   private router:Router,
   private authService : AuthService,

 ) { }

 ngOnInit(): void {
   this.paymentStatus();
   this.dataSource3.paginator = this.paginator;
 }


 paymentStatus(){
   const data = {
    appointment_ids: this.route.snapshot.paramMap.get('user_id'),
    // 'admin_id' : 1
   }
   this.adminService.paymentStatus(data).subscribe((res:any)=>{
    console.log('res--------->',res);
    
    this.dataSource3 = res.data;
    console.log('Data Source ---------->',this.dataSource3);
    
    this.dataSource3 = new MatTableDataSource (res.data);
    this.dataSource3.sort = this.empTbSort;
    this.dataSource3.paginator = this.paginator; 
   },(error:any)=>{
    Swal.fire(
      '',
      error,
      'error'
    )
   })
  }
  

}

