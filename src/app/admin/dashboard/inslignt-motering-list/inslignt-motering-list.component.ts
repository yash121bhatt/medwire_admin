import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';
import { AdminModule } from '../../admin.module';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexTooltip,
  ApexYAxis,
  ApexPlotOptions,
  ApexStroke,
  ApexLegend,
  ApexFill,
  ApexResponsive,
} from "ng-apexcharts";
import { $$ } from 'protractor';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
  legend: ApexLegend;
  responsive: ApexResponsive[];
  plotOptions: ApexPlotOptions;
  fill: ApexFill;
  colors: string[];
};
export interface Reportdoc {
  // image : string;
  no: any;
  radiology_id: any;
  radiology_name: any;
  total_booking:any;
  total_patients: any;
  total_males: any;
  total_females: any;
  pin_code:any;
}

interface Food {
  value: string;
  viewValue: string;
}
const ELEMENT_DATA: Reportdoc[] = [];

@Component({
  selector: 'app-inslignt-motering-list',
  templateUrl: './inslignt-motering-list.component.html',
  styleUrls: ['./inslignt-motering-list.component.sass']
})
export class InsligntMoteringListComponent implements OnInit {
  InslightMoteringForm: FormGroup;
  lebListData: [];
  public barChartLabOptions: Partial<ChartOptions>;
  public barChartRadioOptions: Partial<ChartOptions>;
  public barChartClinicOptions: Partial<ChartOptions>;
  user_id: any;
  filter_by: any;
  lab_id: any;
  appointment_date: any;
  to_date: any;
  from_date: any;
  month: any;
  year: any;
  age_group: any;
  gender: any;
  blood_group: any;
  lineChartLabellab: string[];
  radioListData:[];
  clinicData:[];
  total_booking:any;
  maxDate = new Date();
  tableForm: FormGroup;
  hideData: any;
  // final_selected_data = [{ variant_sku: '' }, { variant_sku: '' }]
  //mat-tablle-filter
  @ViewChild('empTbSort') empTbSort = new MatSort();
  sort: MatSort;
  urlparameter: any;
  day = false;
  weekly = false;
  monthly = false;
  yearly = false;
  daly =false;
  totalCountAppointment: number;
  totalBookingCountLab: any=[];
  totalBookingCountRadio: any=[];
  totalBookingCountClinic: any=[];
  
  ngAfterViewInit() {
    this.dataSource3.sort = this.empTbSort;
    this.dataSource2.sort = this.empTbSort;
    this.dataSource1.sort = this.empTbSort;
  }


