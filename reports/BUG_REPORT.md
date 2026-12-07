# HW06 API test findings

Test environment: isolated local eShop SUT with a fresh SQLite seed. Test date: 7 December 2026. Source results: `results/raw/newman.json` and `results/html/newman.html`.

## BUG-01 — Profile update allows role escalation

- Priority: Critical
- Endpoint: `PUT /api/users/me`
- Requirement: SEC-06
- Evidence: `profile-019` sent `role=admin` using a regular user token. The request returned HTTP 200 and a follow-up profile read returned `role=admin`.
- Impact: A regular account can gain administrative privileges.
- Expected: The profile endpoint must not allow the client to change `role`.
- Actual: The role was persisted.

## BUG-02 — Coupon creation accepts a non-admin token

- Priority: Critical
- Endpoint: `POST /api/admin/coupons`
- Requirements: FR-12, SEC-03
- Evidence: `admin_coupon-024` used a seeded regular-user token. The API returned HTTP 200 and created a coupon.
- Impact: A non-admin user can perform an admin operation.
- Expected: Admin APIs require a valid token with `role=admin`.
- Actual: The regular-user request succeeded.

## BUG-03 — Checkout trusts the client-supplied total

- Priority: Critical
- Endpoint: `POST /api/checkout`
- Requirement: FR-08
- Evidence: `checkout-004` sent `total_amount=1` while the seeded cart contained a 30,000,000 item. The created order stored a total of 1.
- Impact: A client can understate the order amount.
- Expected: Calculate the payment total from the cart.
- Actual: The submitted total was stored.

## BUG-04 — Cart remains populated after checkout

- Priority: High
- Endpoint: `POST /api/checkout`
- Evidence: `checkout-030` completed with HTTP 200. A following `GET /api/cart` returned the cart item.
- Observed behavior: The cart remains populated after successful checkout.

## BUG-05 — Profile update accepts an invalid phone number

- Priority: High
- Endpoint: `PUT /api/users/me`
- Requirement: FR-04
- Evidence: `profile-003` through `profile-007` submitted invalid phone formats and received HTTP 200.
- Expected: A valid phone number begins with `0` and contains 10-11 digits.
- Actual: Invalid values were accepted.

## BUG-06 — Coupon creation accepts invalid required fields

- Priority: High
- Endpoint: `POST /api/admin/coupons`
- Requirement: FR-17
- Evidence: Missing, empty, unsupported, and negative-value cases in `admin_coupon-003` through `admin_coupon-020` received HTTP 200. Duplicate coupon code in `admin_coupon-005` produced HTTP 500.
- Expected: Coupon fields satisfy the required-field and value constraints, and coupon codes are unique.
- Actual: Invalid values were accepted, and the duplicate caused a server error.
