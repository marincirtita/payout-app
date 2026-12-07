import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  startWith,
  takeUntil,
} from 'rxjs';
import { amountWithinBalance } from './validators/amount-within-balance.validator';
import { partnerExists } from './validators/partner-exists.validator';
import { PartnerService } from '../partner.service';

@Component({
  selector: 'app-payout-request',
  templateUrl: './payout-request.component.html',
  styleUrls: ['./payout-request.component.css'],
})
export class PayoutRequestComponent implements OnInit, OnDestroy {
  stepNames = ['partner', 'payout', 'confirm'];
  stepTitles = ['Partner', 'Payout', 'Review'];
  currentStep = 0;

  private destroy$ = new Subject<void>();

  form = this.fb.group({
    partner: this.fb.group({
      partnerId: [
        '',
        {
          validators: [Validators.required],
          asyncValidators: [partnerExists(this.partnerService)],
          updateOn: 'blur',
        },
      ],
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
        iban: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/),
          ],
        ],
        paypalEmail: ['', [Validators.required, Validators.email]],
      },
      { validators: amountWithinBalance },
    ),
    confirm: this.fb.group({
      acceptTerms: [false, Validators.requiredTrue],
    }),
  });

  fee$ = this.form.get('payout.amount')!.valueChanges.pipe(
    startWith(this.form.get('payout.amount')!.value),
    debounceTime(300),
    map((amount) => (amount ?? 0) * 0.015),
    filter((fee) => fee > 0),
  );

  constructor(
    private fb: FormBuilder,
    private partnerService: PartnerService,
  ) {}

  ngOnInit(): void {
    this.form
      .get('payout.method')!
      .valueChanges.pipe(
        startWith(this.form.get('payout.method')!.value),
        distinctUntilChanged(),
        takeUntil(this.destroy$),
      )
      .subscribe((method) => {
        if (method === 'bank') {
          this.form.get('payout.iban')!.enable();
          this.form.get('payout.paypalEmail')!.disable();
        } else {
          this.form.get('payout.iban')!.disable();
          this.form.get('payout.paypalEmail')!.enable();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  next(): void {
    if (!this.form.get(this.stepNames[this.currentStep])?.valid) {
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
