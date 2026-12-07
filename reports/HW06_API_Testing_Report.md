# HW06 – API Testing Report

Student ID: 23120040  
System under test: isolated local copy of the course eShop API  
Test tool: Postman and Newman  
Test date: 7 December 2026  
Repository: https://github.com/hoanghaitapcode/HW06

## 1. Environment and system under test

The tests ran against the local eShop SUT with a freshly initialized SQLite database. The API requirements and specification are included in `sut/`. Requests in the Postman collections include the `X-Student-Id: 23120040` header.

## 2. Test objectives and scope

The objective was to test one API endpoint from each course pool using functional, validation, authorization, boundary, and state-change cases. The selected endpoints were not among the endpoints previously listed as tested.

| Pool | Endpoint | Method | Cases |
|---|---|---|---:|
| A | Profile update | `PUT /api/users/me` | 36 |
| B | Checkout | `POST /api/checkout` | 35 |
| C | Admin coupon creation | `POST /api/admin/coupons` | 35 |
| **Total** | **3 endpoint groups** |  | **106** |

The case set covers valid and invalid inputs, boundaries, authentication and role checks, security payloads, response structure, and state changes. The three plans are in `test-plans/`; structured case data and the workbook are in `test-cases/`.

## 3. Test design and execution

The full Newman collection ran all 106 cases plus setup and read-back requests. It recorded 374 assertions: 302 passed and 72 failed. At the case level, 40 passed and 66 had at least one failed assertion. The full run exited with code 1.

A separate smoke collection ran three representative cases and passed all 14 assertions. Raw JSON and console outputs and HTML reports are in `results/`.

| Run | Cases | Assertions passed | Assertions failed | Result |
|---|---:|---:|---:|---|
| Full suite | 106 | 302 | 72 | 40 cases passed; 66 had assertion failures |
| Smoke suite | 3 representative cases | 14 | 0 | Passed |

An assertion failure is a test expectation mismatch; the total is not a count of distinct defects. Findings below are based on the observed requests and responses and are reported separately.

## 4. Test findings

Six findings are recorded in `reports/BUG_REPORT.md`:

- A regular user can change their persisted role through profile update (SEC-06).
- A regular-user token can create an admin coupon (FR-12, SEC-03).
- Checkout stores the client-supplied total instead of calculating it from the cart (FR-08).
- The cart remains populated after a successful checkout; this is documented as observed behavior.
- Profile update accepts invalid phone numbers (FR-04).
- Coupon creation accepts invalid required fields; a duplicate code produces HTTP 500 (FR-17).

## 5. Continuous integration

GitHub Actions completed successfully on `main`. The workflow ran the default smoke suite and uploaded the `newman-reports` artifact.

Run: https://github.com/hoanghaitapcode/HW06/actions/runs/47737480115  
Evidence: `evidence/GITHUB_ACTIONS_SUCCESS.png`

The run page displayed a Node.js 20 deprecation warning. The `api-tests` job succeeded.

## 6. AI-assisted test design

AI assisted with translating the API requirements into test plans and structured cases, preparing the Postman/Newman collections, and drafting the results analysis. The human-reviewed plans, cases, execution outputs, and report are included in the submission.

## 7. AI audit and critique

The completed AI Audit Report is included as `reports/AI_Audit_Report.pdf`. The 17 `INCOMPLETE` verdicts are retained as the artifact-level statuses in that report; they do not indicate that the audit document itself is unfinished. The report evaluates the generated artifacts and their supporting evidence.

## 8. Interpretation and limitations

The full-suite failures are preserved in the raw Newman result and HTML report. They should be interpreted against the requirements and individual request/response evidence; assertion counts alone do not establish defect counts. The findings distinguish requirement-linked behavior from the observed cart state after checkout. The test results describe this local seeded SUT and do not establish behavior in a production deployment.

## 9. Conclusion

The submission covers three API groups with 106 cases, records the full-suite and smoke-suite outcomes, documents six observed findings, and includes a successful CI smoke run. The package includes the plans, cases, workbook, collections, raw and HTML results, reports, audit, diagram, Agent Skill, and SUT specification.
