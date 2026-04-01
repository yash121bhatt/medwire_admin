import { Component, OnInit } from '@angular/core';
import { AdminService } from "../../services/admin.service";
import { Router, ActivatedRoute } from "@angular/router";
import { AuthService } from "src/app/core/service/auth.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ConfirmedValidator } from '../../../app/confirmed.validator';
import Swal from 'sweetalert2';
import { environment } from "src/environments/environment";

// interface userProfile {
//   username: String;
// }


@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.sass']
})


export class MyProfileComponent implements OnInit {
  profilepassform: FormGroup;
  hide = true;
  chide = true;
  ohide = true;
  Users : any ;
  email : String;
  submitted = false;
  mobileno:number;
  user_id: number;
  token: string;
  success_message:boolean= false;
  error_message:boolean = false;
  error_message_text:string;
  imageURL = `${environment.documentUrl}`;
  userImg: string;
  constructor(
    private adminService: AdminService,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  get fun(){
    return this.profilepassform.controls;
  }

  ngOnInit(): void {
   // console.log(this.authService.currentUserValue.token);
   this.userImg = `${environment.documentUrl}`+this.authService.currentUserValue.image_name??'demouser.png';
    this.profilepassform = this.formBuilder.group({
      opassword: ["", Validators.required],
      npassword: ["", [Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,30})/) ] ],
      cpassword: ["", Validators.required],
    },
    {
      validator: ConfirmedValidator('npassword', 'cpassword')
    });

    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = { id: this.user_id }
    this.adminService.adminProfile(data).subscribe(
      (result) => {
        this.Users = result.data;
        console.log(result);
      },
      (err) => {
        console.log(err);
      }
    );
  }

  onSubmit(data) {
    this.user_id = this.authService.currentUserValue.userid;
   
    this.submitted = true;
    // stop here if form is invalid
    if (this.profilepassform.invalid) {
      return;
    } else {
      const user_passDetail = {
        "id":this.authService.currentUserValue.userid,
        "old_password":data.opassword,
        "password":data.npassword
      };
      

       this.adminService.updatePassword(user_passDetail).subscribe(
        (result)=>{
          if(result.status_code == 200){
          this.success_message= false;
          this.error_message = false;
          setTimeout(() => {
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

          // if (this.profilepassform.valid) {
          //   this.profilepassform.reset();
          // }

          else{
            Swal.fire(
              '',
              'Invalid Error',
              'error'
            )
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
    }
  }

}
