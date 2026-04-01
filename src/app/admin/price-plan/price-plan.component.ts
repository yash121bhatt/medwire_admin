import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute } from '@angular/router';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';

import Swal from 'sweetalert2';
export interface PeriodicElement {
  
  plan_for:string;
  plan_name: string;
  price: string;
  validity: string;
  benefit:string;
}
const ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-price-plan',
  templateUrl: './price-plan.component.html',
  styleUrls: ['./price-plan.component.sass']
})
export class PricePlanComponent implements OnInit {

  @ViewChild('empTbSort') empTbSort = new MatSort();
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  activate:any = new FormControl();
  closeResult: string;
  deleteId: number;
  error_message: boolean = false;
  error_message_text: string;
  admin_id:any;
  trueStatus:any = true;
  falseStatus:any = false;
  displayedColumns: string[] = [
    "no",
    "plan_for",
    "plan_name",
    "price",
    "validity",
    // "address",
    "benefit",
    "description",
    "setAsDefault",
    "action",
  ];

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(ELEMENT_DATA);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
  }
  constructor(
    private authService : AuthService,
    private adminService : AdminService,
    private modalService: NgbModal,
    private route: ActivatedRoute,

  ) {}

  
  ngOnInit() {
    this.admin_id = this.authService.currentUserValue.userid;  
    this.planList();
  }

  planList(){
    const dataplan = {
      admin_id: this.admin_id
    }

    this.adminService.getallPlan(dataplan).subscribe(
      (result)=>{
        this.dataSource3 = new MatTableDataSource(result.data);
        this.dataSource3.sort = this.empTbSort;
        this.dataSource3.paginator = this.paginator;
      },
      (err)=>{
  
      }
     );
  }

  statusUpdate(plan_id ,plan_for, defaultStatus){
    console.log(defaultStatus);
    if(defaultStatus == true){
        let data = {
          admin_id : this.admin_id,
          plan_id : plan_id,
          plan_for : plan_for,
          status : "Active"
        }
        this.adminService.setDefaultPlan(data).subscribe((result)=>{
          Swal.fire(
            '',
            "Plan has set as default",
            'success'
          )
          this.planList();
        })
    }else if(defaultStatus == false){
      let data = {
        admin_id : this.admin_id,
        plan_id : plan_id,
        plan_for : plan_for,
        status : "Inactive"
      }
      this.adminService.setDefaultPlan(data).subscribe((result)=>{
        Swal.fire(
          '',
          "Plan has set as Undafault",
          'success'
        )
        this.planList();
      })
    }
  }
    // Pop delete Code here
    open(content) {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
    }
    getId(Id:number) {
      console.log(Id);
      this.deleteId = Id;
    }
    deleteRecord() {
  
      const deleteData = {
        "plan_id": this.deleteId,
  
      };
      console.log('delete = ', deleteData);
  
      this.adminService.deleteplan(deleteData).subscribe(
        (result) => {
          Swal.fire(
            '',
            result.message,
            'success'
          )

          this.ngOnInit();
        },
        (err) => {
          Swal.fire(
            '',
            err,
            'error'
          )
          //this.error_message= true;
          //this.error_message_text=err;
        }
      );
    }
  
    private getDismissReason(reason: any): string {
      if (reason === ModalDismissReasons.ESC) {
        return 'by pressing ESC';
      } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
        return 'by clicking on a backdrop';
      } else {
        return `with: ${reason}`;
      }
    }
}

