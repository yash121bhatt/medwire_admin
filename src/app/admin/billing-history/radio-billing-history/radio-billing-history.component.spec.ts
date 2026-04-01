import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioBillingHistoryComponent } from './radio-billing-history.component';

describe('RadioBillingHistoryComponent', () => {
  let component: RadioBillingHistoryComponent;
  let fixture: ComponentFixture<RadioBillingHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadioBillingHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadioBillingHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
