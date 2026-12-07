# HW06 API Testing Report

Student ID: 23120040  
SUT: course eShop API, isolated local copy  
Test tool: Postman collection and Newman (local smoke and full suite executed)  
Base URL: http://localhost:3000

## Objective and scope

This report tests one API from each course pool and avoids APIs the student previously listed as already tested. Selected endpoints are PUT /api/users/me (Pool A), POST /api/checkout (Pool B), and POST /api/admin/coupons (Pool C). Test expectations are derived from the course System Requirements Specification and API specification included under sut.

## Test design

The generated set contains 36 profile cases, 35 checkout cases, and 35 admin coupon cases. It includes input partitions and boundaries, authentication and role checks, security payloads, state-related checks, and response-schema assertions. The workbook is test-cases/HW06_Test_Cases.xlsx; machine-readable cases are in test-cases/test_cases.json and test-cases/test_cases.csv.

Each case has an AI preliminary audit label. These are working classifications, not a substitute for review. The generated dataset includes 15 student-origin candidate labels; the student confirmed that adopting five cases per API is not required for this submission.

## Execution and results

The full collection ran locally against a freshly initialized, isolated SQLite database on 2026-12-07. It sent 106 API case requests, plus setup and read-back requests. Newman recorded 374 assertions: 302 passed and 72 failed. At the case level, 40 cases passed and 66 had at least one failing assertion. Multiple assertion failures can belong to one test case, so 72 is not a bug count. The full run exited with code 1.

A separate smoke collection ran against a freshly reset database and passed 14 of 14 assertions across three representative API cases. Both JSON exports and both HTML reports are saved under results.

The failures include confirmed mismatches and test expectations that need student review. The strongest evidence-backed findings are profile role escalation, missing admin role enforcement on coupon creation, checkout trusting the client-supplied total, and the cart remaining populated after checkout. Coupon and profile validation failures are detailed in reports/BUG_REPORT.md. Cases with assumptions not spelled out by the requirements, including maximum field lengths, remain candidates for student reclassification.

## Postman features used

The collection uses collection variables, bearer-token authentication, a collection-level pre-request script, test scripts, student-ID console logging, environment overrides at Newman invocation, setup requests, Newman CLI, JSON output, and the HTML Extra reporter. The cases are generated from machine-readable JSON and also exported as CSV. A hosted Postman monitor/mock server was not used because the exercise targets a local-only SUT. GitHub Actions completed successfully on the public repository: https://github.com/hoanghaitapcode/HW06/actions/runs/47737480115. The push-triggered run used the default smoke suite.

## Security and limitations

The collection sends X-Student-Id on every request and logs the value in the Newman console. The SUT source contains an educational JWT secret and seeded accounts, so use only this local copy and keep local environment files private. API tests cannot establish UI escaping behavior; stored HTML payloads need a UI follow-up. Newman JSON/HTML artifacts are under results. The GitHub Actions success screenshot is included in the submission evidence folder. Student review of candidate findings and any resulting issue-page screenshots remain to be completed if issues are filed.
