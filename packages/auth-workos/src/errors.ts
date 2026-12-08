import {
  ApiKeyRequiredException,
  AuthenticationException,
  BadRequestException,
  ConflictException,
  GenericServerException,
  NoApiKeyProvidedException,
  NotFoundException,
  OauthException,
  RateLimitExceededException,
  UnauthorizedException,
  UnprocessableEntityException,
} from "@workos-inc/node";
import type { AuthenticationErrorCode } from "@workos-inc/node";

import type { WorkOSAuthFailure } from "./types.js";

export interface WorkOSAuthErrorOptions {
  readonly reason: WorkOSAuthFailure;
  readonly message: string;
  readonly cause: unknown;
  readonly pendingAuthenticationToken?: string;
  readonly requestId?: string;
}

/** An SDK failure translated into a reason callers can handle without reading message text. */
export class WorkOSAuthError extends Error {
  readonly reason: WorkOSAuthFailure;
  readonly pendingAuthenticationToken: string | null;
  readonly requestId: string | null;

  constructor(options: WorkOSAuthErrorOptions) {
    super(options.message, { cause: options.cause });
    this.name = "WorkOSAuthError";
    this.reason = options.reason;
    this.pendingAuthenticationToken = options.pendingAuthenticationToken ?? null;
    this.requestId = options.requestId ?? null;
  }
}

function authenticationReason(code: AuthenticationErrorCode): WorkOSAuthFailure {
  switch (code) {
    case "email_verification_required":
      return "email-verification-required";
    case "organization_selection_required":
      return "organization-selection-required";
    case "mfa_enrollment":
      return "mfa-enrollment-required";
    case "mfa_challenge":
      return "mfa-challenge-required";
    case "mfa_verification":
      return "mfa-verification-required";
    case "radar_email_challenge":
    case "radar_sms_challenge":
      return "radar-challenge-required";
    case "sso_required":
      return "sso-required";
    default: {
      const exhaustive: never = code;
      return exhaustive;
    }
  }
}

function mapped(
  error: Error,
  reason: WorkOSAuthFailure,
  requestId?: string,
  pendingAuthenticationToken?: string,
): WorkOSAuthError {
  return new WorkOSAuthError({
    reason,
    message: error.message,
    cause: error,
    ...(requestId === undefined ? {} : { requestId }),
    ...(pendingAuthenticationToken === undefined ? {} : { pendingAuthenticationToken }),
  });
}

/** A request that got no answer: the network failed, or it was aborted or timed out. */
function isTransportFailure(error: unknown): error is Error {
  if (
    error instanceof TypeError &&
    /fetch failed|failed to fetch|network request failed/i.test(error.message)
  ) {
    return true;
  }
  return error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError");
}

export function translateWorkOSError(error: unknown): WorkOSAuthError {
  // The SDK rewraps a fetch that rejects as `Error("Unexpected error: ...")`, keeping the original
  // as its cause, so the transport failure is found one level down. Read by type, never by the
  // wrapper's text: a TypeError that is not a transport failure, such as an API key that makes an
  // invalid header, stays `provider`.
  if (isTransportFailure(error) || (error instanceof Error && isTransportFailure(error.cause))) {
    return mapped(error, "unavailable");
  }
  if (error instanceof OauthException && error.status === 408) {
    // The SDK's own request timeout (60 seconds by default) arrives as an OauthException with
    // status 408, because the body it invents carries an `error` field. It is the provider not
    // answering, not a refusal, so it must not end the session as `unauthorized` would.
    return mapped(error, "unavailable", error.requestID);
  }
  if (error instanceof AuthenticationException) {
    return mapped(
      error,
      authenticationReason(error.code),
      error.requestID,
      error.pendingAuthenticationToken,
    );
  }
  if (error instanceof RateLimitExceededException) {
    return mapped(error, "rate-limited", error.requestID);
  }
  if (error instanceof BadRequestException || error instanceof UnprocessableEntityException) {
    return mapped(error, "invalid-request", error.requestID);
  }
  if (error instanceof UnauthorizedException || error instanceof OauthException) {
    return mapped(error, "unauthorized", error.requestID);
  }
  if (error instanceof NotFoundException) {
    return mapped(error, "not-found", error.requestID);
  }
  if (error instanceof ConflictException) {
    return mapped(error, "conflict", error.requestID);
  }
  if (error instanceof ApiKeyRequiredException || error instanceof NoApiKeyProvidedException) {
    return mapped(error, "configuration");
  }
  if (error instanceof GenericServerException && error.code === "external_id_already_used") {
    // A taken `external_id` arrives as a GenericServerException with status 400 rather than the
    // ConflictException the name suggests, measured against the live API. Untranslated it becomes
    // `provider`, the reason meaning "we do not know", which would hide the one collision this
    // codebase provokes on purpose: `provisionOrganization` retried after a crash or a double
    // callback, where the collision is the answer rather than the failure.
    return mapped(error, "conflict", error.requestID);
  }
  if (error instanceof GenericServerException && (error.code ?? "").includes("one_time_code")) {
    // The magic auth endpoint reports a wrong, superseded, expired or reused code as a
    // GenericServerException whose code names the one-time code, measured against the live API:
    // `invalid_one_time_code` and `one_time_code_previously_used` were observed, and matching the
    // family covers the variants that were not. This is the one failure the person can fix.
    return mapped(error, "code-rejected", error.requestID);
  }
  if (error instanceof GenericServerException && error.status >= 500) {
    return mapped(error, "unavailable", error.requestID);
  }
  const providerError = error instanceof Error ? error : new Error(String(error));
  return mapped(providerError, "provider");
}
