import { Component, OnInit ,ViewChild} from '@angular/core';
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatSort } from '@angular/material/sort';
import { AuthService } from "src/app/core/service/auth.service";
import { environment } from "src/environments/environment";
import { AdminService } from 'src/app/services/admin.service';

export interface PeriodicElement {
  notification_sent_by: number;
  notification_for: string;
  notification_title:string;
  notification_date_time: string;
  description: string;
  actions: any;
}
const ELEMENT_DATA: PeriodicElement[] = [];

@Component({
  selector: 'app-plan-purchase-history',
  templateUrl: './plan-purchase-history.component.html',
  styleUrls: ['./plan-purchase-history.component.sass']
})

export class PlanPurchaseHistoryComponent implements OnInit {
  userId:any;
  payment_status: boolean = true
  @ViewChild('empTbSort') empTbSort = new MatSort();
  displayedColumns: string[] = [
    "no",
    "type",
    "name",
    "plan_name",
    "plan_price",
    "validity",
    "purchase_date",
    "expiry_date",
    "payment_status",
  ];
  dataSource = ELEMENT_DATA;
  // dataSource2 = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(ELEMENT_DATA);
  constructor(private adminService : AdminService, private authService : AuthService) { }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
    this.userId = this.authService.currentUserValue.userid;
    if(this.userId){
       this.planPurchaseHistory();
    }
  }

  planPurchaseHistory(){
   this.adminService.planPurchaseHistory().subscribe(
    (result) => {
    
      this.dataSource3 = new MatTableDataSource(result.data); 
      this.dataSource3.sort = this.empTbSort;
      this.dataSource3.paginator = this.paginator;
  
    },
    (err) => {
      console.log(err);
    }
  );

  }
  
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
  }
 

}
