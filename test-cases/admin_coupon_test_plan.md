# Pool C test plan: Admin coupon creation

Endpoint: POST /api/admin/coupons  
Requirements: FR-12, FR-17, SEC-02, SEC-03, SEC-05  
Generated cases: admin_coupon-001 through admin_coupon-035

## Coverage

Valid percent/fixed coupons; uniqueness; missing/empty fields; allowed type values; positive discount and percent boundary; minimum order amount; expiry value; per-user use cap; unauthenticated, malformed, expired, admin and non-admin tokens; SQL/HTML payloads; extra identity/role fields; response schema.

## Run result

The full Newman run had 35 cases for this endpoint. A valid non-admin token received 200 and created a coupon (admin_coupon-024), contrary to FR-12 and SEC-03. Required-field and domain-value checks were not enforced; duplicate code returned 500 instead of a controlled validation response.

## Human audit

The specification does not state a code-length maximum or exact HTTP code for each validation failure. Review those oracles before filing. The student must finish the case audit and personally edit/adopt five student-origin candidates.
