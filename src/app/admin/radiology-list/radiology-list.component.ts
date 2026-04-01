import { Component, OnInit, ViewChild, TemplateRef } from "@angular/core";
import { DatatableComponent } from "@swimlane/ngx-datatable";
import { FormGroup, FormBuilder } from "@angular/forms";
import { AdminService } from "../../services/admin.service";
import { AuthService } from "src/app/core/service/auth.service";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatSort } from '@angular/material/sort';
import { ActivatedRoute, Router } from "@angular/router";
import { environment } from "src/environments/environment";
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Patientlist {
  img: string;
  first_name: string;
  email:string;
  mobile: string;
  date_of_birth: string;
  created_at:string;
  approve_status:string;
}



@Component({
  selector: 'app-radiology-list',
  templateUrl: './radiology-list.component.html',
  styleUrls: ['./radiology-list.component.sass']
})
export class RadiologyListComponent implements OnInit {

  Patient_list: Patientlist[];
  displayedColumns: string[] = [
    "s_no",
    "img",
    "first_name",
    "mobile",
    "email",
    "created_at",
    "approve_document",
    "approve_status",
    "action",
  ];
  user_id: number;
  token: string;
  imageURL = `${environment.documentUrl}`;
  htmlReturn: string;
  closeResult: string;
  deleteId: number;
  approved_id: number;
  isDisable:any='';
  approve_state :boolean = false;
  cancel_state  :boolean = false;
 
  constructor(
    private fb: FormBuilder,
    private route:ActivatedRoute,
    private adminService: AdminService,
    private router:Router,
    private authService : AuthService,
    private modalService: NgbModal
  ) { }

  @ViewChild('empTbSort') empTbSort = new MatSort();
ngAfterViewInit() {
  this.dataSource3.sort = this.empTbSort;
}

@ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(null);
  //dataSource3 = new MatTableDataSource < OrdersDetailsDataSource > (null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
  }
  ngOnInit() 
  {
    // this.user_id = this.authService.currentUserValue.userid;
    // this.token = this.authService.currentUserValue.token;
    // const data = { role_id:  4  };
  
    //   this.adminService.laboratryList(data).subscribe(
    //     (result)=>
    //     {
    //       this.Patient_list = result.data;  
    //       this.dataSource3 = new MatTableDataSource (result.data); //pass the array you want in the table
    //       this.dataSource3.sort = this.empTbSort;
    //       this.dataSource3.paginator = this.paginator; 
    //     },
    //     (err)=>{
    //       Swal.fire(
    //         '',
    //         err,
    //         'error'
    //       ) 
    //     }
    //   );


    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { role_id:  4};
  
      this.adminService.laboratryList(data).subscribe(
        (result)=>
        {
          this.Patient_list = result.data;  
          this.dataSource3 = new MatTableDataSource (result.data); //pass the array you want in the table
          this.dataSource3.sort = this.empTbSort;
          this.dataSource3.paginator = this.paginator; 
        },
        (err)=>{
          Swal.fire(
            '',
            err,
            'error'
          )
        console.log(err);  
        }
      );

  }

  changeRadioId(id) {
    return atob(id);
  }

   
  //Download-File
  downloadMyFile(URL,Image_name){
    // console.log(URL,Image_name);
    // const link = document.createElement('a');
   
    // link.setAttribute('href', URL);
    // link.setAttribute('download',Image_name);
    // document.body.appendChild(link);
    // link.click();
    // link.remove();
  }

  approveLab(id:number){
   this.approved_id = id;

  }
  disapproveLab(id:number){
    this.approved_id = id;
  }

  returnPdf(image){

    if(image !='-'){
     const myFileType = image.split(/[#?]/)[0].split('.').pop().trim();

      if(myFileType=='pdf'){
        this.isDisable = '';
        this.htmlReturn = '<i class="far fa-file-pdf file-style col-red font-20"></i>';
      }
      else{
        this.isDisable = '';
        this.htmlReturn = '<i class="fal fa-file-image file-style  font-20"></i>';
      }

    
    }
    // else{
    //   this.isDisable = '-';
    //   this.htmlReturn = '<i class="fas file-image"></i>';
    // }

  }


  // returnPdf(image:any){
  //   if(image.type !== "png" &&
  //   image.type !== "jpg" &&
  //   image.type !== "jpeg" &&
  //   image.type !== "pdf" ){
  //     this.isDisable = '';
  //     this.htmlReturn = '<i class="far fa-file-pdf file-style col-red font-20"></i>';
     
  //   }
  //   else{
  //     this.isDisable = 'none';
  //     this.htmlReturn = '<i class="fas fa-image"></i>';
  //   }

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
  getId(Id){
    this.deleteId= Id;
  }
  deleteRecord(){ 

   const deleteData = {
    "health_report_id":this.deleteId,
    "member_id":this.route.snapshot.paramMap.get('type'),
    "user_id":this.authService.currentUserValue.userid
     
   };

  //  this.patientdataService.deleteHealth(deleteData).subscribe(
  //   (result)=>{
  //     Swal.fire(
  //       '',
  //       result.message,
  //       'success'
  //     )
  //     this.ngOnInit();
  //   },
  //   (err)=>{
  //     Swal.fire(
  //       '',
  //       err,
  //       'error'
  //     )
  //     //this.error_message= true;
  //     //this.error_message_text=err;
  //   }
  //  );
  }
  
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
  
     this.adminService.approveUser(data).subscribe(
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
        Swal.fire(
          '',
          err,
          'error'
        )
      }
     )
  }
  
  disApprovedRequest(){
    const data = {
      "user_id" : this.approved_id,
      "approve_status" : "Disapprove",
     }
  
     this.adminService.approveUser(data).subscribe(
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
        Swal.fire(
          '',
          err,
          'error'
        )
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
