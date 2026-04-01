import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators, } from "@angular/forms";
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import * as ClassicEditor from "@ckeditor/ckeditor5-build-classic";


@Component({
  selector: 'app-edit-plan',
  templateUrl: './edit-plan.component.html',
  styleUrls: ['./edit-plan.component.sass']
})
export class EditPlanComponent implements OnInit {
  addPlanform: FormGroup;
  public Editor = ClassicEditor;
  public selection: string;
  online = false;
  offline = false;
  radioline = false;
  planType: any;
  benefit: any;
  planName: any;
  price: any;
  validity: any;
  clinicPart: boolean =false;
  laboretryPart: boolean = false;
  radiologyPart: boolean = false;
  description:any;
  changediv(divid) {
    if (divid === "online_visit") {
      this.online = true;
      this.offline = false;
      this.radioline = false;
    }
   

  }
  
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder, 
    private authService : AuthService,
    private adminService : AdminService,
    private router : Router
  ) {
    this.addPlanform = this.fb.group({
      plan_for: ["", [Validators.required]],
      plan_name: ["", [Validators.required]],
      price: ["", [Validators.required]],
      validity: ["", [Validators.required]],
      benefit: ["", [Validators.required]],
      description : ["",[Validators.required]]
    });
  }

  ngOnInit(): void {
    const plainID = {
      "plan_id": this.route.snapshot.paramMap.get('type'),
    }

    this.adminService.plainDetail(plainID).subscribe(
      (result)=>{
          this.planType   = result.data[0].plan_for;
          if(this.planType == 'clinic'){
            this.clinicPart = true;
          }
          if(this.planType == 'laboratories'){
            this.laboretryPart = true;
          }
          if(this.planType == 'radiology'){
            this.radiologyPart = true;
          }
          this.benefit    = result.data[0].benefit;
          this.planName   = result.data[0].plan_name;
          this.price      = result.data[0].price;
          this.validity   = result.data[0].validity;
          this.description   = result.data[0].description;

           },
      (err)=>{

      }
    );
  }

  onSubmit(_data : {}) {
    const dataPlan = {
      admin_id: this.authService.currentUserValue.userid,
      plan_id : this.route.snapshot.paramMap.get('type'),
      plan_for:this.addPlanform.value.plan_for,
      benefit:this.addPlanform.value.benefit,
      plan_name : this.addPlanform.value.plan_name,
      price : this.addPlanform.value.price,
      validity: this.addPlanform.value.validity,
      description : this.addPlanform.value.description
    }

    this.adminService.updatePlan(dataPlan).subscribe(
      (result)=>{
        Swal.fire(
          '',
          result.message,
          'success'
        )
        this.router.navigate(['/admin/price-plan'])

      },
      (err)=>{
        Swal.fire(
          '',
          err,
          'error'
        )
      }
    );

    console.log("Form Value", this.addPlanform.value);
  }

  }