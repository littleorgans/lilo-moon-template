interface ProviderRequestContext {
  readonly clientId: string;
  readonly ipAddress?: string;
  readonly userAgent?: string;
}

interface ProviderUser {
  readonly id: string;
  readonly email: string;
  readonly emailVerified: boolean;
  readonly profilePictureUrl: string | null;
  readonly name: string | null;
  readonly firstName: string | null;
  readonly lastName: string | null;
}

interface ProviderAuthentication {
  readonly user: ProviderUser;
  readonly organizationId?: string;
  readonly accessToken: string;
  readonly refreshToken: string;
}

// The SDK deserializes API timestamps as Date objects (12.0.0 and later).
interface ProviderMagicAuthCode {
  readonly id: string;
  readonly userId: string;
  readonly email: string;
  readonly expiresAt: Date;
  readonly code: string;
}

interface ProviderMfaChallenge {
  readonly id: string;
  readonly authenticationFactorId: string;
  readonly expiresAt?: Date;
}

interface ProviderMfaVerification {
  readonly challenge: ProviderMfaChallenge;
  readonly valid: boolean;
}

/**
 * The exact slice of the WorkOS SDK used by this package.
 *
 * Keeping the dependency structural lets tests use a recording client without a network. It also
 * makes an SDK upgrade fail typecheck when one of these provider calls changes.
 */
export interface WorkOSClient {
  readonly userManagement: {
    getLogoutUrl(options: { readonly sessionId: string; readonly returnTo: string }): string;
    // Synchronous on purpose: the SDK builds this URL locally and makes no request. Mirroring that
    // keeps the seam honest about which calls can fail over the network.
    getAuthorizationUrl(options: {
      readonly clientId: string;
      readonly redirectUri: string;
      readonly state: string;
      readonly provider?: string;
      readonly connectionId?: string;
      readonly organizationId?: string;
      readonly loginHint?: string;
      readonly screenHint?: "sign-in" | "sign-up";
    }): string;
    authenticateWithCode(
      options: ProviderRequestContext & { readonly code: string },
    ): Promise<ProviderAuthentication>;
    authenticateWithPassword(
      options: ProviderRequestContext & { readonly email: string; readonly password: string },
    ): Promise<ProviderAuthentication>;
    createMagicAuth(
      options: Omit<ProviderRequestContext, "clientId"> & { readonly email: string },
    ): Promise<ProviderMagicAuthCode>;
    authenticateWithMagicAuth(
      options: ProviderRequestContext & { readonly code: string; readonly email: string },
    ): Promise<ProviderAuthentication>;
    authenticateWithRefreshToken(
      options: ProviderRequestContext & {
        readonly refreshToken: string;
        readonly organizationId?: string;
      },
    ): Promise<ProviderAuthentication>;
    createOrganizationMembership(options: {
      readonly organizationId: string;
      readonly userId: string;
      readonly roleSlugs?: string[];
    }): Promise<{ readonly id: string }>;
  };
  readonly multiFactorAuth: {
    challengeFactor(options: {
      readonly authenticationFactorId: string;
    }): Promise<ProviderMfaChallenge>;
    verifyChallenge(options: {
      readonly authenticationChallengeId: string;
      readonly code: string;
    }): Promise<ProviderMfaVerification>;
  };
  readonly organizations: {
    // No `Idempotency-Key` request option. The SDK accepts one and puts it on the wire, and
    // `/organizations` ignores it: two POSTs carrying the same key were measured returning 201 and
    // two different organization ids. Accepting an argument the API discards is how the previous
    // shape of this interface promised a guarantee nothing delivered. `externalId` is the real
    // constraint and it is enforced by the API.
    createOrganization(options: {
      readonly name: string;
      readonly externalId?: string | null;
      readonly metadata?: Record<string, string>;
    }): Promise<{ readonly id: string }>;
    getOrganizationByExternalId(externalId: string): Promise<{ readonly id: string }>;
  };
}
