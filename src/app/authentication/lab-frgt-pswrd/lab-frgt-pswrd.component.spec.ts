import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabFrgtPswrdComponent } from './lab-frgt-pswrd.component';

describe('LabFrgtPswrdComponent', () => {
  let component: LabFrgtPswrdComponent;
  let fixture: ComponentFixture<LabFrgtPswrdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabFrgtPswrdComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabFrgtPswrdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
