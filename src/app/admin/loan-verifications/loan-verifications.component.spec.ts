import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanVerificationsComponent } from './loan-verifications.component';

describe('LoanVerificationsComponent', () => {
  let component: LoanVerificationsComponent;
  let fixture: ComponentFixture<LoanVerificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanVerificationsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanVerificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
