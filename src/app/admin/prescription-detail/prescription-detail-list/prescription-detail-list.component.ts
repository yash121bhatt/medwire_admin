import { Component, OnInit, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AuthService } from "src/app/core/service/auth.service";
import { AdminService } from "src/app/services/admin.service";
import { environment } from "src/environments/environment";


export interface PeriodicElement {
  no: number;
  img: any;
  laboratory_name: string;
  landline_no: number;
  email: string;
  address: string;
  pin: any;
  document_img: any;
  paid_invoice:string ;
  unpaid_invoice:string;
  prescription_pdf_name_for_admin:any;
  actions: any;
}

const ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-prescription-detail-list',
  templateUrl: './prescription-detail-list.component.html',
  styleUrls: ['./prescription-detail-list.component.sass']
})
export class PrescriptionDetailListComponent implements OnInit {

  @ViewChild('empTbSort') empTbSort = new MatSort();
  sort: MatSort;
  urlparameter: any;
  imageURLone = `${environment.prescriptionpdfUrl}`;
  imageURL = `${environment.documentUrl}`;
  stringifiedData:any;
  isDisable:string='';
  htmlReturn:any;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  displayedColumns: string[] = [
    "no",
    "appointment_id",
    "reason",
    "appointment_date",
    "time_slot",
    "reason_of_reschedule",
    "total_amount",
    "appointments_user_type",
    "status",
    "payment_status",
    "prescription_pdf_name_for_admin",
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
    private route:ActivatedRoute,
    private adminService: AdminService,
    private router:Router,
    private authService : AuthService,
    private modalService: NgbModal
  ) {}
  ngOnInit() {
    this.prescriptionDetai();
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
  convertToString(reason){
     return JSON.parse(reason);
  }

  returnPdf(image){
    if(image !='-'){
      this.isDisable = '';
    this.htmlReturn = '<img src="/assets/images/pdf.png">';
    }
    else{
      this.isDisable = 'none';
      this.htmlReturn = '-';
    }

  }


   //View File
   viewFile(image) {
    if (image !== '-') {
      this.htmlReturn = '<i class="fa fa-eye file-style col-blue font-20"></i>';
    }
    else {
      this.htmlReturn = '-';
    }
  }

  prescriptionDetai(){
    const data = {

    }
   this.adminService.prescriptionDetai(data).subscribe((res:any)=>{
    console.log('res ------>',res);
     this.dataSource3 =  res.data;
     console.log('Data Source ----------->',this.dataSource3);
     this.dataSource3 = new MatTableDataSource (res.data);
     this.dataSource3.sort = this.empTbSort;
     this.dataSource3.paginator = this.paginator; 
     
    //  this.parsedJson = JSON.toString(this.dataSource3); 
     
   },(error:any)=>{
    console.log(error);
    
   })
  }

}