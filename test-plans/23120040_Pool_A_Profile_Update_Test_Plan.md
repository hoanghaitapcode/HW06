# Pool A test plan: Update own profile

Endpoint: PUT /api/users/me  
Requirements: FR-04, SEC-02, SEC-05, SEC-06  
Generated cases: profile-001 through profile-036

## Coverage

Valid and invalid names; required and absent values; phone format partitions (prefix, 10/11 digits, short/long, letters, punctuation, null, wrong JSON type); address values; extra fields; SQL/HTML payloads; missing, malformed, expired and valid user tokens; attempts to change email or role; response shape; persisted role and email read-back.

## Run result

The full Newman run had 36 cases for this endpoint. The user role escalation case (profile-019) returned 200 and the follow-up GET showed the stored role had changed to admin. This directly contradicts FR-04 and SEC-06. Invalid phone/name cases also returned success; review partial-update semantics for absent fields before filing those as separate bugs.

## Human audit

AI preliminary labels are in the workbook and JSON. The student must confirm every expected status, complete the VALID/INVALID/INCOMPLETE audit, and personally edit/adopt five student-origin candidates.
