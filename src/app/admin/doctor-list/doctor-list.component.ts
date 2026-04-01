import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { environment } from 'src/environments/environment';
export interface PeriodicElement {
  image: string;
  name: string;
  gender: string;
  email: string;
  address: string;
  mobile: number;
  dateofBirth: string;
  aadhaNnmber : string;
  experience : string;
}


@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.sass']
})
export class DoctorListComponent implements OnInit {
  @ViewChild('empTbSort') empTbSort = new MatSort();
  user_id: any;
  token: any;
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
  doctors_list: PeriodicElement[];
  displayedColumns: string[] = [
    "no",
    "image",
    "doctor_name",
     "clinic_name",
    "gender",
    "email",
    // "address",
    "mobile",
    "dateofBirth",
    // "aadhaNnmber",
    "experience",
    // "action",
  ];

  imageURL = `${environment.documentUrl}`;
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
  ) {}

  
  ngOnInit() {
    //Doctors List
    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { admin_id:   this.authService.currentUserValue.userid};
  
      this.adminService.doctorsList(data).subscribe(
        (result)=>
        {
          this.doctors_list = result.data;  
          this.dataSource3 = new MatTableDataSource (result.data);
          this.dataSource3.sort = this.empTbSort;
          this.dataSource3.paginator = this.paginator; 
        },
        (err)=>{
        console.log(err);  
        }
      );
  }
}
