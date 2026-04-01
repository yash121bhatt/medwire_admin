import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, Observable, of } from "rxjs";
import { map } from "rxjs/operators";
import { User } from "../models/user";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User>;
  public currentUser: Observable<User>;
  usertype: any;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User>(
      JSON.parse(localStorage.getItem("currentUser"))
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string) {
    return this.http
      .post<any>(`${environment.apiUrl}admin/login`, {
        email,
        password,
      })
      .pipe(
        map((user) => {
          // store user details and jwt token in local storage to keep user logged in between page refreshes
          // const user_detail ={
          //   userid:user.data.userData.id,
          //   img:user.data.userData.profile_image??"demouser.png",
          //   username: user.data.userData.username,
          //   password: "",
          //   firstName: user.data.userData.first_name,
          //   lastName: user.data.userData.last_name,
          //   role: user.data.userData.user_type,
          //   token: user.data.token,
          // };
          this.usertype = 'admin';
           
          this.http.post<any>(`${environment.apiUrl}admin/admin-profile`, {
            id:user.data.userData.id,
           },{headers:{'x-access-token': user.data.token}}).subscribe(
            (result)=>{
            const user_detail ={
            userid:user.data.userData.id,
            img: result.data[0].img??"assets/image/user/demouser.png",
            username: result.data[0].username,
            password: "",
            firstName: result.data[0].username,
            lastName: "",
            role: this.usertype,
            token: user.data.token,
            image_name:result.data[0].image_name??'demouser.png'
          
          };
          localStorage.setItem("currentUser", JSON.stringify(user_detail)); 
          this.currentUserSubject.next(user_detail);
          
          },
          (error)=>{
            console.log(error)
          }

          );
          //localStorage.setItem("currentUser", JSON.stringify(user_detail));
          //this.currentUserSubject.next(user_detail);
        
           return user;  
        })
      );
  }

  logout() {
    // remove user from local storage to log user out
    localStorage.removeItem("currentUser");
    this.currentUserSubject.next(null);
    return of({ success: false });
  }
}
