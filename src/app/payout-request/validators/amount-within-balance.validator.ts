import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const amountWithinBalance: ValidatorFn = (
  group: AbstractControl,
): ValidationErrors | null =>
  group.get("amount")?.value > group.get("availableBalance")?.value
    ? {
        exceedsBalance: {
          balance: group.get("availableBalance")?.value,
          requested: group.get("amount")?.value,
        },
      }
    : null;
