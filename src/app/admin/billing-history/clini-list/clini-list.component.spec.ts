import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CliniListComponent } from './clini-list.component';

describe('CliniListComponent', () => {
  let component: CliniListComponent;
  let fixture: ComponentFixture<CliniListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CliniListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CliniListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
