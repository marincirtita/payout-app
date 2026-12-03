import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { amountWithinBalance } from './validators/amount-within-balance.validator';

@Component({
  selector: 'app-payout-request',
  templateUrl: './payout-request.component.html',
  styleUrls: ['./payout-request.component.css'],
})
export class PayoutRequestComponent {
  stepNames = ['partner', 'payout', 'confirm'];
  stepTitles = ['Partner', 'Payout', 'Review'];
  currentStep = 0;

  form = this.fb.group({
    partner: this.fb.group({
      partnerId: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    }),
    payout: this.fb.group(
      {
        availableBalance: [{ value: 500, disabled: true }],
        amount: [
          null as number | null,
          [Validators.required, Validators.min(1)],
        ],
        currency: ['EUR', Validators.required],
        method: ['bank', Validators.required],
        iban: [''],
        paypalEmail: [''],
      },
      { validators: amountWithinBalance },
    ),
    confirm: this.fb.group({
      acceptTerms: [false, Validators.requiredTrue],
    }),
  });

  constructor(private fb: FormBuilder) {}

  next(): void {
    if (this.form.get(this.stepNames[this.currentStep])?.invalid) {
      this.form.get(this.stepNames[this.currentStep])?.markAllAsTouched();
      return;
    }
    this.currentStep++;
  }

  back(): void {
    this.currentStep--;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Submitting', this.form.value);
  }
}
