import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioPaidUnpaidListComponent } from './radio-paid-unpaid-list.component';

describe('RadioPaidUnpaidListComponent', () => {
  let component: RadioPaidUnpaidListComponent;
  let fixture: ComponentFixture<RadioPaidUnpaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadioPaidUnpaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadioPaidUnpaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
