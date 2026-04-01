import { Component, OnInit } from '@angular/core';
import { AdminService } from "../../services/admin.service";
import { AuthService } from "src/app/core/service/auth.service";
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from "src/environments/environment";
import Swal from 'sweetalert2';
@Component({
  selector: 'app-view-patient',
  templateUrl: './view-patient.component.html',
  styleUrls: ['./view-patient.component.sass']
})
export class ViewPatientComponent implements OnInit {
  Users: any;
  userid: string;
  singledata: any = [{ 'first_name': '', '': '', 'mobile': '', 'date_of_birth': '', 'email': '', 'img': '' }];
  
  showAge: number;
  date_of_birth:string;
  imageURL  = `${environment.documentUrl}`;
  
  constructor(
    
    private adminService: AdminService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.userid = atob(this.route.snapshot.paramMap.get('type'));
    // console.log(this.userid);
    const data = {
      "user_id": this.userid
    }
    this.adminService.memberList(data).subscribe(
      (result:any) => {
        // console.log(this.userid);
        this.Users = result.data;
        // console.log(result.data);
        this.singledata = result.data[0];
        // Age-Calculator-By-DOB
        const convertAge = new Date(result.data[0].date_of_birth);
        const timeDiff = Math.abs(Date.now() - convertAge.getTime());
        this.showAge = Math.floor((timeDiff / (1000 * 3600 * 24)) / 365);
        {
          console.log(result.data[0].date_of_birth);
          console.log(this.showAge);
        }
      },
      (err)=>{
        Swal.fire(
          '',
          err,
          'error'
        )
      }


    );

    (err) => {
      console.log(err);
    }
  }
  ageFormate(dateOfbirth)
{
  
  const convertAge = new Date(dateOfbirth);
        const timeDiff = Math.abs(Date.now() - convertAge.getTime());
        return  Math.floor((timeDiff / (1000 * 3600 * 24)) / 365);
}  

}
