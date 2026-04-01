import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpService } from './http.service';
 

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private _httpservices : HttpService) { }

  //  Sign In  Admin
  signIn(data:any){
    return this._httpservices.post(environment.apiUrl +'auth/signin',data);  
  }
 
  // Profile data get
  adminProfile(id:any){
    return this._httpservices.post(environment.apiUrl +'admin/admin-profile',id);  
  }

   //Update password
  updatePassword(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/updatePassword',data);  
  }

  //Update Profile Info
  profileUpdate(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/updateProfile',data);  
  }

  // Update Profile Info
  editProfile(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/updateProfile',data);  
  }
  
  //Dashboard Count
  dashboardCount(obj:any){
    return this._httpservices.post(environment.apiUrl +'admin/dashboard_count',obj);  
  }


  //New Patients
  patientList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/patient_list',data);  
  }


  //Laboratory List
  laboratryList(roleId:any){

    return this._httpservices.post(environment.apiUrl +'admin/laboratry_list',roleId);  
  }


  //Laboratory List
  radiologiestList(roleId:any){
    return this._httpservices.post(environment.apiUrl +'admin/laboratry_list',roleId);  
  }
  
   //patient_detail
  memberList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/patient_detail',data);  
  }

  
  //Laboratory Approve
  approveUser(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/labradListApprove',data);  
  }

  //Laboratory Approve
  addOperator(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/add-operater',data);  
  }

  //Laboratory Approve
  operatorData(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/operater',data);  
  }

  //Laboratory Approve
  operatorList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/operater-list',data);  
  }

  //Laboratory Approve
  editOperator(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/edit-operater',data);  
  }

  //Laboratory Approve
  deleteOperator(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/operater-delete',data);  
  }

  //Laboratory Approve
  dashboardCountData(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/dashboard-day-month-year-count',data);  
  }

   //Laboratory Approve
   dashboardChart(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/dashboard-chart',data);  
  }

  // Dashboard Graph API 
  
  adminDashboardGraph(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/card-data-count',data);  
  }

  //Forget Password 

  forgetPassword(data:any){
    return this._httpservices.postNoToken(environment.apiUrl +'admin/forgotPassword',data);  
  }

  // OTP Confirmation 

  otpConfirmation(data:any){
    return this._httpservices.postNoToken(environment.apiUrl +'admin/check-otp-verify',data);  
  }

  //Reset Password
  
  resetpassword(data:any){
    return this._httpservices.postNoToken(environment.apiUrl +'admin/resetPassword',data);  
  }

  // Permission Add

  addPermission(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/add-operator-permission',data);  
  }

  //Permission List
  permissionList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/show-operator-permission',data);  
  }

  // V Code 

  //Doctors List
  doctorsList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/doctor-list',data);  
  }

  //Clinic List
  clinicList(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/clinic-list',data);  
  }
  
  //Clinic Approve
  approveClinic(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/userListApprove',data);  
  }

  // add Plan
  addPlan(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/add-plan',data);   
  }

  // Plan List 
  getallPlan(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/plan-list',data); 
  }


 //Delete Plan

 deleteplan(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/delete-plan',data); 
 }

 // Plain Detail

 plainDetail(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/plan-detail',data); 
 }

 //Update Plan 
 updatePlan(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/update-plan',data); 
 }

   // Get All Appointments

   paymentStatus(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/get-all-appointments',data); 
  }

  paymentAppointments(data:any){
    return this._httpservices.post(environment.apiUrl +'admin/get-all-appointments-for-admin',data); 
  }

  insightAppointmant(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/get-insight-appointments',data);
}

radilologyList(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/laboratry_list',data);
}

// Commission Add
addCommission(data){
  return this._httpservices.post(environment.apiUrl +'admin/add-commission',data);  
}

// Specific Lab and radiologist List
specificLabRadioList(data){
  return this._httpservices.post(environment.apiUrl + 'admin/get-specific-lab-radiology-list',data);
}

// Delete Commission
deleteCommission(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/delete-commission',data);  
}

// Get Commission Detail
getCommissionDetail(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/get-commission-detail',data);  
}

// Update Commission
updateCommission(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/update-commission',data);  
}

// Commission List
commissionsList(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/get-all-commissions',data);  
} 

setDefaultPlan(data:any){
  return this._httpservices.post(environment.apiUrl +"admin/set-as-default-plan",data);  
}


// Billing History

billingHistory(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/billing-history',data);
}

//billing-unpaid-history

unpaidBillingHistory(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/billing-unpaid-history',data);
}

//get-all-appointments

getAllAppointments(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/get-all-appointments',data);
}

// Billing Paid History

billingPaidHistory(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/billing-paid-history',data);
}

// Add Billing Unpaid History

addBillingUnpaidHistory(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/add-billing-unpaid-history',data);
}

billingPaidRadioHistory(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/billing-paid-history',data);
}

prescriptionDetai(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/get-all-appointment-for-doctor-list',data);
}

appointmentListunpaid(data:any){
  return this._httpservices.post(environment.apiUrl +'admin/billing-history-appointments',data);
}

planPurchaseHistory(){
  return this._httpservices.post(environment.apiUrl +"admin/plan-purchase-history",{});  
}

}
