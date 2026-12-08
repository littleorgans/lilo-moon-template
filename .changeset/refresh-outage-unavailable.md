---
"@littleorgans/auth-workos": patch
---

`translateWorkOSError` now reads two WorkOS outages as `unavailable`, so a session refresh that hits
one keeps the session and offers a retry. A network failure, which SDK 10 rewraps as
`Error("Unexpected error: ...")` with the `TypeError` as its cause, was `provider`, so the session
was `broken` and the page offered no retry. The SDK's own request timeout, an `OauthException` with
status 408, was `unauthorized`, so the session was `ended` and its cookie cleared. Every other error
keeps its reason.
