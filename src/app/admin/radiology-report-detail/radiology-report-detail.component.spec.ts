import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadiologyReportDetailComponent } from './radiology-report-detail.component';

describe('RadiologyReportDetailComponent', () => {
  let component: RadiologyReportDetailComponent;
  let fixture: ComponentFixture<RadiologyReportDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadiologyReportDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadiologyReportDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
