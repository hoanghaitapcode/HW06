# Pool A test plan: Update own profile

Endpoint: PUT /api/users/me  
Requirements: FR-04, SEC-02, SEC-05, SEC-06  
Generated cases: profile-001 through profile-036

## Coverage

Valid and invalid names; required and absent values; phone format partitions (prefix, 10/11 digits, short/long, letters, punctuation, null, wrong JSON type); address values; extra fields; SQL/HTML payloads; missing, malformed, expired and valid user tokens; attempts to change email or role; response shape; persisted role and email read-back.

## Run result

The full Newman run had 36 cases for this endpoint. The user role escalation case (profile-019) returned 200 and the follow-up GET showed the stored role had changed to admin. This directly contradicts SEC-06. Invalid phone values also returned success; behavior for omitted update fields is not counted as a separate defect.

## Result interpretation

The role-escalation outcome is a confirmed requirement violation. Invalid phone values were accepted. Cases involving omitted fields describe update behavior; no separate defect is counted for those cases.
