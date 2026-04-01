import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabBillingHistoryComponent } from './lab-billing-history.component';

describe('LabBillingHistoryComponent', () => {
  let component: LabBillingHistoryComponent;
  let fixture: ComponentFixture<LabBillingHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabBillingHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabBillingHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
