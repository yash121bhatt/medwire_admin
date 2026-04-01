import { ValueConverter } from '@angular/compiler/src/render3/view/template';
import { Component } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators, } from "@angular/forms";
import { ThemePalette } from "@angular/material/core";
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-commission',
  templateUrl: './add-commission.component.html',
  styleUrls: ['./add-commission.component.sass']
})
export class AddCommissionComponent{
  addnotificationForm: FormGroup;
  private form : FormData;
  submitted = false;
  returnUrl: string;
  color: ThemePalette = "accent";
  online = false;
  offline = false;
  isHidden=true;
  public selection: string;
  public customOption: string = 'customOption';
  radioGroup: any;
  specificLabRadio:any;
  toggle(){
    this.isHidden=!this.isHidden;
  }

  changediv(divid) {
    if (divid === "lab") {
      this.online = true;
      this.offline = false;
      let data = {
        admin_id : this.authService.currentUserValue.userid,
        role_id : 3,
      }
      this.adminService.specificLabRadioList(data).subscribe((res:any)=>{
        console.log(res.dat);
        this.specificLabRadio = res.data;
        return(res.data);
      },(error:any)=>{
        console.log(error);
        
      })

    }
    else if (divid === "radiology") {
      this.online = false;
      this.offline = true;

      let data = {
        admin_id : this.authService.currentUserValue.userid,
        role_id : 4,
      }
      this.adminService.specificLabRadioList(data).subscribe((res:any)=>{
        console.log(res.dat);
        this.specificLabRadio = res.data;
        return(res.data);
      },(error:any)=>{
        console.log(error);
        
      })

    }

  }
  constructor(
     private fb: FormBuilder,
     private router : Router,
     private adminService:AdminService,
     private authService:AuthService) {
    this.addnotificationForm = this.fb.group
    ({
      commission_for: ["", [Validators.required]],
      first_name: ["", [Validators.required]],
      commission_percent: ["", [Validators.min(1)]],
    
    });
    
  }
  ngOnInit(){
    this.specificLabRadioList();
  }
  success_message:boolean= false;
  error_message:boolean = false;
  error_message_text:string;
  onSubmit() {
    this.submitted = true;
    this.form = new FormData();
    this.form.append('commission_for',this.addnotificationForm.value.commission_for);
    this.form.append('first_name',this.addnotificationForm.value.first_name);
    this.form.append('commission_percent',this.addnotificationForm.value.commission_percent);

    let data = {
      admin_id : this.authService.currentUserValue.userid,
      commission_for : this.addnotificationForm.value.commission_for,
      user_ids : this.addnotificationForm.value.first_name,
      // first_name : this.addnotificationForm.value.first_name,
      commission_percent : this.addnotificationForm.value.commission_percent
   }

   this.adminService.addCommission(data).subscribe((res:any)=>{
    console.log(res);
    if(res.status_code == 200){
      setTimeout(()=> {
        this.router.navigate(['/admin/commission-for/commission-list']);
      }, 600 );

    }

    Swal.fire(
      '',
      res.message,
      'success'
    )
    
   },
   (error:any)=>{
    console.log(error);
    Swal.fire(
      '',
      error.message,
      'error'
    )
   }
   
   )

  }

  specificLabRadioList(){
    let data = {
      admin_id : this.authService.currentUserValue.userid,
      role_id : 3,
    }
    this.adminService.specificLabRadioList(data).subscribe((res:any)=>{
      console.log(res.dat);
      this.specificLabRadio = res.data;
      return(res.data);
    },(error:any)=>{
      console.log(error);
      
    })
  }

}
