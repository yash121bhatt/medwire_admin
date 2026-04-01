import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabPaidUnpaidListComponent } from './lab-paid-unpaid-list.component';

describe('LabPaidUnpaidListComponent', () => {
  let component: LabPaidUnpaidListComponent;
  let fixture: ComponentFixture<LabPaidUnpaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabPaidUnpaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabPaidUnpaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
