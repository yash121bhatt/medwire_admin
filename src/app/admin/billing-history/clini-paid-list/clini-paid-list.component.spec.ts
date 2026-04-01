import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CliniPaidListComponent } from './clini-paid-list.component';

describe('CliniPaidListComponent', () => {
  let component: CliniPaidListComponent;
  let fixture: ComponentFixture<CliniPaidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CliniPaidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CliniPaidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
