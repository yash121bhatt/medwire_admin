import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from '@angular/router';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { environment } from "src/environments/environment";
import Swal from 'sweetalert2';
export interface Operatorlist {
  username: string;
  image_name: any;
  no: number;
  gender: string;
  email: string;
  mobile_no: number;
  action: any;
}


@Component({
  selector: 'app-operator-list',
  templateUrl: './operator-list.component.html',
  styleUrls: ['./operator-list.component.sass']
})
export class OperatorListComponent implements OnInit {
  Operator_list: Operatorlist[];

  displayedColumns: string[] = [
    "no",
    "image_name",
    "username",
    "gender",
    "email",
    "mobile_no",
    "permission",
    "action",
  ];
  // dataSource = ELEMENT_DATA;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(null);
  user_id: any;
  token: string;
  deleteId: number;
  userid: any;
  id: any;
  imageURL = `${environment.documentUrl}`;
  closeResult: string;
  deleteID: any;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
  }

  constructor(
    private adminService: AdminService,
    private authService: AuthService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  @ViewChild('empTbSort') empTbSort = new MatSort();
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }

  ngOnInit(): void {
    this.dataSource3.paginator = this.paginator;

    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { role_id: 3 };

    this.adminService.operatorList(data).subscribe(
      (result) => {
        this.Operator_list = result.data;
        this.dataSource3 = new MatTableDataSource(result.data); //pass the array you want in the table
        this.dataSource3.sort = this.empTbSort;
        this.dataSource3.paginator = this.paginator;
      },
      (err) => {
        Swal.fire(
          '',
          err,
          'error'
        )
        console.log(err);
      }
    );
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

getdeleteID(id){ 
  this.user_id = id;
 }

  // Delete Operator
  deleteOperator() {
    // this.user_id = this.route.snapshot.paramMap.get('id');
    const data = {
      id: this.user_id,
    };
    console.log(data);

    this.adminService.deleteOperator(data)
      .subscribe(result => {
        if (result.status_code == 200) {
          setTimeout(() => {
            Swal.fire(
              '',
              result.message,
              'success'
            )
            const currentUrl = this.router.url;
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate([currentUrl]);
            });
          }, 500);
        }
        this.Operator_list = result.data;
      })
  }

 
  data_fatec(data_fatec: any) {
    throw new Error('Method not implemented.');
  }
  fetch(data_fatec: any) {
    throw new Error('Method not implemented.');
  }

  changeOprtorId(id) { }

  encryptionData(id){
    return btoa(id);

  }

}

