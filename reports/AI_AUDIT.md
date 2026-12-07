# AI Audit Report — HW06 API Testing

## AI use record

| Date | Tool | Prompt/task summary | Output record | Student verification |
| --- | --- | --- | --- | --- |
| 2026-12-07 | Codex | “I want you to do this homework end to end. Summarize anything you cannot do for me at the end so I can finish and submit it.” | Workspace plan, endpoint selection, isolated SUT copy, test-case dataset, Postman collection, report drafts, and reusable Agent Skill in this project. | Student must verify API pool uniqueness, audit classifications, test oracles, and all run evidence. |
| 2026-12-07 | Codex | “Choose three APIs, one from each pool, excluding products-search, cart, admin-order-status, apply coupon, import product, register, cancel order, and delete user.” | Chosen endpoints: PUT /api/users/me; POST /api/checkout; POST /api/admin/coupons. | Confirm against the instructor's group assignment list. |
| 2026-12-07 | Codex | “Generate at least 35 traceable cases per selected API with functional, boundary, security, auth, and schema checks; include expected status and mark five student-review candidates per API.” | Full case data: test-cases/test_cases.json and test-cases/test_cases.csv; the entire generated output is stored there. | Preliminary audit labels are not final student sign-off. Student must inspect and amend them. |

The exact user request for this work was: “Tôi muốn bạn làm end-to--end bai tập nyaf. Những phần nào bạn không làm được thì tổng kết lại vào cuối tôi làm và nộp bài. Có được không?” The table summarizes the tasks carried out from that request and the earlier endpoint exclusions.

## AI critique (200–300 words)

AI accelerated the initial test design by turning the system requirements into a structured set of API cases, covering ordinary inputs, boundaries, missing fields, authentication, role checks, security payloads, and response shape. This helped expose requirements that a happy-path-only test would miss, especially role escalation in profile updates, client-controlled checkout totals, and role enforcement for admin coupon creation. The generated collection also gives the team a repeatable execution format and keeps the student identifier header consistent.

The output still needs human judgment. The SUT documentation and implementation do not always agree, so each expected result must be tied to the intended requirement rather than copied from current behavior. Several candidate tests depend on side effects across requests, and the current dataset does not prove every database-state invariant by status code alone. Some security checks, such as safe rendering of stored HTML, need a browser/UI test and cannot be concluded from an API response. The five “student-origin candidate” cases per API are drafts; they must be personally reviewed, changed or adopted, and then labeled honestly.

AI can also overstate coverage. A generated count does not show that every parameter partition is correctly exercised or that the test fixture is isolated. The student should inspect the workbook, verify request bodies and assertions, rerun Newman from a clean database, review failures against the specification, and attach authentic logs and screenshots. Only confirmed mismatches should become bug reports. The final report must replace pending placeholders with measured results and include the student's own diagram, CI run evidence, and video link. AI-generated material is a starting point; the student remains responsible for the test rationale, evidence, and conclusions.

Word count: 235.

## Student follow-up

Append earlier AI records if needed, approve the case audits, write/adopt five cases per API, draw the diagram, capture required screenshots, and record the demo video.
