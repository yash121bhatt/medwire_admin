import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AuthService } from "src/app/core/service/auth.service";
import { AdminService } from "src/app/services/admin.service";
import { environment } from "src/environments/environment";
import Swal from "sweetalert2";


export interface PeriodicElement {
  no: number;
  img: any;
  clinic_name: string;
  landline_no: number;
  email: string;
  address: string;
  pin: any;
  paid_invoice:string ;
  unpaid_invoice:string;
  document_img: any;
  actions: any;
}

const ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-clini-list',
  templateUrl: './clini-list.component.html',
  styleUrls: ['./clini-list.component.sass']
})
export class CliniListComponent implements OnInit {
  @ViewChild('empTbSort') empTbSort = new MatSort();
  imageURL    = `${environment.documentUrl}`;
  sort: MatSort;
  urlparameter: any;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  displayedColumns: string[] = [
    "no",
    "img",
    "radiology_name",
    "landline_no",
    "email",
    // "address",
    "pin",
    "paid_invoice",
    "unpaid_invoice",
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
    private modalService: NgbModal

  ) {}
  ngOnInit() {
    this.dataSource3.paginator = this.paginator;
    this.billingHistory();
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

  billingHistory(){
    const data ={
      role_id:  8,
      "user_type" : "clinic"
    }
    this.adminService.billingHistory(data).subscribe((res:any)=>{
      console.log('Clinic res------->',res);
      
      this.dataSource3 = res.data;
      console.log('Data Source ------------>',this.dataSource3);
      
      this.dataSource3 = new MatTableDataSource (res.data); 
      this.dataSource3.sort = this.empTbSort;
      this.dataSource3.paginator = this.paginator; 
      console.log('res --->',this.dataSource3);
    },(error:any)=>{
      Swal.fire(
        '',
        error,
        'error'
      )
    })
  }

}
