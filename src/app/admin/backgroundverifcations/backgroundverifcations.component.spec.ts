import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackgroundverifcationsComponent } from './backgroundverifcations.component';

describe('BackgroundverifcationsComponent', () => {
  let component: BackgroundverifcationsComponent;
  let fixture: ComponentFixture<BackgroundverifcationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackgroundverifcationsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BackgroundverifcationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
