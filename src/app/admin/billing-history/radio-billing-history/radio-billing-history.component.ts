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
  test_name : string ;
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
  payment : number;
  medwire_commission:string;
  file : string;
}
const ELEMENT_DATA: Reportdoc[] = [];
@Component({
  selector: 'app-radio-billing-history',
  templateUrl: './radio-billing-history.component.html',
  styleUrls: ['./radio-billing-history.component.sass']
})
export class RadioBillingHistoryComponent implements OnInit {

  //mat-tablle-filter
  @ViewChild('empTbSort') empTbSort = new MatSort();
  sort: MatSort;
  urlparameter: any;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }


  displayedColumns: string[] = [
    "no",
    "id",
    "test_name",
    "date",
    "status",
    "payment",
    "payment_id",
    "payment_status",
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
    this.dataSource3.paginator = this.paginator;
    this.paymentStatus();
  }

  paymentStatus(){
    const data = {
     appointment_ids: this.route.snapshot.paramMap.get('user_id'),
     user_type:'radiology'
    }
    this.adminService.appointmentListunpaid
      (data).subscribe((res:any)=>{
      console.log('res------->',res);
      this.dataSource3 = res.data;
      console.log('Data Source ----------->',this.dataSource3);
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


