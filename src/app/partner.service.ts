import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { Partner } from './models/payout.models';

@Injectable({ providedIn: 'root' })
export class PartnerService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getPartner(id: string): Observable<Partner> {
    return this.http.get<Partner>(`${this.apiUrl}/partners/${id}`);
  }

  exists(id: string): Observable<boolean> {
    return this.getPartner(id).pipe(
      map(() => true),
      catchError((err: HttpErrorResponse) =>
        err.status === 404 ? of(false) : throwError(() => err),
      ),
    );
  }
}
