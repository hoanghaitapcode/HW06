# Candidate bug reports from Newman run

Test environment: local isolated copy of the course eShop SUT; fresh SQLite seed; run date 2026-12-07. The raw Newman result is results/raw/newman.json and the readable report is results/html/newman.html. These are issue drafts; the student should confirm each against the instructor's exact pool/spec language and file the final issues in the public GitHub repository.

## BUG-01 — Authenticated user can escalate their role in profile update

- Priority: Critical
- Endpoint: PUT /api/users/me
- Requirement: FR-04, SEC-06
- Evidence: profile-019 returned HTTP 200 when the test user sent role=admin. A follow-up GET /api/users/me read back role=admin. Newman records both assertion failures.
- Impact: A regular account can change its persisted role and gain administrative privileges.
- Expected: Ignore or reject client-supplied role; persisted role stays user.
- Actual: The route adds role to its UPDATE statement whenever req.body.role is present.
- Source locator: sut/backend/server.js, route beginning near line 118.

## BUG-02 — Coupon creation checks for a token but not an admin role

- Priority: Critical
- Endpoint: POST /api/admin/coupons
- Requirement: FR-12, SEC-03
- Evidence: admin_coupon-024 used the seeded non-admin user's valid JWT and received HTTP 200; the route created a coupon.
- Impact: Any authenticated user can create coupons through the admin API.
- Expected: Reject a valid non-admin token with HTTP 403 and make no change.
- Actual: Middleware validates the token but the route does not authorize req.user.role.
- Source locator: sut/backend/server.js, route beginning near line 457.

## BUG-03 — Checkout stores the client-supplied order total

- Priority: Critical
- Endpoint: POST /api/checkout
- Requirement: FR-08
- Evidence: checkout-004 sent total_amount=1 while the seeded cart contained a 30,000,000 item. The follow-up GET /api/orders/my-orders found the created order stored with total_amount=1 instead of 30,000,000. Other boundary values were also persisted as submitted.
- Impact: A client can understate or manipulate the order amount.
- Expected: Compute the total on the server from trusted product prices and cart quantities.
- Actual: The route inserts total_amount directly from req.body.
- Source locator: sut/backend/server.js, route beginning near line 297.

## BUG-04 — Successful checkout does not clear the cart

- Priority: High
- Endpoint: POST /api/checkout
- Requirement: FR-08
- Evidence: checkout-030 completed with HTTP 200; follow-up GET /api/cart returned the previously added cart item rather than an empty array.
- Impact: The same items remain available after the order was placed and can be checked out again.
- Expected: Clear the authenticated user's cart after successful checkout.
- Actual: Checkout inserts an order but does not clear userCarts.
- Source locator: sut/backend/server.js, route beginning near line 297.

## BUG-05 — Profile update accepts invalid phone and missing profile values

- Priority: High
- Endpoint: PUT /api/users/me
- Requirement: FR-04
- Evidence: profile-003 through profile-007 sent invalid phone formats; the API returned HTTP 200. Invalid or missing profile values were also accepted, with cases recorded in the Newman report.
- Impact: Invalid profile data is persisted; missing fields may overwrite existing values.
- Expected: Validate phone format (starts with 0, 10–11 digits) and preserve valid existing data when an update is rejected.
- Actual: The route writes supplied fields without validation and can write absent values as null.
- Source locator: sut/backend/server.js, route beginning near line 118.

## BUG-06 — Coupon creation accepts invalid required fields and leaks a 500 for duplicates

- Priority: High
- Endpoint: POST /api/admin/coupons
- Requirement: FR-17
- Evidence: missing/empty/unsupported/negative-value cases in admin_coupon-003 through admin_coupon-020 returned HTTP 200. Duplicate code in admin_coupon-005 returned HTTP 500 instead of a client validation response.
- Impact: Invalid coupons can be stored, and duplicate-code conflicts surface as server errors.
- Expected: Validate required fields and domain constraints before insert; return a controlled 4xx for duplicates.
- Actual: The route inserts fields without validation; database errors are returned as 500.
- Source locator: sut/backend/server.js, route beginning near line 457.

## Needs student review before filing

Some 400 status expectations are inferred from domain rules where the requirements do not name a precise HTTP status. Maximum address/code lengths and repeated-checkout behavior are not specified. Review those cases before treating their failures as bugs. A GitHub Issues screenshot is still required after the student files the confirmed issue drafts.
