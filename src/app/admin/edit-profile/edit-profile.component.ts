import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from "../../services/admin.service";
import { AuthService } from "src/app/core/service/auth.service";
import { Router, ActivatedRoute } from "@angular/router";

import Swal from 'sweetalert2';
import { id } from '@swimlane/ngx-datatable';
import { HttpClient } from "@angular/common/http";
//import { User } from "../models/user";
import { environment } from "src/environments/environment";

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.sass']
})
export class EditProfileComponent implements OnInit {

  private form: FormData;

  submitted: boolean;
  user_id: number;
  token: string;
  Users: any;
  userName: string;
  mobile: number;
  email: string;
  success_message: boolean = false;
  error_message: boolean = false;
  error_message_text: string;
  name; any;
  profile_image: string;
  username: any;
  mobile_no: any;
  usertype: string;
  imageprofile: any;


  constructor(
    public fb: FormBuilder,
    private cd: ChangeDetectorRef,
    private adminService: AdminService,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient

  ) { }

  ngOnInit(): void {
    this.user_id = this.authService.currentUserValue.userid;
    this.token = this.authService.currentUserValue.token;
    const data = {
      id: this.authService.currentUserValue.userid
    }
    this.adminService.adminProfile(data).subscribe(
      (result) => {
        // const user_profiledata ={
        //   "username" : result.data.username,
        // };
        console.log(result);
        this.name = result.data[0].username;
        this.mobile_no = result.data[0].mobile_no;
        this.email = result.data[0].email;
        this.imageprofile = result.data[0].imgName != '' && result.data[0].imgName != null ? result.data[0].imgName : 'demouser.png';
        this.imageUrl = result.data[0].img;

      },
      (err) => {
        console.log(err);
      }
    );
  }
  @ViewChild('fileInput') el: ElementRef;
  imageUrl: any = '';
  editFile: boolean = true;
  removeUpload: boolean = false;
  imageURLprofile = `${environment.documentUrl}`;


  registrationForm = this.fb.group({
    profile_image: [],
    username: [],
    mobileno: ["", [Validators.required, Validators.pattern("[789][0-9]{9}")]],



  });

  async fileChange($event) {
    this.profile_image = null;
    if ($event && $event.length) {
      this.profile_image = $event[0];
      console.log('image', this.profile_image);
    }
  }

  uploadFile(event) {
    let reader = new FileReader(); // HTML5 FileReader API
    let file = event.target.files[0];
    if (event.target.files && event.target.files[0]) {
      reader.readAsDataURL(file);

      // When file uploads set it to file formcontrol
      reader.onload = () => {
        this.imageUrl = reader.result;
        this.registrationForm.patchValue({
          file: reader.result
        });
        this.editFile = false;
        this.removeUpload = true;
      }
      // ChangeDetectorRef since file is loading outside the zone
      this.cd.markForCheck();
    }
  }

  // Submit Registration Form
  onSubmit(data) {
    this.submitted = true;
    if (!this.registrationForm.valid) {
      return false;
    } else {
      // const profile_data ={
      //   "name":data.name,
      //   "email":data.email,
      //   "mobile":data.mobile,
      //   "profile_image" : '',
      //   "id":this.authService.currentUserValue.userid
      // };
      this.form = new FormData();
      this.form.append('id', this.authService.currentUserValue.userid);
      this.form.append('name', this.registrationForm.value.username);
      this.form.append('mobile_no', this.registrationForm.value.mobileno);
      this.form.append('profile_image', this.profile_image);
      // const DataF =  {
      //    id:1,
      //    name:this.registrationForm.value.username,
      //    mobile_no: this.registrationForm.value.mobileno

      //  }
      this.usertype = 'admin';

      console.log('Form Data ', this.form);

      this.adminService.editProfile(this.form).subscribe(
        (user) => {
          console.log('userData = ', user)
          if (user.status_code == 200) {
            this.http.post<any>(`${environment.apiUrl}admin/admin-profile`, {
              id: this.authService.currentUserValue.userid,
            }, { headers: { 'x-access-token': this.authService.currentUserValue.token } }).subscribe(
              (result) => {
                const user_detail = {
                  userid: this.authService.currentUserValue.userid,
                  img: result.data[0].img ?? "assets/image/user/demouser.png",
                  username: result.data[0].username,
                  password: "",
                  firstName: result.data[0].username,
                  lastName: "",
                  role: this.usertype,
                  token: this.authService.currentUserValue.token,
                  image_name: result.data[0].image_name ?? 'demouser.png'

                };
                localStorage.setItem("currentUser", JSON.stringify(user_detail));
                setTimeout(() => {
                  this.success_message = false;
                  this.router.navigate(['/admin/my-profile']).then(() => {
                    window.location.reload();
                  });

                }, 1000);

                Swal.fire(
                  '',
                  user.message,
                  'success'
                )

              },
              (error) => {
                console.log(error)
              }

            );


          }

          // else{
          // this.success_message= false;
          // this.error_message = true;
          // this.error_message_text = 'Invalid Error';  
          // }
        },
        (err) => {
          console.log(err);
          Swal.fire(
            '',
            err.message,
            'error'
          )
        });
      // (err)=>{
      //   this.success_message= false;
      //   this.error_message = true;
      //   this.error_message_text = err;  
      // });

      // console.log(this.registrationForm.value)
    }
  }

}




