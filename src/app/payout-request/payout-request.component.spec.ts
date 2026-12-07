import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { PayoutRequestComponent } from './payout-request.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('PayoutRequestComponent', () => {
  let component: PayoutRequestComponent;
  let fixture: ComponentFixture<PayoutRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PayoutRequestComponent],
      imports: [ReactiveFormsModule, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PayoutRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
