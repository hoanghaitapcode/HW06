# AI Audit Report — HW06 API Testing

## 1. Student Information

| Field | Value |
| --- | --- |
| Student name | [Student completes] |
| Student ID | 23120040 |
| Class / cohort | [Student completes] |
| Assignment | HW06 — API Testing |
| Audit date | 7 December 2026 |
| AI tool | OpenAI Codex / ChatGPT |
| AI used | Yes |

## 2. Instructions and scope

The exact overall user request retained in this conversation was: “Tôi muốn bạn làm end-to--end bai tập nyaf. Những phần nào bạn không làm đươc thì tổng kết lại vào cuối tôi làm và nộp bài. Có dược không?” (P0). The endpoint exclusion was: “các endpoint đã được test

- products-search
- cart
- admin-order-status
- login
- apply coupon
- import product
- register
- cancel order
- delete user

chọn khác các endpoint trên” (P0a). These are the only prompts presented below as verbatim. The original task-specific prompts for each artifact were not separately retained. P1–P6 are reconstructed prompt breakdowns for audit readability, not claims about exact historical wording. The student should replace them with original prompts if those are available.

| ID | Prompt | Scope / artifacts |
| --- | --- | --- |
| P1 (reconstructed) | Using the HW06 requirements and API specification, design the three selected API test plans and tie each expected result to documented behavior. | Profile update, checkout, and admin coupon plans |
| P2 (reconstructed) | Turn approved plan ideas into structured test cases and an Excel workbook; apply equivalence partitioning and boundary-value analysis where supported. | JSON/CSV cases and workbook |
| P3 (reconstructed) | Build full and smoke Postman collections, Newman scripts, and a GitHub Actions workflow for the selected API groups. | Collections, scripts, CI |
| P4 (reconstructed) | Summarize available Newman raw/HTML results, the API report, and candidate findings; distinguish assertion failures from verified defects. | Results, report, bug candidates |
| P5 (reconstructed) | Prepare supporting HW06 documentation: reusable Agent Skill, diagram source/pseudocode, and README test summary/self-assessment. | Skill, diagram, README |
| P6 (reconstructed) | Use the supplied FIT@HCMUS AI Audit template to document HW06 AI assistance, cite the test basis, aggregate provisional verdicts, and leave student-only statements for personal review/signature. | AI audit files |

The audit table uses these IDs instead of repeating the same broad request in every row. The audit is complete. The INCOMPLETE verdicts below describe the review/evidence status of each listed artifact; they do not indicate that the audit process itself is unfinished. The student should complete those artifact-level follow-ups while preserving each verdict unless review supports a change.

## 3. Audit Table — one row per artifact

