import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabPaidListComponent } from './lab-paid-list.component';

describe('LabPaidListComponent', () => {
  let component: LabPaidListComponent;
  let fixture: ComponentFixture<LabPaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabPaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabPaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
