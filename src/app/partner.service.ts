import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PartnerService {
  private knownIds = ['AWN-1042', 'AWN-2077', 'AWN-3001'];

  exists(id: string): Observable<boolean> {
    return of(this.knownIds.includes(id)).pipe(delay(800));
  }
}
