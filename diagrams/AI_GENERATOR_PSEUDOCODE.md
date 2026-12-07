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

## Student-drawn diagram

The assignment requires this diagram to be drawn by the student. Use the pseudocode above to draw boxes for Inputs, AI proposal, Human audit, Student additions, Collection generation, Execution, and Findings. Draw feedback arrows from audit to AI proposal and from findings to the test-case set. Save the student's own diagram as PNG in this folder before submission.
