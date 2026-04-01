import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatorPermissionComponent } from './operator-permission.component';

describe('OperatorPermissionComponent', () => {
  let component: OperatorPermissionComponent;
  let fixture: ComponentFixture<OperatorPermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OperatorPermissionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OperatorPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
