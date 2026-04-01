import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { AdminService } from "src/app/services/admin.service";
import { AuthService } from "src/app/core/service/auth.service";
import { Router, ActivatedRoute } from "@angular/router";
import Swal from 'sweetalert2';
import { isFakeMousedownFromScreenReader } from '@angular/cdk/a11y';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
@Component({
  selector: 'app-operator-permission',
  templateUrl: './operator-permission.component.html',
  styleUrls: ['./operator-permission.component.sass']
})
export class OperatorPermissionComponent implements OnInit {
  symptomsForm: FormGroup;

  isChecked = false;
  isChecked1 = false;
  isChecked2 = false;
  isChecked3 = false;
  isChecked4 = false;
  isChecked5 = false;
  isChecked6 = false;
  isChecked7 = false;
  isChecked8 = false;

  memberId: string;


  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private authService: AuthService,
    private route: ActivatedRoute,

  ) {
    this.symptomsForm = this.fb.group({
      patient_list: false,
      patient_detail: false,
      laboratry_list: false,
      labradListApprove: false,
      lab_statics: false,
      radiology_list: false,
      radio_report_statics: false,
      dashboard_day_month_year_count : false,
      dashboard_chart:false
    });
  }

  ngOnInit(): void {
    this.memberId = this.route.snapshot.paramMap.get('type');
    const permissionList = {
     operator_id: atob(this.route.snapshot.paramMap.get('type')),
    }

    this.adminService.permissionList(permissionList).subscribe(
      (result) => {
        console.log(result);
        
          Object.entries(JSON.parse(result.data[0].permissions)).find(([key, value]) => {
            if (key === 'patient_list' && value === true) {
              this.isChecked = true; 
            }else if(key === 'patient_list' && value === false){
              this.isChecked = false;
            }

            if (key === 'patient_detail' && value === true) {
              this.isChecked1 = true;  
            }else if(key === 'patient_detail' && value === false){
              this.isChecked1 = false;
            }

            if (key === 'laboratry_list' && value === true) {
              this.isChecked2 = true;  
            }else if(key === 'laboratry_list' && value === false){
              this.isChecked2 = false;
            }

            if (key === 'labradListApprove' && value === true) {
              this.isChecked3 = true;  
            }else if(key === 'labradListApprove' && value === false){
              this.isChecked3 = false;
            }

            if (key === 'dashboard_day_month_year_count' && value === true) {
              this.isChecked4 = true;  
            }else if(key === 'dashboard_day_month_year_count' && value === false){
              this.isChecked4 = false;
            }

            if (key === 'dashboard_chart' && value === true) {
              this.isChecked5 = true;  
            }else if(key === 'dashboard_chart' && value === false){
              this.isChecked5 = false;
            }

            // if (key === 'lab_statics' && value === true) {
            //   this.isChecked6 = true;  
            // }else if(key === 'lab_statics' && value === false){
            //   this.isChecked6 = false;
            // }

            // if (key === 'radiology_list' && value === true) {
            //   this.isChecked7 = true;  
            // }else if(key === 'radiology_list' && value === false){
            //   this.isChecked7 = false;
            // }

            // if (key === 'radio_report_statics' && value === true) {
            //   this.isChecked8 = true;  
            // }else if(key === 'radio_report_statics' && value === false){
            //   this.isChecked8 = false;
            // }
               
          });
           
      },
      (err) => {
        Swal.fire(
          '',
          err,
          'error'
        )

      }
    );

    throw new Error('Method not implemented.');
  }



  onSubmit(fData: any) {
    console.log('output = ', fData);

    const symtomes_data = {
      user_id: this.authService.currentUserValue.userid,
      operator_id: atob(this.route.snapshot.paramMap.get('type')),
      permissions: JSON.stringify(fData)
    }

    this.adminService.addPermission(symtomes_data).subscribe(
      (result) => {

        Swal.fire(
          '',
          result.message,
          'success'
        )
      },
      (err) => {
        Swal.fire(
          '',
          err,
          'error'
        )

      }
    );
   // this.router.navigate(["/patient/myprofile"]);
  }
}