  displayedColumns: string[] = [
    "no",
    "radiology_id",
    "radiology_name",
    "total_booking",
    "complete",
    "future",
    "total_males",
    "total_females",
    "pin_code",
  ];

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  dataSource3 = new MatTableDataSource(ELEMENT_DATA);
  dataSource2 = new MatTableDataSource(ELEMENT_DATA);
  dataSource1 = new MatTableDataSource(ELEMENT_DATA);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource3.filter = filterValue.trim().toLowerCase();
    this.dataSource2.filter = filterValue.trim().toLowerCase();
    this.dataSource1.filter = filterValue.trim().toLowerCase();
  }

  

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private authService: AuthService,
    private router : Router,
  ) {
    this.InslightMoteringForm = this.fb.group({
      lab_id: [""],
      gender: [""],
      filter_by:[""],
      age_group: [""],
      blood_group: [""],
      appointment_date:[""],
      from_date:[""],
      to_date: [""],
      month:[""],
      year:[""],
      pin_code:[""]
    });
  }

  ngOnInit(): void {

 // this.tableForm = this.fb.group({
    //   arr: this.fb.array([])
    // })
    // let arr = this.tableForm.get('arr') as FormArray;
    // for (let i = 0; i < this.final_selected_data.length; i++) {
    //   arr.push(this.fb.group({
    //     variant_sku: [this.final_selected_data[i].variant_sku, [Validators.required]]
    //   }))
    // }

    this.dataSource3.paginator = this.paginator;
    this.dataSource2.paginator = this.paginator;
    this.dataSource1.paginator = this.paginator;
    this.maxDate;
    this.Labchart();
    this.Radiochart();
    this.ClinicChart();
    this.laboratryList();
  //  this.insightAppointmant();
  // this.listRadio();
  // this.listClinic();
    this.radilologyList();
    this.clinicList();
    this.generateReport();
    this.generateReportRadio();
    this.generateReportClinic();
  }

  changediv(divid) {
    if (divid === "day") {
      this.day = true;
      this.weekly = false;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "weekly") {
      this.day = false;
      this.weekly = true;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "monthly") {
      this.day = false;
      this.weekly = false;
      this.monthly = true;
      this.yearly = false;
    }else if(divid === "yearly"){
      this.day = false;
      this.weekly = false;
      this.monthly = false;
      this.yearly = true;
    }

  }

  changedivradio(divid){
    if (divid === "day") {
      this.daly = true;
      this.weekly = false;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "weekly") {
      this.day = false;
      this.weekly = true;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "monthly") {
      this.day = false;
      this.weekly = false;
      this.monthly = true;
      this.yearly = false;
    }else if(divid === "yearly"){
      this.day = false;
      this.weekly = false;
      this.monthly = false;
      this.yearly = true;
    }

  }


  changedivclinic(divid){
    if (divid === "day") {
      this.day = true;
      this.weekly = false;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "weekly") {
      this.day = false;
      this.weekly = true;
      this.monthly = false;
      this.yearly = false;
    }
    else if (divid === "monthly") {
      this.day = false;
      this.weekly = false;
      this.monthly = true;
      this.yearly = false;
    }else if(divid === "yearly"){
      this.day = false;
      this.weekly = false;
      this.monthly = false;
      this.yearly = true;
    }

  }

  tabClick(e) {
    if(e.tab.textLabel == "Laboratory"){
       this.generateReport();
    }else if(e.tab.textLabel == "Radiology"){
       this.generateReportRadio();
    }else if(e.tab.textLabel == "Clinic"){
       this.generateReportClinic();
    }
    // console.log('click', e.tab.textLabel);
  }

  onSubmit() {

    // const data = {
    //   admin_id: this.authService.currentUserValue.userid,
    //   role_id: 4,
    //   filter_by: this.filter_by,
    //   lab_id: this.lab_id,
    //   appointment_date: this.appointment_date,
    //   from_date: this.from_date,
    //   to_date: this.to_date,
    //   month: this.month,
    //   year: this.year,
    //   age_group: this.age_group,
    //   gender: this.gender,
    //   blood_group: this.blood_group,
    // }
    // this.adminService.insightAppointmant(data).subscribe((res:any)=>{
    //   console.log(res);
      
    // },(error:any)=>{
    //   console.log(error);
      
    // })

  }


  laboratryList() {
    const data = {
      role_id: 3
    };
    this.adminService.laboratryList(data).subscribe((res: any) => {
      this.lebListData = res.data;
  
    })
  }

  radilologyList(){
    const data = {
      role_id: 4
    };
    this.adminService.laboratryList(data).subscribe((res: any) => {
      this.radioListData = res.data;
    })
  }

  clinicList(){
    const data={
      admin_id : this.authService.currentUserValue.userid,
    }
    this.adminService.clinicList(data).subscribe((res:any)=>{
      console.log(res);
      this.clinicData = res.data;
    })
  }

