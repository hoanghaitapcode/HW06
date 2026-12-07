# 23120040 HW06 API Testing

## Submission overview

Public repository: https://github.com/hoanghaitapcode/HW06

This repository contains an isolated HW06 project for three APIs, one from each course pool: profile update (Pool A), checkout (Pool B), and admin coupon creation (Pool C). The eShop SUT and its requirements/specification are included under `sut/`.

## Test summary

| Measure | Result |
| --- | --- |
| APIs covered | `PUT /api/users/me` (Pool A), `POST /api/checkout` (Pool B), `POST /api/admin/coupons` (Pool C) |
| Generated cases | 106 total: 36 profile, 35 checkout, 35 admin coupon |
| Executed cases | 106; 40 passed, 66 had at least one failing assertion |
| Full Newman run | 302 assertions passed, 72 failed; exit code 1 |
| Smoke run | 14 of 14 assertions passed |
| Candidate findings | 6 grouped issue drafts; each requires student confirmation before filing |
| AI audit | Completed; its 17 `INCOMPLETE` verdicts mark individual artifacts that still need review/evidence, not an unfinished audit |
| Diagram | AI-assisted flow diagram draft in `diagrams/`; review/adapt it before claiming it as student-authored |
| Demo video | Add the unlisted video link after recording |
| Git history | `reports/GIT_COMMIT_LOG.txt` |

A failed assertion is not automatically a defect. Review the raw and HTML reports against the course requirements before treating any finding as confirmed. The full and smoke results are under `results/`.

## Project artifacts

- Test plans, case data, and workbook: `test-cases/`
- Postman full and smoke collections: `postman/`
- Newman raw and HTML reports: `results/`
- API report and candidate bug reports: `reports/API_REPORT.md`, `reports/BUG_REPORT.md`, and PDF exports in `reports/`
- AI audit and critique: `reports/AI_AUDIT.md`, `reports/23120040_HW06_AI_Audit_Report.docx`, and `reports/23120040_HW06_AI_Audit_and_Critique.pdf`
- AI generator flow diagram: `diagrams/AI_GENERATOR_FLOW.png` and editable SVG `diagrams/AI_GENERATOR_FLOW.svg`
- Reusable test-generation Agent Skill: `agent-skill/SKILL.md`
- GitHub Actions Newman workflow: `.github/workflows/newman.yml`

## AI audit status

The AI audit deliverable is complete. The audit table intentionally retains 17 `INCOMPLETE` verdicts because those specific artifacts still require review, correction, or supporting evidence. They do not mean the audit process itself is unfinished. Keep these verdicts as recorded and complete the artifact-level follow-up honestly.

## Run locally

1. Install Newman dependencies from the repository root with `npm ci`.
2. In another terminal, start the SUT: `cd sut/backend` then `npm ci` and `node server.js`.
3. From the repository root, run the smoke collection: `npx newman run postman/HW06_API_Smoke.postman_collection.json --env-var baseUrl=http://localhost:3000 --env-var studentId=23120040 --env-var userPassword=Test1234! --env-var adminPassword=Admin123!`.
4. Run the full collection by replacing the collection path with `postman/HW06_API_Tests.postman_collection.json`.
5. Save new JSON/HTML reports under `results/`. The included credentials are seeded demo accounts for this isolated educational SUT only; do not reuse them elsewhere.

## Self-assessment

Fill the score column only after reviewing the instructor's rubric and completing the evidence that applies to you.

| Rubric area | Available points | Self-assessed points | Evidence / follow-up |
| --- | ---: | ---: | --- |
| Pool A API pipeline | 30 | TBD | Test artifacts and local results are included; personally review cases, authored candidates, and findings |
| Pool B API pipeline | 30 | TBD | Test artifacts and local results are included; personally review cases, authored candidates, and findings |
| Pool C API pipeline | 30 | TBD | Test artifacts and local results are included; personally review cases, authored candidates, and findings |
| Reusable Agent Skill | 10 | TBD | Review/adapt the skill and demonstrate its use if required by the rubric |
| Total | 100 | TBD | Assign after comparing each item with the course rubric |

## Remaining student actions

- Review the individual artifacts marked `INCOMPLETE` in the completed AI audit, keeping the verdicts unchanged unless your review justifies a correction.
- Personally review/adopt the five candidate cases per API and only label them student-authored if that is accurate.
- Review the AI-assisted diagram and adapt or redraw it if the course requires a personally authored diagram.
- After this push, verify the public repository, run GitHub Actions, and capture genuine run evidence/screenshots if required. The workflow is configured but has not yet been executed on GitHub.
- Verify each candidate bug against the course requirements; file only confirmed issues and capture issue-page evidence if any are filed.
- Record the demo video, add its unlisted link, complete any personal disclosure/signature fields in the audit, finish the self-assessment, export any required final PDFs, package the submission, and submit it through Moodle.
