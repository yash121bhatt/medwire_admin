import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabReportDetailComponent } from './lab-report-detail.component';

describe('LabReportDetailComponent', () => {
  let component: LabReportDetailComponent;
  let fixture: ComponentFixture<LabReportDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabReportDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabReportDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
