from part1 import auth_diagram


def add(st):
    # ------------------------------------------------------------------ 5
    st.h1("Authentication and authorization",
          "Sense uses **Microsoft Entra ID** (formerly Azure AD) for all human sign-in, because every customer "
          "already has it for Outlook and Teams. The backend never sees passwords. Services authenticate to Azure "
          "resources with **managed identities**, and to Microsoft Graph with app-only or on-behalf-of tokens.")
    st.figure(auth_diagram(), "Figure 5.1 - User request with delegated Graph call (on-behalf-of flow)")
    st.h2("App registrations")
    st.p("Create these registrations in the **Sense publisher tenant**. All are multi-tenant "
         "(`signInAudience = AzureADMultipleOrgs`) so customer directories can consent to them.")
    st.table([
        ["Registration", "Type", "Configuration"],
        ["Sense Web", "SPA (public client)", "Redirect URIs: `https://app.sense.ai`, `http://localhost:4300`. "
                                             "Auth code + PKCE. No secret. Requests the API scope plus `User.Read`."],
        ["Sense API", "Web API (confidential)", "Application ID URI `api://sense-api`. Exposes delegated scope "
                                               "`access_as_user`. Defines app roles (table below). Has a certificate "
                                               "credential (Key Vault) for OBO and app-only Graph calls. Pre-authorizes "
                                               "the Sense Web client id."],
    ], [1.1, 1.3, 3.6])
    st.h3("Microsoft Graph permissions on Sense API")
    st.table([
        ["Permission", "Type", "Used for"],
        ["`Mail.ReadWrite`", "Application", "Read the shared submissions mailbox, fetch attachments, set categories "
                                            "(\"Sense: Processed\"), create reply drafts. Scope it to the mailbox!"],
        ["`Mail.Send`", "Application", "Send approved letters from the shared submissions mailbox (when the tenant "
                                       "prefers shared-mailbox sending)."],
        ["`Mail.Send`, `Mail.ReadWrite`", "Delegated", "Send approved emails from the underwriter's own mailbox via "
                                                       "OBO (preferred: brokers see the real underwriter)."],
        ["`User.Read`, `User.ReadBasic.All`", "Delegated", "Profile, photos, people picker for referrals."],
        ["`Chat.ReadWrite`", "Delegated", "Teams view inside Sense: list the user's chats, read messages and send "
                                         "replies as the user via OBO (`/me/chats`, `/chats/{id}/messages`)."],
        ["`ChannelMessage.Send` (optional)", "Delegated", "Only if the Teams view later shows channels as well as chats."],
    ], [2.0, 1.0, 3.0])
    st.note("Sense has **no Teams bot** and needs no Azure Bot resource or Teams app package. Teams access is "
            "delegated only: Sense can see exactly the chats the signed-in user can see, nothing more.", "info")
    st.note("Application permissions like `Mail.ReadWrite` grant access to **every** mailbox in the customer's "
            "organization by default. Onboarding must include restricting the app to the submissions mailbox with "
            "Exchange Online **RBAC for Applications** (or the older Application Access Policy). Make this a "
            "mandatory onboarding checklist item and verify it with a negative test (reading another mailbox "
            "must fail with 403).", "warn")
    st.h2("Roles and permissions")
    st.p("Define app roles on the Sense API registration. Customer admins assign them to users or groups in their "
         "own Entra directory; they arrive in the token's `roles` claim. Fine-grained limits (authority, lines of "
         "business) live in the Sense database because they are business data.")
    st.table([
        ["Permission", "Underwriter", "Senior UW", "UW Manager", "Tenant Admin", "Read-only"],
        ["View submissions (own LOBs)", "yes", "yes", "yes (all)", "yes", "yes"],
        ["Edit extracted fields, notes, status", "own", "yes", "yes", "-", "-"],
        ["Ask Sense / request drafts", "yes", "yes", "yes", "-", "yes (Q&A)"],
        ["Approve quote / decline within authority", "yes", "yes", "yes", "-", "-"],
        ["Approve referral decisions", "-", "yes", "yes", "-", "-"],
        ["Edit appetite guidelines, nudge rules, SLA", "-", "-", "yes", "yes", "-"],
        ["Connect integrations, manage users", "-", "-", "-", "yes", "-"],
    ], [2.6, 0.9, 0.9, 0.9, 0.9, 0.8])
    st.p("Authority check on approve: if the action's premium or the submission's TIV exceeds "
         "`users.authority_limit`, or the LOB is not in the user's `user_lobs`, approving returns 403 "
         "`authority_exceeded` and the UI should offer a referral instead.")
    st.h2("Token validation in the backend")
    st.code("""
# src/sense/auth/jwt.py
import jwt
from jwt import PyJWKClient
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

JWKS = PyJWKClient("https://login.microsoftonline.com/common/discovery/v2.0/keys", cache_keys=True)
AUDIENCES = ["api://sense-api", settings.api_client_id]      # v2 tokens use the client id as aud
bearer = HTTPBearer()

async def get_principal(cred: HTTPAuthorizationCredentials = Depends(bearer)) -> Principal:
    token = cred.credentials
    try:
        key = JWKS.get_signing_key_from_jwt(token).key
        claims = jwt.decode(token, key, algorithms=["RS256"], audience=AUDIENCES,
                            options={"require": ["exp", "iat", "tid", "oid", "iss"]})
    except jwt.PyJWTError as e:
        raise HTTPException(401, detail="invalid_token") from e
    # multi-tenant issuer check: issuer must match the token's own tenant
    if claims["iss"] != f"https://login.microsoftonline.com/{claims['tid']}/v2.0":
        raise HTTPException(401, detail="invalid_issuer")
    if "access_as_user" not in claims.get("scp", "").split():
        raise HTTPException(403, detail="missing_scope")
    tenant = await tenant_cache.by_directory(claims["tid"])           # tenant_directories
    if tenant is None:
        raise HTTPException(403, detail="tenant_not_onboarded")
    user = await users.upsert_from_claims(tenant.id, claims)          # JIT provisioning
    return Principal(tenant_id=tenant.id, tenant_slug=tenant.slug, user_id=user.id,
                     oid=claims["oid"], roles=set(claims.get("roles", [])), raw_token=token)

def require(*roles: str):
    async def dep(p: Principal = Depends(get_principal)):
        if not p.roles.intersection(roles):
            raise HTTPException(403, detail="forbidden")
        return p
    return dep
""", "JWT validation and role guard")
    st.h2("Calling Microsoft Graph")
    st.h3("App-only (client credentials) - background work")
    st.p("Workers (pipeline, nudges, subscription renewal) acquire a token **for the customer's directory**: "
         "authority `https://login.microsoftonline.com/{customerTid}`, scope `https://graph.microsoft.com/.default`, "
         "using the Sense API certificate. Cache tokens per directory until 5 minutes before expiry.")
    st.h3("On-behalf-of (OBO) - user actions")
    st.p("When an underwriter approves an email that should come from their own mailbox, the action executor "
         "needs a delegated Graph token. Because execution is asynchronous, exchange the user's token at approval "
         "time and store the resulting **refresh token** encrypted (MSAL token cache serialized per user in "
         "Key Vault-encrypted storage). The executor later redeems it silently.")
    st.code("""
import msal
cca = msal.ConfidentialClientApplication(
    client_id=settings.api_client_id,
    authority=f"https://login.microsoftonline.com/{principal.directory_id}",
    client_credential={"private_key": cert_pem, "thumbprint": cert_thumbprint},
    token_cache=user_token_cache(principal.user_id),       # encrypted, persisted per user
)
result = cca.acquire_token_on_behalf_of(user_assertion=principal.raw_token,
                                        scopes=["https://graph.microsoft.com/Mail.Send"])
if "access_token" not in result:
    raise ConsentRequired(result.get("error_description"))   # -> 409 consent_required to UI
""", "On-behalf-of token exchange (MSAL Python)")
    st.h2("Frontend changes for real auth")
    st.steps([
        "Install `@azure/msal-browser` and `@azure/msal-angular` (versions compatible with Angular 17).",
        "Fill `environment.microsoft.clientId` (Sense Web), `authority` (`https://login.microsoftonline.com/organizations`) "
        "and API scope `api://sense-api/access_as_user`.",
        "Replace the body of `AuthService.getApiToken()` with `acquireTokenSilent({scopes:[apiScope]})` and fall back "
        "to `acquireTokenRedirect` on `InteractionRequiredAuthError`.",
        "Add an `MsalGuard`-style route guard on `/app/**`; keep the landing page public.",
        "Stop calling Graph from the browser for mailbox listing (the backend proxies it). Keep `GraphClient` only "
        "for optional delegated features.",
        "Remove `X-Tenant-Id` from Graph requests in `auth.interceptor.ts` (Graph CORS preflight can reject "
        "unknown headers) and add it to the SSE calls in `http-apis.ts`, which use `fetch` and bypass the interceptor.",
    ])
    st.h2("Service-to-service authentication")
    st.b([
        "**Azure resources:** every container app has a user-assigned managed identity with only the roles it "
        "needs (Storage Blob Data Contributor on its containers, Service Bus Data Sender/Receiver, Key Vault "
        "Secrets User). No connection strings with keys.",
        "**PostgreSQL:** Entra authentication with the managed identity; the app role has no BYPASSRLS.",
        "**Graph webhooks -> sense-webhooks:** no bearer token; validate `clientState` (secret per subscription) "
        "and optionally use rich notifications with signed validation tokens.",
    ])

    # ------------------------------------------------------------------ 6
    st.h1("API gateway (Azure API Management)",
          "APIM is the single public entry point for `/api/*`. It gives consistent security, throttling and "
          "routing, and later lets Sense expose a partner API (for example brokers submitting via API) as a separate "
          "product. Put Azure Front Door with WAF in front of APIM, and run APIM in internal VNet mode so services "
          "are not reachable from the internet.")
    st.h2("Routing")
    st.table([
        ["Public path (APIM)", "Backend", "Notes"],
        ["`/api/v1/submissions*`, `/api/v1/mailbox*`, `/api/v1/pipeline/runs` (POST)", "sense-api", "JSON"],
        ["`/api/v1/pipeline/runs/{id}/events`", "sense-api", "SSE, buffering off, 10 min timeout"],
        ["`/api/v1/actions*`, `/api/v1/nudges*`, `/api/v1/dashboard*`", "sense-api", "`/nudges/stream` is SSE"],
        ["`/api/v1/me`, `/api/v1/integrations*`, `/api/v1/appetite*`, `/api/v1/teams/chats*`", "sense-api", "JSON"],
        ["`/api/v1/agent/*`", "sense-agent", "`POST .../messages` is SSE; `POST /agent/attachments` is multipart "
                                              "(25 MB, see below)"],
        ["`/api/graph/notifications`, `/api/graph/lifecycle`", "sense-webhooks", "Anonymous; clientState validated in code"],
        ["`/api/admin/*`", "sense-api", "Internal only; IP allow-list + Sense staff role"],
    ], [2.9, 1.1, 2.0])
    st.h2("Global policy")
    st.code("""
<policies>
  <inbound>
    <base />
    <cors allow-credentials="false">
      <allowed-origins><origin>https://app.sense.ai</origin><origin>http://localhost:4300</origin></allowed-origins>
      <allowed-methods><method>GET</method><method>POST</method><method>PUT</method>
                       <method>PATCH</method><method>DELETE</method></allowed-methods>
      <allowed-headers><header>Authorization</header><header>Content-Type</header>
                       <header>X-Tenant-Id</header><header>Idempotency-Key</header><header>Last-Event-ID</header>
      </allowed-headers>
    </cors>
    <validate-jwt header-name="Authorization" failed-validation-httpcode="401" require-scheme="Bearer">
      <openid-config url="https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration" />
      <audiences><audience>api://sense-api</audience><audience>{{sense-api-client-id}}</audience></audiences>
      <required-claims><claim name="scp" match="any" separator=" "><value>access_as_user</value></claim>
      </required-claims>
    </validate-jwt>
    <!-- per-tenant and per-user throttling (tid = Entra directory) -->
    <rate-limit-by-key calls="600" renewal-period="60"
        counter-key="@(context.Request.Headers.GetValueOrDefault(&quot;Authorization&quot;,&quot;&quot;)
                       .AsJwt()?.Claims.GetValueOrDefault(&quot;tid&quot;, &quot;anon&quot;))" />
    <rate-limit-by-key calls="120" renewal-period="60"
        counter-key="@(context.Request.Headers.GetValueOrDefault(&quot;Authorization&quot;,&quot;&quot;)
                       .AsJwt()?.Claims.GetValueOrDefault(&quot;oid&quot;, &quot;anon&quot;))" />
    <set-header name="X-Request-Id" exists-action="skip"><value>@(context.RequestId.ToString())</value></set-header>
    <validate-content unspecified-content-type-action="ignore" max-size="1048576"
        size-exceeded-action="prevent" errors-variable-name="bodyErrors" />
  </inbound>
  <backend><base /></backend>
  <outbound>
    <base />
    <set-header name="Strict-Transport-Security" exists-action="override">
      <value>max-age=31536000; includeSubDomains</value></set-header>
    <set-header name="X-Content-Type-Options" exists-action="override"><value>nosniff</value></set-header>
  </outbound>
  <on-error><base /></on-error>
</policies>
""", "APIM API-level policy (simplified)")
    st.p("The 1 MB body limit above is right for JSON but blocks chat uploads, and `validate-content` cannot "
         "express a limit as large as 25 MB. Give the single `POST /agent/attachments` operation its own inbound "
         "policy that keeps authentication and rate limits but skips body validation, and enforce the limit in "
         "sense-agent, which streams the upload to Blob Storage and aborts with 413 once 25 MB is exceeded:")
    st.code("""
<!-- operation policy for: POST /agent/attachments (multipart/form-data, field "file") -->
<inbound>
  <!-- no <base />: repeat the API-level validate-jwt and rate-limit policies here, without validate-content -->
  <validate-jwt header-name="Authorization" failed-validation-httpcode="401" ... />
  <rate-limit-by-key calls="30" renewal-period="60"
      counter-key="@(context.Request.Headers.GetValueOrDefault(&quot;Authorization&quot;,&quot;&quot;).AsJwt()?.Subject)" />
</inbound>
""", "Operation-level policy for chat attachment uploads")
    st.h2("Server-Sent Events through APIM")
    st.p("Streaming endpoints need special handling or the gateway will buffer the whole response and the UI will "
         "only see the answer at the end:")
    st.code("""
<!-- operation policy for: agent messages, pipeline run events, nudges stream -->
<backend>
  <forward-request timeout="600" buffer-response="false" />
</backend>
<outbound>
  <base />
  <set-header name="Cache-Control" exists-action="override"><value>no-cache</value></set-header>
  <set-header name="X-Accel-Buffering" exists-action="override"><value>no</value></set-header>
</outbound>
""", "Operation-level policy for SSE")
    st.b([
        "Do not apply response-body policies (`find-and-replace`, `log-to-eventhub` with body) on SSE operations; "
        "they force buffering.",
        "Send a heartbeat comment (`: ping`) every 15 seconds so idle connections are not dropped by Front Door "
        "(default idle timeout is about 4 minutes on several Azure load balancers).",
        "Use the APIM v2 tiers or Premium for VNet integration; the Consumption tier is not suitable for long SSE "
        "connections.",
    ])
    st.h2("Without Azure")
    st.p("If a customer requires AWS or GCP, the same design maps to: Amazon API Gateway (HTTP API) with a JWT "
         "authorizer against Entra, or Kong/NGINX Ingress on Kubernetes with an OIDC plugin. Whatever gateway you "
         "pick must support: JWT validation with multi-tenant issuers, per-claim rate limiting, unbuffered "
         "streaming responses and long timeouts.")
