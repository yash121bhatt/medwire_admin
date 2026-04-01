import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators, } from "@angular/forms";
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import * as ClassicEditor from "@ckeditor/ckeditor5-build-classic";

ClassicEditor.defaultConfig = {
  toolbar: {
    items: [
      'heading',
      '|',
      'bold',
      'italic',
      '|',
      'bulletedList',
      'numberedList',
      '|',
      'insertTable',
      '|',
      'undo',
      'redo'
    ]
  },
  image: {
    toolbar: [
      'imageStyle:full',
      'imageStyle:side',
      '|',
      'imageTextAlternative'
    ]
  },
  table: {
    contentToolbar: [ 'tableColumn', 'tableRow', 'mergeTableCells' ]
  },
  language: 'en'
};


@Component({
  selector: 'app-add-plan',
  templateUrl: './add-plan.component.html',
  styleUrls: ['./add-plan.component.sass']
})
export class AddPlanComponent implements OnInit {
  public Editor = ClassicEditor;
  addPlanform: FormGroup;
  public selection: string;
  online = false;
  offline = false;
  radioline = false;

  changediv(divid) {
    if (divid === "online_visit") {
      this.online = true;
      this.offline = false;
      this.radioline = false;
    }
    else if (divid === "offline_visit") {
      this.online = false;
      this.offline = true;
      this.radioline = false;
    }
    else if (divid === "radioline_visit") {
      this.online = false;
      this.offline = false;
      this.radioline = true;
    }

  }
  
  constructor(
    private fb: FormBuilder,
    private authService : AuthService,
    private adminService : AdminService,
    private router : Router
  ) {
    this.addPlanform = this.fb.group({
      plan_for:["",[Validators.required]],
      plan_name: ["", [Validators.required]],
      price: ["", [Validators.min(1)]],
      validity: ["", [Validators.required]],
      benefit: ["", [Validators.min(1)]],
      description : ["", [Validators.required]]
    });
  }

  ngOnInit(): void {
  }

  onSubmit(_data : {}) {

    const dataPlan = {
      admin_id: this.authService.currentUserValue.userid,
      plan_for:this.addPlanform.value.plan_for,
      benefit:this.addPlanform.value.benefit,
      plan_name : this.addPlanform.value.plan_name,
      price : this.addPlanform.value.price,
      validity: this.addPlanform.value.validity,
      description : this.addPlanform.value.description
    }

    this.adminService.addPlan(dataPlan).subscribe(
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
