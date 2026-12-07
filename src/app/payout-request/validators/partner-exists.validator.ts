import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors,
} from '@angular/forms';
import { Observable, catchError, map, of } from 'rxjs';
import { PartnerService } from '../../partner.service';

export function partnerExists(
  partnerService: PartnerService,
): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> =>
    partnerService.exists(control.value).pipe(
      map((exists) => (exists ? null : { partnerNotFound: true })),
      catchError(() => of(null)),
    );
}
