import { ValueConverter } from '@angular/compiler/src/render3/view/template';
import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators, } from "@angular/forms";
import { ThemePalette } from "@angular/material/core";
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-edit-commission',
  templateUrl: './edit-commission.component.html',
  styleUrls: ['./edit-commission.component.sass']
})
export class EditCommissionComponent implements OnInit {

  addnotificationForm: FormGroup;
  private form : FormData;
  submitted = false;
  returnUrl: string;
  color: ThemePalette = "accent";
  commissionData:any;
  online = false;
  offline = false;
  isHidden=true;
  public selection: string;
  public customOption: string = 'customOption';
  radioGroup: any;
  specificLabRadio:any;
  commision_for: any;
  user_idcommission: any;
  toggle(){
    this.isHidden=!this.isHidden;
  }

  changediv(divid) {
    if (divid === "lab") {
      this.online = true;
      this.offline = false;
      let data = {
        admin_id : this.authService.currentUserValue.userid,
        role_id : 4,
      }
      this.adminService.specificLabRadioList(data).subscribe((res:any)=>{
        console.log(res.dat);
        this.specificLabRadio = res.data;
        return(res.data);
      },(error:any)=>{
        // console.log(error);
        
      })
    }

  }
  constructor(private fb: FormBuilder,
    private adminService: AdminService,
    private router:Router,
    private route: ActivatedRoute,
    private authService:AuthService) {
    this.addnotificationForm = this.fb.group
    ({
      commission_for: [""],
      first_name: [""],
      commission_percent: ["", [Validators.required]],
    });
    
  }

  ngOnInit(){
    const data = {
      commission_id : this.route.snapshot.paramMap.get('id'),
    }

      this.adminService.getCommissionDetail(data).subscribe((res:any)=>{
        console.log(res)
        if(res.status_code == 200){

          this.commissionData = res.data;
        this.commision_for = this.commissionData.commission_for;
        this.user_idcommission = this.commissionData.user_id;
          // console.log(this.commissionData);
        }
      },(error:any)=>{
        // console.log(error);
        Swal.fire(
          '',
          error.message,
          'error'
        )
      })
   this.specificLabRadioList();
  }




  success_message:boolean= false;
  error_message:boolean = false;
  error_message_text:string;

  onSubmit() {
    this.submitted = true;
    
    const data = {
      admin_id:this.authService.currentUserValue.userid,
      commission_id: this.route.snapshot.paramMap.get('id'),
      commission_for: this.commision_for,
      user_id      : this.user_idcommission,
      commission_percent: this.addnotificationForm.value.commission_percent


    }
    // this.form = new FormData();
    // this.form.append('admin_id',this.authService.currentUserValue.userid);
    // this.form.append('commission_id',this.route.snapshot.paramMap.get('id'));
    // this.form.append('commission_for',this.commision_for);
    // this.form.append('user_id',this.user_idcommission);
    // this.form.append('commission_percent',this.addnotificationForm.value.commission_percent);
 
    this.adminService.updateCommission(data).subscribe((res:any)=>{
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
    },(error:any)=>{
      // console.log(error);
      Swal.fire(
        '',
        error.message,
        'error'
      )
    })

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
      // console.log(error);
    })
  }

}