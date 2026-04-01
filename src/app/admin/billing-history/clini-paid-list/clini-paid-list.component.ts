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
  clinic_name: string;
  day_interval: string;
  transaction_id: string;
  payment_date: string;
  paid_invoice:string ;
  unpaid_invoice:string;
  commision_amount:string;
  payment_status:string;
  actions: any;
}

const ELEMENT_DATA: PeriodicElement[] = [];


@Component({
  selector: 'app-clini-paid-list',
  templateUrl: './clini-paid-list.component.html',
  styleUrls: ['./clini-paid-list.component.sass']
})
export class CliniPaidListComponent implements OnInit {

  @ViewChild('empTbSort') empTbSort = new MatSort();
  sort: MatSort;
  urlparameter: any;
  imageURL = `${environment.documentUrl}`;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  displayedColumns: string[] = [
    "no",
    "img",
    "laboratory_name",
    "day_interval",
    "payment_txt_id",
    "payment_date",
    "paid_invoice",
    // "unpaid_invoice",
    "commision_amount",
    "payment_status",
    // "actions",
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
    this.billingPaidHistory();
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


  billingPaidHistory(){
    const data = {
       user_id: this.route.snapshot.paramMap.get('user_id')
      // user_id: this.route.snapshot.params.user_id

    }
    console.log(data);
    
    this.adminService.billingPaidHistory(data).subscribe((res:any)=>{
      console.log('res --->',res);
      
      this.dataSource3 = res.data;
      console.log('data source---->',this.dataSource3);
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

