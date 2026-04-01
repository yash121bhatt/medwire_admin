import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CliniBillingHistoryComponent } from './clini-billing-history.component';

describe('CliniBillingHistoryComponent', () => {
  let component: CliniBillingHistoryComponent;
  let fixture: ComponentFixture<CliniBillingHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CliniBillingHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CliniBillingHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
