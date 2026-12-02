# Test Requirements Assessment — Help Guide

## Purpose

This form assesses whether a project has clear, testable requirements and tracks execution against them. It is used by QA leads, product managers, or release owners to define what must be tested, how success is judged, and who is responsible. The record collects project context, criteria, schedule, effort estimates, and final results so stakeholders can decide if a release is ready.

## How To Complete This Form

1. Fill in project name, description, test requirements, and acceptance criteria, and set the testing frequency and priority.
2. Add schedule details — creation date, start and end dates, daily window, duration per run, total effort, responsible team, assessment lead, and assigned tester.
3. Execute tests, then record the overall result summary, status, contact email, and any notes with defect links or risks. Keep status and priority current throughout.

## Field-by-Field Explanation

* **Project Name** (required): Working name of the project or release, e.g. "Checkout redesign v2.1."
* **Project Description** (required): Goals and scope in two or three lines.
* **Test Requirements** (required): Requirements under test. List each as a testable statement.
* **Acceptance Criteria** (optional): Measurable pass or fail conditions per requirement.
* **Test Plan Reference** (optional): Link or ID to the full test plan if it lives outside this form.
* **Test Cases Summary** (optional): Brief summary or count of cases covered.
* **Testing Frequency** (optional): Select Per Commit, Nightly, Weekly, Per Release, or One-Time.
* **Assessment Lead** (required): Coordinator consolidating results.
* **Assessment Created Date** (optional): Date the assessment was opened.
* **Testing Start Date** (optional): Planned or actual start.
* **Testing End Date** (optional): Planned or actual end.
* **Daily Test Window Start** (optional): Time testing begins each day.
* **Daily Test Window End** (optional): Time testing ends each day.
* **Estimated Test Duration Per Run** (optional): Minutes per full run.
* **Total Estimated Effort Hours** (optional): Person-hours for the whole assessment.
* **Responsible Team** (optional): Team owning execution.
* **Overall Test Result Summary** (optional): Narrative of outcomes and coverage gaps.
* **Assessment Status** (required): Not Started, In Progress, Passed, Failed, or Blocked.
* **Priority Level** (required): High, Medium, or Low.
* **Assigned Tester** (optional): Person executing the next cycle.
* **Assigned By** (optional): Person who delegated the work.
* **Created By** (optional): Person who opened the record.
* **Last Updated By** (optional): Person who last edited the record.
* **Additional Notes** (optional): Risks, environment details, and defect links.
* **Contact Email** (optional): Reachable email for questions.

## Before Publishing

Map the status and priority options to your actual release gates — for example, define what Failed or Blocked means for ship or no-ship decisions. If you already track test runs in a test-management system, use this form as a lightweight assessment summary and link to that system rather than duplicating every case. This form records an internal assessment only; it does not certify compliance with any external standard and should not be presented as audit evidence without independent review. Decide who may change Status to Passed and require a second reviewer for High-priority assessments. Archive completed assessments according to your project retention policy.

## Tips

* Write requirements as "The system shall..." so they are unambiguous and testable.
* Link failing assessments directly to defect or ticket IDs in Additional Notes for traceability.
* Update Last Updated By and Assessment Status on every edit so stakeholders see what is current.