//  lab table
  // insightAppointmant() {
  //   const data = { 
  //     admin_id: this.authService.currentUserValue.userid,
  //     role_id: 3,
  //     filter_by: this.InslightMoteringForm.value.filter_by,
  //     lab_id: this.InslightMoteringForm.value.lab_id,
  //     appointment_date: this.InslightMoteringForm.value.appointment_date,
  //     from_date: this.InslightMoteringForm.value.from_date,
  //     to_date: this.InslightMoteringForm.value.to_date,
  //     week: this.InslightMoteringForm.value.week,
  //     month: this.InslightMoteringForm.value.month,
  //     year: this.InslightMoteringForm.value.year,
  //     age_group: this.InslightMoteringForm.value.age_group,
  //     gender: this.InslightMoteringForm.value.gender,
  //     blood_group: this.InslightMoteringForm.value.blood_group,
  //     pin_code: this.InslightMoteringForm.value.pin_code,
  //   }
    
  //   this.adminService.insightAppointmant(data).subscribe((res: any) => {
  //      this.dataSource3 = res.data;
  //     this.dataSource3 = new MatTableDataSource(res.data);
  //     this.dataSource3.sort = this.empTbSort;
  //     this.dataSource3.paginator = this.paginator;
  //   },(error:any)=>{
      
  //     Swal.fire(
  //       'Data Not Found',
  //       error.message,
  //       'error'
  //     )
  //   })
    
  // }

  // lab add

  generateReport() {
     this.totalBookingCountLab = [];
     const data = {
      admin_id: this.authService.currentUserValue.userid,
      role_id: 3,
      filter_by: this.InslightMoteringForm.value.filter_by,
      lab_id: this.InslightMoteringForm.value.lab_id,
      appointment_date: this.InslightMoteringForm.value.appointment_date,
      from_date: this.InslightMoteringForm.value.from_date,
      to_date: this.InslightMoteringForm.value.to_date,
      week: this.InslightMoteringForm.value.week,
      month: this.InslightMoteringForm.value.month,
      year: this.InslightMoteringForm.value.year,
      age_group: this.InslightMoteringForm.value.age_group,
      gender: this.InslightMoteringForm.value.gender,
      blood_group: this.InslightMoteringForm.value.blood_group,
      pin_code: this.InslightMoteringForm.value.pin_code,
    }
    this.adminService.insightAppointmant(data).subscribe((res:any)=>{

      this.dataSource3 = new MatTableDataSource(res.data);
      this.dataSource3.sort = this.empTbSort;
      this.dataSource3.paginator = this.paginator;

      var sumLAbTotalBooking: number = res.data.map(a => a.total_booking).reduce(function(a, b)
         {
          return a + b;
         });
      

      // if(res.status_code === 200){
      //   this.totalBookingCountLab.push(sumLAbTotalBooking);
      //   this.insightAppointmant();
      //   setTimeout(() => {
      //     this.Labchart();
      //   }, 800);

      // }

      if(res.status_code === 200){
        this.totalBookingCountLab.push(sumLAbTotalBooking);
        setTimeout(() => {
          this.Labchart();
        }, 800);
     
      }
      
    },(error:any)=>{
      Swal.fire(
        '',
        error.message,
        'error'
      )
    })

  }

  // list Radio


  // listRadio(){

  //   const data = {
  //     admin_id: this.authService.currentUserValue.userid,
  //     role_id: 4,
  //     filter_by: this.InslightMoteringForm.value.filter_by,
  //     lab_id: this.InslightMoteringForm.value.lab_id,
  //     appointment_date: this.InslightMoteringForm.value.appointment_date,
  //     from_date: this.InslightMoteringForm.value.from_date,
  //     to_date: this.InslightMoteringForm.value.to_date,
  //     week: this.InslightMoteringForm.value.week,
  //     month: this.InslightMoteringForm.value.month,
  //     year: this.InslightMoteringForm.value.year,
  //     age_group: this.InslightMoteringForm.value.age_group,
  //     gender: this.InslightMoteringForm.value.gender,
  //     blood_group: this.InslightMoteringForm.value.blood_group,
  //     pin_code: this.InslightMoteringForm.value.pin_code,
  //   }
    
  //   this.adminService.insightAppointmant(data).subscribe((res: any) => {
  //     this.dataSource2 = res.data;
  //     this.dataSource2 = new MatTableDataSource(res.data);
  //     this.dataSource2.sort = this.empTbSort;
  //     this.dataSource2.paginator = this.paginator;
  //   })
  
  // }

// add radio

