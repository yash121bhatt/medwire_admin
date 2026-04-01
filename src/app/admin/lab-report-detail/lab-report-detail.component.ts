import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChartComponent } from 'ng-apexcharts';
import { map } from 'rxjs';
import { AuthService } from 'src/app/core/service/auth.service';
import { AdminService } from 'src/app/services/admin.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-lab-report-detail',
  templateUrl: './lab-report-detail.component.html',
  styleUrls: ['./lab-report-detail.component.sass']
})
export class LabReportDetailComponent implements OnInit {
  @ViewChild("chart", { static: true }) chart: ChartComponent;
  public lineChartOptions: any;
  ToDay: any;
  ToMonth: any;
  ToYear: any;
  lab_id: any;
  // lab_filter: string = 'weekly';
  datarespose: any;
  dataToday: number[];
  monthlyCategory: any;
  monthlyDatagraph: any;
  yearlyCategory: any[];
  result: any;
  yearlyDatagraph: any;
 


  constructor(
    private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {


    //Dashboard Count API
    this.lab_id = this.route.snapshot.paramMap.get('id');
    const id = {
      lab_id: this.lab_id
    };
    // console.log(lab_id);
    this.authService.currentUserValue.userid,
      this.adminService.dashboardCountData(id).subscribe(
        (result) => {
          // console.log('Data Count =', result);
          // this.ToDay = result.data[0].ToDay ?? '-';
          this.ToDay = result.data.ToDay ?? '-';
          // this.ToMonth = result.data[0].ToMonth ?? '-';
          this.ToMonth = result.data.ToMonth ?? '-';
          // this.ToYear = result.data[0].ToYear ?? '-';
          this.ToYear = result.data.ToYear ?? '-';

        },

        (err) => {
          Swal.fire(
            '',
            err,
            'error'
          )
        }
      );
    this.monthlyCategory   = [];
    this.monthlyDatagraph  = [];
    this.yearlyCategory    = [];
    this.yearlyDatagraph   = [];

    // Graph Today 
    this.today();

    const graphToday = {
      "lab_id": this.route.snapshot.paramMap.get('id'),
      "type": "Today"

    }

    this.adminService.dashboardChart(graphToday).subscribe(
      (result) => {
        this.dataToday = [result.data[0].todayCount];
        this.today();
        console.log('Todays Report', result);

      },
      (err) => {
        Swal.fire(
          '',
          err,
          'error'
        )
      }
    )

    const graphMonthly = {
      "lab_id": this.route.snapshot.paramMap.get('id'),
      "type": "Monthly"

    }
    // console.log('Monthly Reports =',graphMonthly);
    const today = new Date();
    for (var i = 0; i <= 30; i++) {
      var priorDate = new Date(new Date().setDate(today.getDate() - 30));
      priorDate.setDate(priorDate.getDate() + i)
      this.monthlyCategory.push(priorDate.toUTCString().slice(5, 7))
    }
    this.adminService.dashboardChart(graphMonthly).subscribe(
      (result) => {
        console.log('Monthly Reports =',result);

        // this.monthly();

        for (var i = 0, len = this.monthlyCategory.length; i < len; i++) {

          if (result.data.find(({ created_at }) => created_at.slice(8, 10) === this.monthlyCategory[i])) {
            const output = result.data.find(({ created_at }) => created_at.slice(8, 10) === this.monthlyCategory[i])
            this.monthlyDatagraph.push(output.total);

          }
          else {

            this.monthlyDatagraph.push(0);

          }
        }

      },
      (err) => {
       
      }
    )

    const graphYearly = {
      "lab_id": this.route.snapshot.paramMap.get('id'),
      "type": "Yearly"

    }
    this.yearlyCategory = [];
    for (var j = 0; j < 12; j++) {
      var monthName = new Date();
      monthName.setMonth(monthName.getMonth() - j);
      this.yearlyCategory.push(monthName.toUTCString().slice(8, 11));
    }
    this.adminService.dashboardChart(graphYearly).subscribe(
      (result) => {
        console.log('Yearly data =', result)
        // this.yearly();
        for (var i = 0, len = this.yearlyCategory.length; i < len; i++) {
          if (result.data.find(({ monthName }) => monthName.slice(0, 3) === this.yearlyCategory[i])) {
            const output = result.data.find(({ monthName }) => monthName.slice(0, 3) === this.yearlyCategory[i])
            this.yearlyDatagraph.push(output.total);
          }
          else {
            this.yearlyDatagraph.push[0];
          }
        }

      },
      (err) => {
       
      }
    )
  }



  private today() {

    this.lineChartOptions = {
      chart: {
        height: 350,
        type: "line",
        shadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 1,
        },
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      colors: ["#77B6EA", "#545454"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      series: [
        {
          name: "Today's",
          data: this.dataToday,
        },

      ],
      title: {
        text: "Laboratory Report Detail",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5,
        },
      },
      markers: {
        size: 12,
      },
      xaxis: {
        //categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul" , "Aug" , "Sept" , "Oct" , "Nov" , "Dec"],
        title: {
          text: "Today",
        },
        labels: {
          style: {
            colors: "#9aa0ac",
          },
        },
      },
      yaxis: {
        title: {
          text: "Temperature",
        },
        labels: {
          style: {
            color: "#9aa0ac",
          },
        },
        min: 5,
        max: 100,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5,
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

  private monthly() {

    this.lineChartOptions = {
      chart: {
        height: 350,
        type: "line",
        shadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 1,
        },
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      colors: ["#77B6EA", "#545454"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      series: [

        {
          name: "Monthly",
          data: this.monthlyDatagraph
        },

      ],
      title: {
        text: "Laboratory Report Detail",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5,
        },
      },
      markers: {
        size: 12,
      },
      xaxis: {
        categories: this.monthlyCategory,
        title: {
          text: "Month",
        },
        labels: {
          style: {
            colors: "#9aa0ac",
          },
        },
      },
      yaxis: {
        title: {
          text: "Temperature",
        },
        labels: {
          style: {
            color: "#9aa0ac",
          },
        },
        min: 5,
        max: 100,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5,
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

  private yearly() {
    // console.log('Years =', this.yearlyCategory);
    this.lineChartOptions = {
      chart: {
        height: 350,
        type: "line",
        shadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 1,
        },
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      colors: ["#77B6EA", "#545454"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      series: [
        {
          name: "Yearly",
          data: this.yearlyDatagraph
        },
      ],
      title: {
        text: "Laboratory Report Detail",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5,
        },
      },
      markers: {
        size: 12,
      },
      xaxis: {
        categories: this.yearlyCategory,
        title: {
          text: "yearly",
        },
        labels: {
          style: {
            colors: "#9aa0ac",
          },
        },
      },
      yaxis: {
        title: {
          text: "Temperature",
        },
        labels: {
          style: {
            color: "#9aa0ac",
          },
        },
        min: 5,
        max: 100,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5,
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


  todaysData() {
    this.today();
  }
  monthlyData() {
    this.monthly();
  }
  yearlyData() {
    this.yearly();
  }

}
