import { Component, OnInit } from "@angular/core";
import { AdminService } from "../../../services/admin.service";
import { DatePipe } from '@angular/common';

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
@Component({
  selector: "app-main",
  templateUrl: "./main.component.html",
  styleUrls: ["./main.component.scss"],
  providers: [DatePipe]
})
export class MainComponent implements OnInit {
  public cardChart1: any;
  public cardChart1Data: any;
  public cardChart1Label: any;

  public cardChart2: any;
  public cardChart2Data: any;
  public cardChart2Label: any;

  public cardChart3: any;
  public cardChart3Data: any;
  public cardChart3Label: any;

  public cardChart4: any;
  public cardChart4Data: any;
  public cardChart4Label: any;

  public lineChart2Options: any;

  public newPatients: number;
  public oldPatients: number;
  public newLab: number;
  public oldLab: number;
  public newRadio: number;
  public oldRadio: number;
  public newDoctor: number;
  public oldDoctor:number;
  public newClinic:number;
  public oldClinic:number;
  public newAppointments:number;
  public oldAppointments:number;
  public clinicTotalAppointment:number;
  public clinicTodayAppointment:number;
  public labTotalReport:number;
  public radioTotalReport:number;
  public labTodayReport:number;
  public radioTodayReport:number;

  public areaChartOptions: Partial<ChartOptions>;
  public barChartOptions: Partial<ChartOptions>;
  public barChartOptionsRadio :Partial<ChartOptions>;
  lineChartLabelpatient: string[];
  patientnew_Data: any;
  patientold_Data: any;
  grandTotal: any;
  lineChartLabellab: string[];
  grandTotallab: any;
  labnew_Data: any;
  labold_Data: any;
  grandTotalradio: any;
  lineChartLabelradio: string[];
  radionew_Data: any;
  radio_old_Data: any;
  lineChartpatientDate: any[];
  constructor(
    private adminService: AdminService,
    private datePipe: DatePipe
    ) { }
  ngOnInit() {
    let obj = "";
    this.lineChartpatientDate = [];
      for(let i=0; i<7;i++){
        var date      = new Date();
        var next_date = new Date(date.setDate(date.getDate() -i));
        var next_sec_date = this.datePipe.transform(next_date, 'yyyy-MM-dd');
        this.lineChartpatientDate.push(next_sec_date);
      }
      
    this.adminService.dashboardCount(obj).subscribe(
      (result) => {
        this.newPatients = result.data.new_patients;
        this.oldPatients = result.data.old_patients;
        this.newLab = result.data.new_lab;
        this.oldLab = result.data.old_lab;
        this.newRadio = result.data.new_radio;
        this.oldRadio = result.data.old_radio;
        this.newDoctor = result.data.new_doctor;
        this.oldDoctor = result.data.old_doctor;
        this.newClinic = result.data.new_clinic;
        this.oldClinic = result.data.old_clinic;
        this.newAppointments = result.data.new_appointment;
        this.oldAppointments = result.data.old_appointment;
        this.clinicTotalAppointment = result.data.clinicTotalAppointment;
        this.clinicTodayAppointment = result.data.clinicTodayAppointment;
        this.labTotalReport = result.data.labTotalReport;
        this.radioTotalReport = result.data.radioTotalReport;
        this.labTodayReport = result.data.labTodayReport;
        this.radioTodayReport = result.data.radioTodayReport;
      })

 
    this.lineChartLabelpatient = [];
    this.patientnew_Data = [];
    this.patientold_Data = [];

    this.lineChartLabellab =[];
    this.labnew_Data=[];
    this.labold_Data=[];

    this.lineChartLabelradio =[];
    this.radionew_Data=[];
    this.radio_old_Data=[];

    this.smallChart1();
    this.smallChart2();
    this.smallChart3();
    this.smallChart4();

    this.chartpatient();
    this.chartLaborateries();
    this.chartRadiology();

    this.patientGraphData();
    this.laborateryGraphData();
    this.radiologyGraphData();

  }

