import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { AuthService } from "src/app/core/service/auth.service";
import { AdminService } from "src/app/services/admin.service";
import { environment } from "src/environments/environment";
import Swal from "sweetalert2";


export interface PeriodicElement {
  no: number;
  img: any;
  laboratory_name: string;
  day_interval: string;
  paid_invoice:string ;
  unpaid_invoice:string;
  commision_amount:string;
  actions: any;
}

const ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-lab-paid-unpaid-list',
  templateUrl: './lab-paid-unpaid-list.component.html',
  styleUrls: ['./lab-paid-unpaid-list.component.sass']
})
export class LabPaidUnpaidListComponent implements OnInit {


  @ViewChild('empTbSort') empTbSort = new MatSort();
  imageURL = `${environment.documentUrl}`;
  sort: MatSort;
  urlparameter: any;
  email:any;
  total_unpaid:any;
  total_commission:any;
  start_date:any;
  end_date:any;
  amount:any;
  user_id:any;
  appointment_ids:any;
  user_ID: string;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  displayedColumns: string[] = [
    "no",
    "img",
    "laboratory_name",
    "day_interval",
    "unpaid_invoice",
    "commision_amount",
    "pay_now_payment",
    "actions",
  ];
  dataSource = ELEMENT_DATA;
  dataSource2 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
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
  ) {}
  ngOnInit() {

    this.user_ID =this.route.snapshot.paramMap.get('user_id') ;

    this.unpaidBillingHistory();
    this.dataSource3.paginator = this.paginator;
  }
  //Download-File
  downloadMyFile(){
    const link = document.createElement('a');
    link.setAttribute('target', '_blank');
    link.setAttribute('href', 'abc.net/files/test.ino');
    link.setAttribute('download', `products.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  unpaidBillingHistory(){
    const data = {
      user_id: this.route.snapshot.paramMap.get('user_id')
      }
    this.adminService.unpaidBillingHistory(data).subscribe((res:any)=>{
      console.log(res);
      this.dataSource3 = res.data;
      console.log('total unpaid data',this.dataSource3);
      
      this.dataSource3 = new MatTableDataSource (res.data);
      this.dataSource3.sort = this.empTbSort;
      this.dataSource3.paginator = this.paginator; 
    },(error:any)=>{
      Swal.fire(
        '',
        error,
        'error'
      )
    }
    )
  }

  addBillingUnpaidHistory(user_id,total_unpaid,appointment_ids,email,total_commission,start_date,end_date,amount){

    const data = {
      // user_id: this.route.snapshot.paramMap.get('user_id')
      user_id : user_id,
      appointment_ids : appointment_ids,
      email : email,
      total_unpaid : total_unpaid,
      total_commission : total_commission,
      start_date :start_date,
      end_date : end_date,
      amount : amount,
    }
    console.log('Payment data ------->',data);
    
    this.adminService.addBillingUnpaidHistory(data).subscribe((res:any)=>{
     window.location.href =  res.data.url;
    },(error:any)=>{
      Swal.fire(
        '',
        error,
        'error'
      )
    })

  }

}
