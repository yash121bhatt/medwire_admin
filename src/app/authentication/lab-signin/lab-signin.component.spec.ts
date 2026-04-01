import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabSigninComponent } from './lab-signin.component';

describe('LabSigninComponent', () => {
  let component: LabSigninComponent;
  let fixture: ComponentFixture<LabSigninComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabSigninComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabSigninComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
