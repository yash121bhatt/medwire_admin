import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionDetailListComponent } from './prescription-detail-list.component';

describe('PrescriptionDetailListComponent', () => {
  let component: PrescriptionDetailListComponent;
  let fixture: ComponentFixture<PrescriptionDetailListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrescriptionDetailListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrescriptionDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
