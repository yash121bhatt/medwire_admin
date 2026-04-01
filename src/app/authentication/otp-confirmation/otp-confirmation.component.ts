import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from "../../services/admin.service";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-otp-confirmation',
  templateUrl: './otp-confirmation.component.html',
  styleUrls: ['./otp-confirmation.component.sass']
})

export class OtpConfirmationComponent implements OnInit {
  authForm: FormGroup;
  submitted = false;
  returnUrl: string;
  error: boolean;
  error_message: any;
  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private adminService :AdminService
  ) { }

  ngOnInit() {
    this.authForm = this.formBuilder.group({
      otp: [""],
    });
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams["returnUrl"] || "/";
  }
  get f() {
    return this.authForm.controls;
  }
  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.authForm.invalid) {
      return;
    } else {
      const dataConfirmation = {
        email:localStorage.getItem('forgotemailAdmin'),
        forgot_otp:this.authForm.value.otp
      }

       this.adminService.otpConfirmation(dataConfirmation).subscribe(
        (result)=>{
          Swal.fire(
            '',
            result.message,
            'success'
          )
          localStorage.setItem('forgotSetOTP',this.authForm.value.otp);
          localStorage.setItem('forgetToken', result.token)
          this.router.navigate(["/authentication/resetpassword"]);
        },
        (err)=>{
          Swal.fire(
            '',
            err.message,
            'error'
          )
        }
        );

      
    }
  }

  resend_otp(){
    const emailData = {
      email : localStorage.getItem('forgotemailAdmin')
    }

    this.adminService.forgetPassword(emailData).subscribe(
      (result)=>{
        Swal.fire(
          '',
          result.message,
          'success'
        )
        this.error = false;
     
        //localStorage.setItem('forgotemailAdmin',result.data.email);
        //this.router.navigate(["/authentication/otp-confirmation"]);
      },
      (err)=>{
        this.error = true;
        this.error_message = err;
        console.log(err);
      }
    );
  }

}
