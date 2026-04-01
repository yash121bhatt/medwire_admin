import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SigninComponent } from "./signin/signin.component";
import { SignupComponent } from "./signup/signup.component";
import { ForgotPasswordComponent } from "./forgot-password/forgot-password.component";
import { LockedComponent } from "./locked/locked.component";
import { Page404Component } from "./page404/page404.component";
import { Page500Component } from "./page500/page500.component";
import { LabSigninComponent } from "./lab-signin/lab-signin.component";
import { LabSignupComponent } from "./lab-signup/lab-signup.component";
import { LabFrgtPswrdComponent } from "./lab-frgt-pswrd/lab-frgt-pswrd.component";
import { OtpConfirmationComponent } from "./otp-confirmation/otp-confirmation.component";
import { AuthGuard } from "../core/guard/auth.guard";
import { ResetpasswordComponent } from "./resetpassword/resetpassword.component";
const routes: Routes = [
  {
    path: "",
    redirectTo: "signin",
    pathMatch: "full",
  },
  {
    path: "signin",
    component: SigninComponent,
  },
  {
    path: "lab-signin",
    component: LabSigninComponent,
  },
  {
    path: "signup",
    component: SignupComponent,
  },
  {
    path: "lab-signup",
    component: LabSignupComponent,
  },
  {
    path: "forgot-password",
    component: ForgotPasswordComponent,
  },
  {
    path: "lab-frgt-pswrd",
    component: LabFrgtPswrdComponent,
  },
  {
    path: "otp-confirmation",
    component: OtpConfirmationComponent,
  },
  {
    path: "resetpassword",
    component: ResetpasswordComponent,
  },

  {
    path: "locked",
    component: LockedComponent,
  },
  {
    path: "page404",
    component: Page404Component,
  },
  {
    path: "page500",
    component: Page500Component,
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthenticationRoutingModule {}