  patientGraphData() {
    const patientData = {
      role_id: '2'
    }

    this.adminService.adminDashboardGraph(patientData).subscribe(
      (result) => {
        this.grandTotal = result.data[0].grandtotal;
        this.lineChartLabelpatient = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        for (var i = 0, len = this.lineChartLabelpatient.length; i < len; i++) {
          if (result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabelpatient[i])) {
            const output = result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabelpatient[i])
            this.patientnew_Data.push(output.current_total);
            this.patientold_Data.push(output.grandtotal);
            this.grandTotal = output.grandtotal;
          }
          else {
            this.patientnew_Data.push(0);
            this.patientold_Data.push(this.grandTotal);
          }
          setTimeout(() => {
            this.chartpatient();
          }, 800);

        }
      },
      (err) => {

      }
    )

  }

  laborateryGraphData() {
    const labData = {
      role_id: '3'
    }

    this.adminService.adminDashboardGraph(labData).subscribe(
      (result) => {
        this.grandTotallab = result.data[0].runing_total;
        this.lineChartLabellab = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        for (var i = 0, len = this.lineChartLabellab.length; i < len; i++) {
          if (result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabellab[i])) {
            const output = result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabellab[i])
            this.labnew_Data.push(output.current_total);
            this.labold_Data.push(output.runing_total);
            this.grandTotallab = output.runing_total;
          }
          else {
            this.labnew_Data.push(0);
            this.labold_Data.push(this.grandTotallab);
          }
          setTimeout(() => {
            this.chartLaborateries();
          }, 800);

        }
      },
      (err) => {

      }
    )
  }

  radiologyGraphData() {
    const radioData = {
      role_id: '4'
    }

    this.adminService.adminDashboardGraph(radioData).subscribe(
      (result) => {
        this.grandTotalradio = result.data[0].runing_total;
        this.lineChartLabelradio = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        for (var i = 0, len = this.lineChartLabelradio.length; i < len; i++) {
          if (result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabelradio[i])) {
            const output = result.data.find(({ day_name }) => day_name.slice(0, 3) === this.lineChartLabelradio[i])
            this.radionew_Data.push(output.current_total);
            this.radio_old_Data.push(output.runing_total);
            this.grandTotalradio = output.runing_total;
          }
          else {
            this.radionew_Data.push(0);
            this.radio_old_Data.push(this.grandTotalradio);
          }
          setTimeout(() => {
            this.chartRadiology();
          }, 800);

        }
      },
      (err) => {

      }
    )
  }


  private smallChart1() {
    this.cardChart1 = {
      responsive: true,
      tooltips: {
        enabled: false,
      },
      legend: {
        display: false,
      },
      scales: {
        yAxes: [
          {
            gridLines: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              beginAtZero: true,
              display: false,
            },
          },
        ],
        xAxes: [
          {
            gridLines: {
              drawBorder: false,
              display: false,
            },
            ticks: {
              display: false,
            },
          },
        ],
      },
      title: {
        display: false,
      },
    };
    this.cardChart1Data = [
      {
        label: "New Patients",
        data: [50, 61, 80, 50, 72, 52, 60, 41, 30, 45, 70, 40, 93, 63, 50, 62],
        borderWidth: 4,
        pointStyle: "circle",
        pointRadius: 4,
        borderColor: "rgba(103,119,239,.7)",
        pointBackgroundColor: "rgba(103,119,239,.2)",
        backgroundColor: "rgba(103,119,239,.2)",
        pointBorderColor: "transparent",
      },
    ];
    this.cardChart1Label = [
      "16-07-2018",
      "17-07-2018",
      "18-07-2018",
      "19-07-2018",
      "20-07-2018",
      "21-07-2018",
      "22-07-2018",
      "23-07-2018",
      "24-07-2018",
      "25-07-2018",
      "26-07-2018",
      "27-07-2018",
      "28-07-2018",
      "29-07-2018",
      "30-07-2018",
      "31-07-2018",
    ];
  }
  private smallChart2() {
    this.cardChart2 = {
      responsive: true,
      tooltips: {
        enabled: false,
      },
      legend: {
        display: false,
      },
      scales: {
        yAxes: [
          {
            gridLines: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              beginAtZero: true,
              display: false,
            },
          },
        ],
        xAxes: [
          {
            gridLines: {
              drawBorder: false,
              display: false,
            },
            ticks: {
              display: false,
            },
          },
        ],
      },
      title: {
        display: false,
      },
    };
    this.cardChart2Data = [
      {
        label: "New Patients",
        data: [50, 61, 80, 50, 40, 93, 63, 50, 62, 72, 52, 60, 41, 30, 45, 70],
        borderWidth: 4,
        pointStyle: "circle",
        pointRadius: 4,
        borderColor: "rgba(253,126,20,.7)",
        pointBackgroundColor: "rgba(253,126,20,.2)",
        backgroundColor: "rgba(253,126,20,.2)",
        pointBorderColor: "transparent",
      },
    ];
    this.cardChart2Label = [
      "16-07-2018",
      "17-07-2018",
      "18-07-2018",
      "19-07-2018",
      "20-07-2018",
      "21-07-2018",
      "22-07-2018",
      "23-07-2018",
      "24-07-2018",
      "25-07-2018",
      "26-07-2018",
      "27-07-2018",
      "28-07-2018",
      "29-07-2018",
      "30-07-2018",
      "31-07-2018",
    ];
  }
  private smallChart3() {
    this.cardChart3 = {
      responsive: true,
      tooltips: {
        enabled: false,
      },
      legend: {
        display: false,
      },
      scales: {
        yAxes: [
          {
            gridLines: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              beginAtZero: true,
              display: false,
            },
          },
        ],
        xAxes: [
          {
            gridLines: {
              drawBorder: false,
              display: false,
            },
            ticks: {
              display: false,
            },
          },
        ],
      },
      title: {
        display: false,
      },
    };
    this.cardChart3Data = [
      {
        label: "New Patients",
        data: [52, 60, 41, 30, 45, 70, 50, 61, 80, 50, 72, 40, 93, 63, 50, 62],
        borderWidth: 4,
        pointStyle: "circle",
        pointRadius: 4,
        borderColor: "rgba(40,167,69,.7)",
        pointBackgroundColor: "rgba(40,167,69,.2)",
        backgroundColor: "rgba(40,167,69,.2)",
        pointBorderColor: "transparent",
      },
    ];
    this.cardChart3Label = [
      "16-07-2018",
      "17-07-2018",
      "18-07-2018",
      "19-07-2018",
      "20-07-2018",
      "21-07-2018",
      "22-07-2018",
      "23-07-2018",
      "24-07-2018",
      "25-07-2018",
      "26-07-2018",
      "27-07-2018",
      "28-07-2018",
      "29-07-2018",
      "30-07-2018",
      "31-07-2018",
    ];
  }
  private smallChart4() {
    this.cardChart4 = {
      responsive: true,
      tooltips: {
        enabled: false,
      },
      legend: {
        display: false,
      },
      scales: {
        yAxes: [
          {
            gridLines: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              beginAtZero: true,
              display: false,
            },
          },
        ],
        xAxes: [
          {
            gridLines: {
              drawBorder: false,
              display: false,
            },
            ticks: {
              display: false,
            },
          },
        ],
      },
      title: {
        display: false,
      },
    };
    this.cardChart4Data = [
      {
        label: "New Patients",
        data: [30, 45, 70, 40, 93, 63, 50, 62, 50, 61, 80, 50, 72, 52, 60, 41],
        borderWidth: 4,
        pointStyle: "circle",
        pointRadius: 4,
        borderColor: "rgba(0,123,255,.7)",
        pointBackgroundColor: "rgba(0,123,255,.2)",
        backgroundColor: "rgba(0,123,255,.2)",
        pointBorderColor: "transparent",
      },
    ];
    this.cardChart4Label = [
      "16-07-2018",
      "17-07-2018",
      "18-07-2018",
      "19-07-2018",
      "20-07-2018",
      "21-07-2018",
      "22-07-2018",
      "23-07-2018",
      "24-07-2018",
      "25-07-2018",
      "26-07-2018",
      "27-07-2018",
      "28-07-2018",
      "29-07-2018",
      "30-07-2018",
      "31-07-2018",
    ];
  }
  private chartpatient() {
    
    this.areaChartOptions = {
      series: [
        {
          name: "New Patients",
          data: this.patientnew_Data,
        },
        {
          name: "Old Patients",
          data: this.patientold_Data,
        },
      ],
      chart: {
        height: 300,
        type: "area",
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      colors: ["#407fe4", "#908e8e"],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
      },
      xaxis: {
        type: "datetime",
        categories: this.lineChartpatientDate.reverse(),
      },
      legend: {
        show: true,
        position: "top",
        horizontalAlign: "center",
        offsetX: 0,
        offsetY: 0,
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

  private chartLaborateries() {
    this.barChartOptions = {
      series: [
        {
          name: "Old Laboratories",
          data:  this.labold_Data,
        },
        {
          name: "New Laboratories",
          data: this.labnew_Data,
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
          columnWidth: "30%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        type: "category",
        categories: this.lineChartLabellab,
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
  private chartRadiology() {
    this.barChartOptionsRadio = {
      series: [
        {
          name: "Old Radiologist",
          data:  this.radio_old_Data,
        },
        {
          name: "New Radiologist",
          data: this.radionew_Data,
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
          columnWidth: "30%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        type: "category",
        categories: this.lineChartLabelradio,
      },
      legend: {
        show: false,
      },
      fill: {
        opacity: 0.8,
        colors: ["#15D0DC", "#374649", "#FD625E", "#F2C80F"],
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
}