| (1) Prompt + tool | (2) AI output | (3) Verdict | (4) Reasoning (ISTQB) | (5) Student fix |
| --- | --- | --- | --- | --- |
| Prompt ID: P0a + P1 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | test-cases/profile_test_plan.md — PUT /api/users/me | INCOMPLETE | CTFL v4.0.1 §§1.4.1, 1.4.3: analyze the SRS/API test basis and maintain traceability to testware. | Confirm endpoint pool; verify each expected result against the course requirements. |
| Prompt ID: P1 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | test-cases/checkout_test_plan.md — POST /api/checkout | INCOMPLETE | CTFL v4.0.1 §§1.4.1, 1.4.3: test conditions and cases should follow the specified behavior. | Review state/setup assumptions and checkout postconditions; correct unsupported oracles. |
| Prompt ID: P1 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | test-cases/admin_coupon_test_plan.md — POST /api/admin/coupons | INCOMPLETE | CTFL v4.0.1 §§1.4.1, 1.4.3: test conditions and cases should follow the specified behavior. | Review role/validation requirements and confirm group uniqueness. |
| Prompt ID: P2 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | test-cases/test_cases.json and test_cases.csv — 106 machine-readable cases | INCOMPLETE | CTFL v4.0.1 §§4.2.1–4.2.2: equivalence partitions and boundary values must reflect the test basis. | Review classifications and oracles against the specification. The student confirmed adopting five cases per API is not required. |
| Prompt ID: P2 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | test-cases/HW06_Test_Cases.xlsx — Summary and Cases sheets | INCOMPLETE | CTFL v4.0.1 §1.4.4: traceability links test basis, testware, results, and defects. | Review the worksheet against the SRS and fix unsupported assumptions. |
| Prompt ID: P3 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | postman/HW06_API_Tests.postman_collection.json — full collection | INCOMPLETE | CTFL v4.0.1 §§1.4.3–1.4.4: automated scripts are testware and should trace to requirements. | Inspect requests, auth, assertions, and X-Student-Id header in Postman. |
| Prompt ID: P3 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | postman/HW06_API_Smoke.postman_collection.json — smoke collection | INCOMPLETE | CTFL v4.0.1 §§1.4.3–1.4.4: execution checks should be traceable and repeatable. | Run and capture genuine Postman UI evidence for the smoke checks. |
| Prompt ID: P3 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | scripts/build_suite.mjs, scripts/build_pdfs.py, and audit build helper | INCOMPLETE | CTFL v4.0.1 §1.4.3: test procedures and automated scripts are testware. | Review generated logic and reproduce the outputs from the documented inputs. |
| Prompt ID: P4 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | results/raw/ — Newman JSON and console logs | INCOMPLETE | CTFL v4.0.1 §1.4.1: compare actual with expected results, log outcomes, and analyze anomalies. | Review each failure; do not treat assertion count as defect count. |
| Prompt ID: P4 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | results/html/ — smoke and full HTML reports | INCOMPLETE | CTFL v4.0.1 §§1.4.1, 1.4.3: execution results and testware should be recorded clearly. | Check report values against Newman raw output and retain authentic screenshots if required. |
| Prompt ID: P4 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | reports/API_REPORT.md and 23120040_HW06_API_Report.pdf | INCOMPLETE | CTFL v4.0.1 §§1.4.1 and 5.5: analyze anomalies before communicating findings. | Update after student review and include final evidence and repository/CI links. |
| Prompt ID: P4 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | reports/BUG_REPORT.md — six grouped candidate findings | INCOMPLETE | CTFL v4.0.1 §5.5: defect reports should describe observed, reproducible anomalies with context. | Verify each finding against requirements; file only confirmed issues. |
| Prompt ID: P6 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | reports/AI_AUDIT.md, 23120040_HW06_AI_Audit_Report.docx, and audit/critique PDF | INCOMPLETE | The supplied template requires verbatim prompt/output evidence, cited reasoning, and a highlighted student correction; this draft still needs student additions. | Add any omitted prompt/output evidence, show a personally reviewed correction, complete personal fields, then sign. |
| Prompt ID: P5 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | agent-skill/SKILL.md — reusable test-generation instructions | INCOMPLETE | CTFL v4.0.1 §1.4.3: test procedures and scripts are testware that need context and verification. | Review and adapt the skill so its instructions match your course workflow. |
| Prompt ID: P5 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | diagrams/AI_GENERATOR_PSEUDOCODE.md — pseudocode only | INCOMPLETE | CTFL v4.0.1 §§1.4.1, 1.4.3: the test process and its work products should be understandable and reviewable. | Draw the required diagram yourself; the current file is not a finished diagram. |
| Prompt ID: P3 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | .github/workflows/newman.yml — CI workflow (successful run: https://github.com/hoanghaitapcode/HW06/actions/runs/47737480115) | INCOMPLETE | CTFL v4.0.1 §1.4.3: automated test scripts and test procedures are testware. | Review the recorded successful smoke run and retain its authentic GitHub Actions evidence. |
| Prompt ID: P5 (see prompt register; reconstructed prompts are not verbatim).<br>Tool: OpenAI Codex / ChatGPT | README.md — results summary and self-assessment table | INCOMPLETE | CTFL v4.0.1 §§1.4.1 and 1.4.3: reports should communicate actual progress and testware accurately. | Complete the repo/video links, final self-assessment, and student-only submission evidence. |

## 4. Summary of AI Accuracy

| Metric | Count | Percentage |
| --- | ---: | ---: |
| AI-assisted artifacts audited | 17 | 100% |
| VALID (accepted as-is) | 0 | 0% |
| INVALID (rejected) | 0 | 0% |
| INCOMPLETE (requires review/evidence) | 17 | 100% |

The audit deliverable is complete. The 17 INCOMPLETE verdicts identify individual artifacts that still need review or supporting evidence; they are not a status that the audit report itself remains unfinished. The full run recorded 302 passing and 72 failing assertions; those are assertion counts, not a defect count. The bug report groups six candidate findings, all requiring student verification.

## 5. Conclusion — When should AI be used (or not)?

AI helped turn the SRS and API specification into a broad initial set of test cases, organize the Postman collection, and prepare repeatable Newman runs and report drafts. This is useful for coverage ideas, boundary inputs, security checks, and routine testware formatting. It also helped identify behaviors worth investigating, including role escalation and checkout total handling.

The test basis and execution evidence must control the final result. Some generated expectations may go beyond what the requirements state, so the student must separate confirmed defects from uncertain assumptions. A failed assertion is not automatically a bug, and a generated case count does not prove adequate coverage. AI cannot provide the student's own diagram, personal review, signature, authentic screenshots, public CI evidence, or demo recording. Use AI to accelerate drafts; use the SRS/API specification and observed results to make and document the final testing judgments.

## 6. Mandatory Disclosure (complete and sign personally)

> “[Test cases / script / dataset / report] was initially generated by [AI tool name]; I reviewed and modified [section X], added [edge cases Y, Z]; [section W] was written entirely by me. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category.”

Complete the bracketed fields only after performing the review and edits they describe. Do not sign until the disclosure is accurate. The template's signature and date lines are intentionally left for the student.

## References

- FIT@HCMUS, “[AI-02] — FIT@HCMUS — AI Audit Report_En” course template, supplied by the student.
- International Software Testing Qualifications Board. *Certified Tester Foundation Level Syllabus v4.0.1* (2024), §§1.4.1, 1.4.3–1.4.4, 4.2.1–4.2.2, and 5.5. https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- HW06 course test basis: `sut/SYSTEM_REQUIREMENTS.md` and `sut/api_specification.md`.

## AI critique (235 words)

AI accelerated the initial test design by turning the system requirements into a structured set of API cases, covering ordinary inputs, boundaries, missing fields, authentication, role checks, security payloads, and response shape. This helped expose requirements that a happy-path-only test would miss, especially role escalation in profile updates, client-controlled checkout totals, and role enforcement for admin coupon creation. The generated collection also gives the team a repeatable execution format and keeps the student identifier header consistent.

The output still needs human judgment. The SUT documentation and implementation do not always agree, so each expected result must be tied to the intended requirement rather than copied from current behavior. Several candidate tests depend on side effects across requests, and the current dataset does not prove every database-state invariant by status code alone. Some security checks, such as safe rendering of stored HTML, need a browser/UI test and cannot be concluded from an API response. The five “student-origin candidate” cases per API are drafts; they must be personally reviewed, changed or adopted, and then labeled honestly.

AI can also overstate coverage. A generated count does not show that every parameter partition is correctly exercised or that the test fixture is isolated. The student should inspect the workbook, verify request bodies and assertions, rerun Newman from a clean database, review failures against the specification, and attach authentic logs and screenshots. Only confirmed mismatches should become bug reports. The final report must replace pending placeholders with measured results and include the student's own diagram, CI run evidence, and video link. AI-generated material is a starting point; the student remains responsible for the test rationale, evidence, and conclusions.

Word count: 235.
