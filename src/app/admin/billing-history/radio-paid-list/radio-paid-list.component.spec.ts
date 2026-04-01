import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioPaidListComponent } from './radio-paid-list.component';

describe('RadioPaidListComponent', () => {
  let component: RadioPaidListComponent;
  let fixture: ComponentFixture<RadioPaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RadioPaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RadioPaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
