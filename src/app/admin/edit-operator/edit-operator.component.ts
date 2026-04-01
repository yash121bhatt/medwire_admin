import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-operator',
  templateUrl: './edit-operator.component.html',
  styleUrls: ['./edit-operator.component.sass']
})
export class EditOperatorComponent implements OnInit {
  editOperatorForm: FormGroup;
  private form : FormData;
  profile_image: string;
name: any;
email: any;
mobile: any;
gender: any;
mobile_no: any;
operatordata: any;
username: any;
// profile_image: string;
imageURLprofile = `${environment.documentUrl}`;
loading: false;
imageUrl: any;
  editFile: boolean;
  removeUpload: boolean;
  cd: any;
  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private router:Router,
    private authService:AuthService,
    private route: ActivatedRoute,
  ) { 
    this.editOperatorForm = this.fb.group({
      first_name: ["", [Validators.required]],
      gender: ["", [Validators.required]],
      email: ["", [Validators.required]],
      mobile: ["", [Validators.required, Validators.pattern("[789][0-9]{9}"), Number]],
      profile_image: [""],
    });
  }

  ngOnInit(): void {
  
    const data = {
      id : atob(this.route.snapshot.paramMap.get('id')),
    }
    this.adminService.operatorData(data).subscribe (
      (result) => {
        if(result.status_code == 200){

          this.operatordata = result.data[0];
          console.log(this.operatordata);
        }
        // Swal.fire(
        //   '',
        //   result.message,
        //   'success'
        // )
        
      }, 
      (err) => {
        console.log(err);
        Swal.fire(
          '',
          err.message,
          'error'
        )
      } ) ;
  }

  async fileChange($event){
    this.profile_image = null;
    if($event && $event.length){
      this.profile_image = $event[0];
      // console.log('---------------------------',this.profile_image);
    }
  }

  // uploadFile(event) {
  //   let reader = new FileReader(); // HTML5 FileReader API
  //   let file = event.target.files[0];
  //   if (event.target.files && event.target.files[0]) {
  //     reader.readAsDataURL(file);

  //     // When file uploads set it to file formcontrol
  //     reader.onload = () => {
  //       this.imageUrl = reader.result;
  //       this.editOperatorForm.patchValue({
  //         file: reader.result
  //       });
  //       this.editFile = false;
  //       this.removeUpload = true;
  //     }
  //     // ChangeDetectorRef since file is loading outside the zone
  //     this.cd.markForCheck();        
  //   }
  // }

  onSubmit(_data : {}) {
    console.log("Form Value", this.editOperatorForm.value); 

    this.form = new FormData();
    this.form.append('id',atob(this.route.snapshot.paramMap.get('id')));
    this.form.append('name',this.editOperatorForm.value.first_name);
    this.form.append('email',this.editOperatorForm.value.email);
    this.form.append('gender',this.editOperatorForm.value.gender);
    this.form.append('mobile_no',this.editOperatorForm.value.mobile);
    this.form.append('profile_image',this.profile_image);
    this.adminService.editOperator(this.form).subscribe (

      

      
      (result) => {

        // const user_detail ={
        //   userid:this.authService.currentUserValue.userid,
        //   img: this.authService.currentUserValue.img??"demouser.png",
        //   // username: data.username,
        //   password: "",
        //   // firstName: data.username,
        //   lastName: '',
        //   role: this.authService.currentUserValue.role,
        //   token:this.authService.currentUserValue.token,
        // };
        // localStorage.setItem("currentUser", JSON.stringify(user_detail));
        
        if(result.status_code == 200){

          setTimeout(()=> {
            this.router.navigate(['/admin/operator-list']);
          }, 600 );

        }
        Swal.fire(
          '',
          result.message,
          'success'
        )
        
        
      }, 
      (err) => {
        console.log(err);
        Swal.fire(
          '',
          err.message,
          'error'
        )
      } ) ;

  }

}
