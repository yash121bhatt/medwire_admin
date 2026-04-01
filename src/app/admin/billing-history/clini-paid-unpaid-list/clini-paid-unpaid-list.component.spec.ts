import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CliniPaidUnpaidListComponent } from './clini-paid-unpaid-list.component';

describe('CliniPaidUnpaidListComponent', () => {
  let component: CliniPaidUnpaidListComponent;
  let fixture: ComponentFixture<CliniPaidUnpaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CliniPaidUnpaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CliniPaidUnpaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
