import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayoutRowComponent } from './payout-row.component';

describe('PayoutRowComponent', () => {
  let component: PayoutRowComponent;
  let fixture: ComponentFixture<PayoutRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PayoutRowComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayoutRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
