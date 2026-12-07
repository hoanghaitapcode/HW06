---
name: api-test-case-generator
description: Generate traceable API test cases from an API contract and system requirements, especially when the work needs domain partitions, security checks, state validation, and an auditable human review.
---

# API Test Case Generator

Use this skill when an API endpoint needs a structured test suite.

## Inputs

Collect the endpoint method and path, specification, authentication and role rules, parameter schemas, relevant state, response schemas, security requirements, and the required test format. If any source is missing, label the affected assumptions.

## Procedure

1. Extract each request field, path parameter, query parameter, header, authentication rule, and state dependency. Link every planned case to a requirement or mark it exploratory.
2. Partition every input into valid, boundary, missing, null, wrong-type, malformed, and adversarial values where applicable. Do not invent response behavior that the contract does not define.
3. Add authentication and authorization cases, including absent, malformed, expired, and insufficient-role credentials. Include object ownership checks when identifiers or resources cross user boundaries.
4. Add state transition and replay cases for stateful operations. Identify the fixture, starting state, expected state after the request, and cleanup/reset needs.
5. Add response contract checks for status, content type, required keys, value types, and side effects. Give each case one primary, deterministic oracle.
6. Produce at least 35 proposed cases for an assignment endpoint. Mark any case that depends on unspecified behavior as INCOMPLETE and explain what must be clarified.
7. Audit each generated case as VALID, INVALID, or INCOMPLETE. For INVALID cases, state the defect and rewrite the corrected case. For INCOMPLETE cases, state the missing oracle or fixture.
8. Reserve at least five cases per endpoint for student review. Present these as prompts until the student changes or adopts them; never claim they are student-authored without their confirmation.
9. Export machine-readable cases and a readable audit table. Validate counts, unique IDs, requirement traceability, and consistency between expected results and the collection.
10. Run the collection only against the authorized SUT. Record command, timestamp, environment, result files, failures, and any actual bug evidence separately from test-design expectations.

## Completion criteria

The suite has unique IDs, at least 35 cases per assigned endpoint, requirement traceability, explicit human-review status, deterministic assertions, safe test data, and a reproducible execution command. Report unresolved assumptions and do not present unexecuted or simulated results as test evidence.
