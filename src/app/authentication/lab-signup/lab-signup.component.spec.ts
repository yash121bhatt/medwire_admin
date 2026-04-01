import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabSignupComponent } from './lab-signup.component';

describe('LabSignupComponent', () => {
  let component: LabSignupComponent;
  let fixture: ComponentFixture<LabSignupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabSignupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabSignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
