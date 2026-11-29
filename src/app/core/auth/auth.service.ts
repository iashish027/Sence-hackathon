import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

/**
 * Authentication facade.
 *
 * TODO (backend integration): replace the body with @azure/msal-browser:
 *
 *   const msal = new PublicClientApplication({ auth: { clientId, authority, redirectUri } });
 *   await msal.initialize();
 *   const result = await msal.acquireTokenSilent({ scopes, account });
 *   return result.accessToken;
 *
 * Two kinds of token are used:
 *   - getApiToken()   -> token for the Sense backend (custom API scope, e.g. api://sense/.default)
 *   - getGraphToken() -> delegated Microsoft Graph token (Mail.Send, Chat.ReadWrite…)
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly config = environment.microsoft;

  async getApiToken(): Promise<string | null> {
    return null; // mock mode: no auth
  }

  async getGraphToken(_scopes: string[] = this.config.scopes): Promise<string | null> {
    return null;
  }

  async signOut(): Promise<void> {
    window.location.href = '/';
  }
}
