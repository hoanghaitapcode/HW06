# 23120040 HW06 API Testing

## Submission status

This workspace contains a local HW06 project for three APIs: profile update (Pool A), checkout (Pool B), and admin coupon creation (Pool C). It was copied into an isolated folder from the course eShop SUT source already present in HW02. The source files and requirements are included under sut.

## Test summary

| Measure | Current value |
| --- | --- |
| APIs selected | 3 |
| Cases generated | 106 total: 36 profile, 35 checkout, 35 admin coupon |
| Student-origin candidates | 15 drafts, five per API; edit/adopt after personal review |
| Cases executed | 106 |
| Case-level result | 40 passed; 66 had at least one failing assertion |
| Newman assertions | 302 passed; 72 failed |
| Bug issue drafts | 6 grouped findings; student must validate and file |
| Public GitHub repository | Pending creation and push; add URL here after publishing |
| Git history export | reports/GIT_COMMIT_LOG.txt |
| Student ID header | Postman collection adds X-Student-Id: 23120040 to requests |
| Demo video | Student to record and add unlisted link |

Endpoint-specific plans and machine-readable case sets are under test-cases. The combined cases workbook and Newman collection are also included.

## Self-assessment table

Enter scores only after completing the student actions below and checking the instructor rubric.

| Rubric area | Available points | Self-assessed points | Evidence / remaining work |
| --- | ---: | ---: | --- |
| Pool A API pipeline | 30 | TBD | Cases and Newman output prepared; student audit, authored cases, issue evidence, and final review pending |
| Pool B API pipeline | 30 | TBD | Cases and Newman output prepared; student audit, authored cases, issue evidence, and final review pending |
| Pool C API pipeline | 30 | TBD | Cases and Newman output prepared; student audit, authored cases, issue evidence, and final review pending |
| Reusable Agent Skill | 10 | TBD | Skill draft prepared; student review/demo evidence pending |
| Total | 100 | TBD | Do not claim a final grade before completing required evidence |

## Run locally

1. Install backend dependencies in sut/backend with npm ci.
2. Start the SUT with node server.js from sut/backend.
3. In a second terminal, run Newman with the collection at postman/HW06_API_Tests.postman_collection.json.
4. Supply baseUrl=http://localhost:3000, studentId=23120040, userPassword and adminPassword as local Newman environment overrides. Keep credentials out of committed files.
5. Save JSON and HTML reports in results. Keep screenshots of the Postman console header and run output in evidence.

## Required student actions before submission

- Confirm the three endpoints satisfy group uniqueness for Pools A, B, and C.
- Independently review all AI preliminary classifications and correct the audit sheet.
- Rewrite or adopt five student-origin cases per endpoint in your own words, then mark them student-authored only after you have actually reviewed them.
- Draw the AI-generator diagram yourself and save it in diagrams.
- Run Newman and the CI workflow; local smoke and full-run reports are already in results. Save authentic GitHub Actions green and failing run screenshots/links after publishing.
- Review any actual failures, confirm bug reports, post issues only if appropriate, and capture genuine screenshots.
- Create a separate public HW06 repository, push this project, then record its URL here and run GitHub Actions.
- Complete the AI critique and AI audit with any additional prompts/outputs you use.
- Add the unlisted demo-video link, export the final PDFs, ZIP the complete submission, and submit it through Moodle.

## Self-assessment

Do not enter a final grade until the remaining required evidence is complete. Use the course rubric and record a defensible score after reviewing every deliverable.