// generateReportRadio() {
//   this.totalBookingCountRadio = [];
//   const data = {
//     admin_id: this.authService.currentUserValue.userid,
//     role_id: 4,
//     filter_by: this.InslightMoteringForm.value.filter_by,
//     lab_id: this.InslightMoteringForm.value.lab_id,
//     appointment_date: this.InslightMoteringForm.value.appointment_date,
//     from_date: this.InslightMoteringForm.value.from_date,
//     to_date: this.InslightMoteringForm.value.to_date,
//     week: this.InslightMoteringForm.value.week,
//     month: this.InslightMoteringForm.value.month,
//     year: this.InslightMoteringForm.value.year,
//     age_group: this.InslightMoteringForm.value.age_group,
//     gender: this.InslightMoteringForm.value.gender,
//     blood_group: this.InslightMoteringForm.value.blood_group,
//     pin_code: this.InslightMoteringForm.value.pin_code,
//   }
//   this.adminService.insightAppointmant(data).subscribe((res:any)=>{

//     this.dataSource2 = new MatTableDataSource(res.data);
//     this.dataSource2.sort = this.empTbSort;
//     this.dataSource2.paginator = this.paginator;

  
//     var sumRadioTotalBooking: number = res.data.map(a => a.total_booking).reduce(function(a, b)
//     {
//      return a + b;
//     });



// if(res.status_code === 200){
//   this.totalBookingCountRadio.push(sumRadioTotalBooking);
//   setTimeout(() => {
//     this.Radiochart();
//   }, 800);

// }
 
// },(error:any)=>{
//  Swal.fire(
//    '',
//    error.message,
//    'error'
//  )
// })

// }


generateReportRadio() {
  this.user_id = this.authService.currentUserValue.userid;

  this.totalBookingCountRadio = [];
  const data = {
      admin_id: this.authService.currentUserValue.userid,
      role_id: 4,
      filter_by: this.InslightMoteringForm.value.filter_by,
      lab_id: this.InslightMoteringForm.value.lab_id,
      appointment_date: this.InslightMoteringForm.value.appointment_date,
      from_date: this.InslightMoteringForm.value.from_date,
      to_date: this.InslightMoteringForm.value.to_date,
      week: this.InslightMoteringForm.value.week,
      month: this.InslightMoteringForm.value.month,
      year: this.InslightMoteringForm.value.year,
      age_group: this.InslightMoteringForm.value.age_group,
      gender: this.InslightMoteringForm.value.gender,
      blood_group: this.InslightMoteringForm.value.blood_group,
      pin_code: this.InslightMoteringForm.value.pin_code,
      }
  this.adminService.insightAppointmant(data).subscribe((res:any)=>{
    
    this.dataSource2 = new MatTableDataSource(res.data);
    this.dataSource2.sort = this.empTbSort;
    this.dataSource2.paginator = this.paginator;


var sumRadioTotalBooking: number = res.data.map(a => a.total_booking).reduce(function(a, b)
{
 return a + b;
});

 if(res.status_code === 200){
   this.totalBookingCountRadio.push(sumRadioTotalBooking);
   setTimeout(() => {
     this.Radiochart();
   }, 800);

 }
 
},(error:any)=>{
 Swal.fire(
   '',
   error.message,
   'error'
 )
})

}




//  list clinic

// listClinic(){


//   const data = {
//     admin_id: this.authService.currentUserValue.userid,
//     role_id: 8,
//     filter_by: this.InslightMoteringForm.value.filter_by,
//     lab_id: this.InslightMoteringForm.value.lab_id,
//     appointment_date: this.InslightMoteringForm.value.appointment_date,
//     from_date: this.InslightMoteringForm.value.from_date,
//     to_date: this.InslightMoteringForm.value.to_date,
//     week: this.InslightMoteringForm.value.week,
//     month: this.InslightMoteringForm.value.month,
//     year: this.InslightMoteringForm.value.year,
//     age_group: this.InslightMoteringForm.value.age_group,
//     gender: this.InslightMoteringForm.value.gender,
//     blood_group: this.InslightMoteringForm.value.blood_group,
//     pin_code: this.InslightMoteringForm.value.pin_code,
//   }
  
//   this.adminService.insightAppointmant(data).subscribe((res: any) => {
//     this.dataSource1 = res.data;
//     this.dataSource1 = new MatTableDataSource(res.data);
//     this.dataSource1.sort = this.empTbSort;
//     this.dataSource1.paginator = this.paginator;
//   })

// }

