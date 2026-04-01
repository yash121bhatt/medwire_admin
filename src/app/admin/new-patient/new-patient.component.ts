import { Component, OnInit, ViewChild, TemplateRef } from "@angular/core";
import { DatatableComponent } from "@swimlane/ngx-datatable";
import { FormGroup, FormBuilder } from "@angular/forms";
import { AdminService } from "../../services/admin.service";
import { AuthService } from "src/app/core/service/auth.service";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatSort, Sort } from '@angular/material/sort';
import { ActivatedRoute, Router } from "@angular/router";
import { environment } from "src/environments/environment";
import Swal from 'sweetalert2';

interface Patientlist {
  s_no: string;
  img: string;
  first_name: string;
  email:string;
  mobile: string;
  date_of_birth: string;
  created_at:string;
}

@Component({
  selector: 'app-new-patient',
  templateUrl: './new-patient.component.html',
  styleUrls: ['./new-patient.component.sass']
})

export class NewPatientComponent implements OnInit {

  // maxDate = new Date().toISOString().slice(0, 10)+'T00:00';
  Patient_list: Patientlist[];
  displayedColumns: string[] = [
    "s_no",
    "img",
    "first_name",
    "email",
    "mobile",
    "date_of_birth",
    "created_at",
    "action",
  ];
  user_id: number;
  token: string;
  imageURL = `${environment.documentUrl}`;
 
  constructor(
    private fb: FormBuilder,
    private route:ActivatedRoute,
    private adminService: AdminService,
    private router:Router,
    private authService : AuthService,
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
    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { id: this.user_id };

    const patientList = {
      user_id: this.authService.currentUserValue.userid,
      route_name: "new_patient"
    }
  
      this.adminService.patientList(patientList).subscribe(
        (result)=>
        {
          this.Patient_list = result.data;  
          this.dataSource3 = new MatTableDataSource (result.data); //pass the array you want in the table
          this.dataSource3.sort = this.empTbSort;
          this.dataSource3.paginator = this.paginator; 
        },
        (error)=>{
          
          Swal.fire(
            '',
            error,
            'error'
          )
        }
      );

  }
  changeId (id) {
    return btoa(id);
  }
  
  
}
  

