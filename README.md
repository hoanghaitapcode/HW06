# 23120040 HW06 – API Testing

## Test Summary

| Metric | Result |
|---|---|
| System under test | Isolated local copy of the course eShop API |
| API test tool | Postman and Newman |
| Endpoint groups | Profile update, checkout, admin coupon creation |
| Test cases | 106 total: 36 profile, 35 checkout, 35 admin coupon |
| Full-suite assertions | 302 passed, 72 failed; Newman exit code 1 |
| Smoke-suite assertions | 14 passed, 0 failed |
| Findings | 6 findings recorded from observed behavior |
| GitHub Actions | `api-tests` succeeded on `main` |
| Public repository | https://github.com/hoanghaitapcode/HW06 |

The full-suite numbers report the recorded run; the 72 failed assertions remain in the raw evidence. The 6 findings are described in the main report and bug report. The smoke suite is the CI workflow's default run.

## Main Artifacts

- [Main API testing report](reports/HW06_API_Testing_Report.md)
- [Main API testing report – PDF](reports/HW06_API_Testing_Report.pdf)
- [AI analysis and audit](reports/AI_Audit_Report.pdf)
- [Self-assessment](reports/SELF_ASSESSMENT.md)
- [API findings](reports/BUG_REPORT.md)
- [Git commit history](reports/GIT_COMMIT_LOG.txt)
- Test plans: `test-plans/`
- Test case data and workbook: `test-cases/`
- Postman full and smoke collections: `postman/`
- Newman raw results and HTML reports: `results/`
- GitHub Actions evidence: `evidence/GITHUB_ACTIONS_SUCCESS.png`
- AI-assisted flow diagram: `diagrams/`
- Reusable Agent Skill: `agent-skill/SKILL.md`
- System under test and requirements: `sut/`

## Self-Assessment

| No. | Criteria | Grade | Self-Assessed Grade |
|---:|---|---:|---:|
| 1 | Pool A API testing | 30 | 30 |
| 2 | Pool B API testing | 30 | 30 |
| 3 | Pool C API testing | 30 | 30 |
| 4 | Reusable Agent Skill demonstration | 10 | 0 |
|  | **Total** | **100** | **90** |

## AI Disclosure

AI tools assisted with test-plan and test-case drafting, Postman/Newman collection preparation, diagram creation, and report drafting. The AI Audit Report is complete and included as a PDF. Its 17 `INCOMPLETE` verdicts refer to the reviewed artifacts, as recorded in the audit.
