import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';

export interface PeriodicElement {
  image: string;
  clinic_name: string;
  email: string;
  // address: string;
  mobile: number;
  aadhaNnmber : string;
  document: string;
}


@Component({
  selector: 'app-clinic-list',
  templateUrl: './clinic-list.component.html',
  styleUrls: ['./clinic-list.component.sass']
})
export class ClinicListComponent implements OnInit {
  imageURL = `${environment.documentUrl}`;
  @ViewChild('empTbSort') empTbSort = new MatSort();
  user_id: any;
  token: any;
  htmlReturn: string;
  closeResult: string;
  isDisable:string='';
  approved_id: number;
  deleteId: any;
  approve_state :boolean = false;
  cancel_state  :boolean = false;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  clinic_list: PeriodicElement[];
  displayedColumns: string[] = [
    "no",
    "image",
    "clinic_name",
    "email",
    "mobile",
    "document",
    "status",
    "action",
  ];

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(null);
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
  ) { }

  ngOnInit(): void {
    //Doctors List
    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { admin_id:   this.authService.currentUserValue.userid};
  
      this.adminService.clinicList(data).subscribe(
        (result)=>
        {
          this.clinic_list = result.data;  
          this.dataSource3 = new MatTableDataSource (result.data);
          this.dataSource3.sort = this.empTbSort;
          this.dataSource3.paginator = this.paginator; 
        },
        (err)=>{
        console.log(err);  
        }
      );
  }

  returnPdf(image){
    if(image !='-'){
      this.isDisable = '';
    this.htmlReturn = '<i class="far fa-file-alt file-style col-red font-20"></i>';
    }
    else{
      this.isDisable = 'none';
      this.htmlReturn = '-';
    }

  }

  approveLab(id:number){
    this.approved_id = id;
 
   }
   disapproveLab(id:number){
     this.approved_id = id;
   }

  //  pendingLab(id:number){
  //   this.approved_id = id;
  // }
   
  // Pop delete Code here
  open(content) {
    
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  openDisapprove(content) {
    
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  // getId(Id){
  //   this.deleteId= Id;
  // }
  // deleteRecord(){ 

  //  const deleteData = {
  //   "health_report_id":this.deleteId,
  //   "member_id":this.route.snapshot.paramMap.get('type'),
  //   "user_id":this.authService.currentUserValue.userid
     
  //  };

  // }
  
  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return  `with: ${reason}`;
    }
  }
  
  approvedRequest(){
    const data = {
      "user_id" : this.approved_id,
      "approve_status" : "Approve",
     }
  
     this.adminService.approveClinic(data).subscribe(
      (result)=>{
         console.log(result);
         if(result.status_code == 200){
          setTimeout(() => {
           //  this.success_message= false;
           Swal.fire(
             '',
             result.message,
             'success'
           )
           //  this.router.navigate(["/admin/my-profile"]);
           const currentUrl = this.router.url;
             this.router.navigateByUrl('/', {skipLocationChange: true}).then(() => {
               this.router.navigate([currentUrl]);
             });
           }, 500);
       }
      },
      (err)=>{
        console.log(err);
      }
     )
  }
  
  disApprovedRequest(){
    const data = {
      "user_id" : this.approved_id,
      "approve_status" : "Disapprove",
     }
  
     this.adminService.approveClinic(data).subscribe(
      (result)=>{
         console.log(result);
         if(result.status_code == 200){
          setTimeout(() => {
           //  this.success_message= false;
           Swal.fire(
             '',
             result.message,
             'success'
           )
           //  this.router.navigate(["/admin/my-profile"]);
           const currentUrl = this.router.url;
             this.router.navigateByUrl('/', {skipLocationChange: true}).then(() => {
               this.router.navigate([currentUrl]);
             });
           }, 500);
       }
      },
      (err)=>{
        console.log(err);
      }
     )
  }


  conditionCheck(state){
    if(state ==='Approve'){
      this.approve_state = false;
      this.cancel_state  = true;
    }
    if(state === 'Disapprove'){
      this.approve_state = true;
      this.cancel_state  = false;
    }
    if(state === 'Pending'){
      this.approve_state = true;
      this.cancel_state  = true;
    }

  }

}
