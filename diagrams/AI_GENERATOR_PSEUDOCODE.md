# AI-driven API test generator pseudocode

Input: endpoint contract, system requirements, SEC requirements, fixture description

Extract parameters, authentication rules, business rules, state dependencies, and response schemas.
For each input, produce equivalence partitions and boundary values.
Ask the AI model to propose cases with requirement ID, setup, request, expected response, and side-effect oracle.
Audit every proposal as VALID, INVALID, or INCOMPLETE and preserve the reason.
Rewrite INVALID cases; request missing information for INCOMPLETE cases.
Add a student review queue with at least five candidate cases per endpoint.
Serialize approved cases to the workbook and Postman collection.
Validate unique IDs, coverage counts, header presence, and schema assertions.
Execute against the local SUT; save raw output and HTML summary.
Compare actual versus expected results and draft bug evidence for confirmed mismatches.

## Flow diagram

An AI-assisted flow-diagram draft is available as `AI_GENERATOR_FLOW.png`, with editable source `AI_GENERATOR_FLOW.svg`. Review the labels and adapt or redraw it if the course rubric requires the student to create the final diagram independently. Do not describe the generated draft as student-authored without making that review/edit.
