import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

/** Attaches the right bearer token to Sense API and Microsoft Graph calls. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const isGraph = req.url.startsWith(environment.microsoft.graphBaseUrl);
  const isApi = req.url.startsWith(environment.apiBaseUrl);
  if (!isGraph && !isApi) return next(req);

  return from(isGraph ? auth.getGraphToken() : auth.getApiToken()).pipe(
    switchMap((token) =>
      next(
        token
          ? req.clone({ setHeaders: { Authorization: `Bearer ${token}`, 'X-Tenant-Id': environment.tenant.id } })
          : req.clone({ setHeaders: { 'X-Tenant-Id': environment.tenant.id } }),
      ),
    ),
  );
};
