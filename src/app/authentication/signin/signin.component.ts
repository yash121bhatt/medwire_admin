import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "src/app/core/service/auth.service";
import { Role } from "src/app/core/models/role";
import { UnsubscribeOnDestroyAdapter } from "src/app/shared/UnsubscribeOnDestroyAdapter";

@Component({
  selector: "app-signin",
  templateUrl: "./signin.component.html",
  styleUrls: ["./signin.component.scss"],
})
export class SigninComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit
{
  authForm: FormGroup;
  submitted = false;
  loading = false;
  error = "";
  hide = true;
  remeber_me_username:string;
  isChecked:boolean;
  checkedValueFirst =false;
  remeber_me_password: string;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    super();
  }

  

  ngOnInit() {
    
    if(localStorage.getItem('currentUser')){
      this.router.navigate(["/admin/dashboard/main"]);
    }
   
   this.remeber_me_username =  localStorage.getItem("remeber_me_username")??null;
   this.remeber_me_password =  localStorage.getItem("remeber_me_password")??null;
   if(this.remeber_me_username==null){
    this.checkedValueFirst =false;
  }
    this.authForm = this.formBuilder.group({
      username: [this.remeber_me_username, Validators.required],
      password: [this.remeber_me_password, Validators.required],
      rememberme:[this.checkedValueFirst],
    });
   
   
  }
  get f() {
    return this.authForm.controls;
  }
  // adminSet() {
  //   this.authForm.get("username").setValue("admin@hospital.org");
  //   this.authForm.get("password").setValue("admin@123");
  // }
  // doctorSet() {
  //   this.authForm.get("username").setValue("laboratory@hospital.org");
  //   this.authForm.get("password").setValue("laboratory@123");
  // }
  // patientSet() {
  //   this.authForm.get("username").setValue("patient@hospital.org");
  //   this.authForm.get("password").setValue("patient@123");
  // }
  onSubmit(data) {
    this.submitted = true;
    this.loading = true;

 
    
    this.error = "";
    if (this.authForm.invalid) {
     // this.error = "Username and Password not valid !";
      return;
    } else {
      
      this.subs.sink = this.authService
        .login(data.username, data.password)
        .subscribe(
          
          (res) => {
            
            if (res) {
              setTimeout(() => {
                if(data.rememberme==true){
                  localStorage.setItem("remeber_me_username",data.username);
                  localStorage.setItem("remeber_me_password",data.password);
                }
                else{
                  data.rememberme=false;
                  localStorage.setItem("remeber_me_username",'');
                  localStorage.setItem("remeber_me_password",'')
                }
                const role = this.authService.currentUserValue.role;
                console.log(role);
                if (role === Role.All || role === Role.admin) {
                  this.loading = false;
                  this.router.navigate(["/admin/dashboard/main"]);
                } else if (role === Role.Doctor || role === Role.Patient) {
                  this.error = "Invalid Login";
                 // this.router.navigate(["/doctor/dashboard"]);
                } else if (role === Role.Patient) {
                  this.error = "Invalid Login";
                  //this.router.navigate(["/patient/dashboard"]);
                } else {
                  this.error = "Invalid Login";
                 // this.router.navigate(["/authentication/signin"]);
                }
                this.loading = false;
              }, 1000);
            } else {
              this.error = "Invalid Login";
            }
          },
          (error) => {
            this.error = error;
           // this.submitted = true;
            this.loading = false;
          }
        );
    }
  }
}
