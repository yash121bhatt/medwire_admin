
import { Component, OnInit, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource } from "@angular/material/table";
import { ModalDismissReasons, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AuthService } from "src/app/core/service/auth.service";
import { AdminService } from "src/app/services/admin.service";
import Swal from "sweetalert2";
export interface PeriodicElement {
  
  no: number;
  commission_for: any;
  first_name: any;
  commission_percent: any;
  actions: any;
}
const ELEMENT_DATA: PeriodicElement[] = [];


@Component({
  selector: 'app-commission-list',
  templateUrl: './commission-list.component.html',
  styleUrls: ['./commission-list.component.sass']
})
export class CommissionListComponent implements OnInit {
  displayedColumns: string[] = [
    "no",
    "commission_for",
    "first_name",
    "commission_percent",
    "actions",
  ];
  dataSource = ELEMENT_DATA;
  dataSource2 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  // @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(ELEMENT_DATA);
  empTbSort: any;
  deleteID: any;
  data_fatec:any;
  closeResult: string;
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
  }
  constructor(
    private adminService:AdminService,
    private modalService: NgbModal,
    private _snackBar: MatSnackBar,
    private authService: AuthService 
  ) {}
  ngOnInit() {
    this.commissionsList()
    this.dataSource2.paginator = this.paginator;
  }

  commissionsList(){
    let data = {
      admin_id : this.authService.currentUserValue.userid,
    }
    this.adminService.commissionsList(data).subscribe((res:any)=>{
       console.log(res);
      this.dataSource3 = res.data;
      this.dataSource3 = new MatTableDataSource(res.data); 
      this.dataSource3.sort = this.empTbSort;
      this.dataSource3.paginator = this.paginator;
      // console.log(this.dataSource3);
     
    },(error:any)=>{
       console.log(error);
       Swal.fire(
        'Error',
        error.message,
        'error'
      )
    })
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, "", {
      duration: 2000,
      verticalPosition: "bottom",
      horizontalPosition: "right",
      panelClass: ["bg-red"],
    });
  }
  showNotification(colorName, text, placementFrom, placementAlign) {
    this._snackBar.open(text, "", {
      duration: 2000,
      verticalPosition: placementFrom,
      horizontalPosition: placementAlign,
      panelClass: colorName,
    });
  }

  getdeleteID(id){ 
    this.deleteID = id;
   }

   deleteCommission(){
    const data = { 
      commission_id: this.deleteID
    };
    this.adminService.deleteCommission(data).subscribe((res:any)=>{
      setTimeout(()=> {

        this.commissionsList()
        this.fetch(this.data_fatec);
        
      }, 300 );
      Swal.fire(
        '',
        res.message,
        'success'
      )
    },(error:any)=>{
      console.log(error);
      Swal.fire(
        '',
         error,
        'error'
      )
    })
   }
  fetch(data: any) {
    throw new Error("Method not implemented.");
  }

   // Pop delete Code here
   open(content) {
    
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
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
}
