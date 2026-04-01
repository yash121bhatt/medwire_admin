import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-operator',
  templateUrl: './add-operator.component.html',
  styleUrls: ['./add-operator.component.sass']
})
export class AddOperatorComponent implements OnInit {
  addOperatorForm: FormGroup;
  private form : FormData;
  profile_image: string | Blob;
  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private router:Router,
    private authService : AuthService,
  ) {
    
    this.addOperatorForm = this.fb.group({
      first_name: ["", [Validators.required]],
      gender: ["", [Validators.required]],
      email: ["", [Validators.required,Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],
      mobile: ["", [Validators.required, Validators.pattern("[789][0-9]{9}"), Number]],
      profile_image: [""],
    });
  }

  ngOnInit(): void {
  }

  async fileChange($event){
    this.profile_image = null;
    if($event && $event.length){
      this.profile_image = $event[0];
      console.log(this.profile_image);
    }
  }

  get f() { return this.addOperatorForm.controls; }


  onSubmit(_data : {}) {
    console.log("Form Value", this.addOperatorForm.value); 
    this.form = new FormData();
    this.form.append('name',this.addOperatorForm.value.first_name);
    this.form.append('email',this.addOperatorForm.value.email);
    this.form.append('gender',this.addOperatorForm.value.gender);
    this.form.append('mobile_no',this.addOperatorForm.value.mobile);
    this.form.append('profile_image',this.profile_image);
    this.adminService.addOperator(this.form).subscribe (
      (result) => {
        if(result.status_code == 200){
          setTimeout(()=> {
            this.router.navigate(['/admin/operator-list']);
          }, 600 );

        }
        Swal.fire(
          '',
          "Operator added successfully",
          'success'   
        )

        console.log(result.message);
        
      }, 
      (err) => {
        console.log(err);
        Swal.fire(
          '',
          err,
          'error'
        )
        console.log(err);
        
      } ) ;

    }
}

