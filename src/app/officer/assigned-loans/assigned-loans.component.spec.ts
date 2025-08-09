import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignedLoansComponent } from './assigned-loans.component';

describe('AssignedLoansComponent', () => {
  let component: AssignedLoansComponent;
  let fixture: ComponentFixture<AssignedLoansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignedLoansComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignedLoansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
