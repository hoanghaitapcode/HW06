# Pool B test plan: Checkout

Endpoint: POST /api/checkout  
Requirements: FR-08, authenticated order ownership and state assertions  
Generated cases: checkout-001 through checkout-035

## Coverage

Valid checkout; client-supplied totals across numeric boundaries, decimal and string values; missing and malformed body fields; address type/length values; absent, malformed, expired and valid tokens; user/order ownership spoofing; injected status/IDs; HTML and SQL payloads; pending status, persisted total and owner read-back; cart-clearing side effect.

## Run result

The full Newman run had 35 cases for this endpoint. The persisted order amount matched the client-supplied value (checkout-004 sent 1 while the cart item price was 30,000,000). A successful checkout also left the seeded item in the cart (checkout-030). Both outcomes contradict the expected server calculation and cart-clearing behavior in FR-08.

## Human audit

Address maximum length, repeated checkout, and exact status codes for malformed bodies are not fully specified. Reclassify uncertain cases as INCOMPLETE until the contract or instructor clarifies them. The student must complete the audit and personally edit/adopt five student-origin candidates.
