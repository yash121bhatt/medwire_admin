import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsligntMoteringListComponent } from './inslignt-motering-list.component';

describe('InsligntMoteringListComponent', () => {
  let component: InsligntMoteringListComponent;
  let fixture: ComponentFixture<InsligntMoteringListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InsligntMoteringListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InsligntMoteringListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