// Add clinic

generateReportClinic() {
  this.totalBookingCountClinic = [];
  const data = {
    admin_id: this.authService.currentUserValue.userid,
    role_id: 8,
    filter_by: this.InslightMoteringForm.value.filter_by,
    lab_id: this.InslightMoteringForm.value.lab_id,
    appointment_date: this.InslightMoteringForm.value.appointment_date,
    from_date: this.InslightMoteringForm.value.from_date,
    to_date: this.InslightMoteringForm.value.to_date,
    week: this.InslightMoteringForm.value.week,
    month: this.InslightMoteringForm.value.month,
    year: this.InslightMoteringForm.value.year,
    age_group: this.InslightMoteringForm.value.age_group,
    gender: this.InslightMoteringForm.value.gender,
    blood_group: this.InslightMoteringForm.value.blood_group,
    pin_code: this.InslightMoteringForm.value.pin_code,
  }
  this.adminService.insightAppointmant(data).subscribe((res:any)=>{

    this.dataSource1 = new MatTableDataSource(res.data);
    this.dataSource1.sort = this.empTbSort;
    this.dataSource1.paginator = this.paginator;

    var sumClinicTotalBooking: number = res.data.map(a => a.total_booking).reduce(function(a, b)
    {
     return a + b;
    });
 

 if(res.status_code === 200){
   this.totalBookingCountClinic.push(sumClinicTotalBooking);
   setTimeout(() => {
     this.ClinicChart();
   }, 800);

 }

// if(res.status_code === 200){
//   this.totalBookingCountClinic.push(sumClinicTotalBooking);
//   setTimeout(() => {
//     this.ClinicChart();
//   }, 800);

// }
 
},(error:any)=>{
 Swal.fire(
   '',
   error.message,
   'error'
 )
})

}

private Labchart() {
  this.barChartLabOptions = {
    series: [
      {
        name: "Laboratory Total Booking",
        data: this.totalBookingCountLab,
      },
      
    ],
    chart: {
      type: "bar",
      height: 300,
      foreColor: "#9aa0ac",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "10%",
      },
    },
    dataLabels: {
      enabled: false,
    },

    xaxis: {
      type: "category",
      categories: ["Count"],
    },

    legend: {
      show: false,
    },
    fill: {
      opacity: 0.8,
      colors: ["#01B8AA", "#374649", "#FD625E", "#F2C80F"],
    },
    tooltip: {
      theme: "dark",
      marker: {
        show: true,
      },
      x: {
        show: true,
      },
    },
  };
}

private Radiochart() {
  this.barChartRadioOptions = {
    series: [
      {
        name: "Radiology Total Booking",
        data: this.totalBookingCountRadio,
      },
    
    ],
    chart: {
      type: "bar",
      height: 300,
      foreColor: "#9aa0ac",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "10%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      type: "category",
      categories: ["Count"],
    },
    legend: {
      show: false,
    },
    fill: {
      opacity: 0.8,
      colors: ["#01B8AA", "#374649", "#FD625E", "#F2C80F"],
    },
    tooltip: {
      theme: "dark",
      marker: {
        show: true,
      },
      x: {
        show: true,
      },
    },
  };
}

private ClinicChart() {
  this.barChartClinicOptions = {
    series: [
      {
        name: "Clinic Total Booking",
        data: this.totalBookingCountClinic,
      },
      
    ],
    chart: {
      type: "bar",
      height: 300,
      foreColor: "#9aa0ac",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "10%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      type: "category",
      categories: ["Count"],
    },
    legend: {
      show: false,
    },
    fill: {
      opacity: 0.8,
      colors: ["#01B8AA", "#374649", "#FD625E", "#F2C80F"],
    },
    tooltip: {
      theme: "dark",
      marker: {
        show: true,
      },
      x: {
        show: true,
      },
    },
  };
}

resetFormLab(){
  this.InslightMoteringForm.reset();
  this.generateReport();
}
resetFormRadio(){
  this.InslightMoteringForm.reset();
  this.generateReportRadio();
}
resetFormClinic(){
  this.InslightMoteringForm.reset();
  this.generateReportClinic();
}

}
