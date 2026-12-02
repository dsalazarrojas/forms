# Customer Feedback Data Request Form — Help Guide

## Purpose
This form standardizes how teams and approved partners request extracts of the customer feedback we have collected. You specify the period, sources, format, and whether you need individual or aggregated responses; the data team reviews, approves, and delivers the extract. It exists so feedback data is shared deliberately — with a recorded purpose — instead of through ad hoc requests.

## How To Complete This Form

1. Fill in your name and work email so we know who owns the request.
2. State clearly what you will use the data for and pick the period you need.
3. Choose your sources (surveys, NPS, support ratings, public reviews) and preferred output format.
4. Tell us whether anonymized data is sufficient — those requests are usually approved faster.

## Field-by-Field Explanation

* **What is your name?** (`requester_name`, text): Required. The accountable person for this request.
* **What is your work email address?** (`requester_email`, email): Required. Where the extract is delivered.
* **Which team or organization are you requesting this for?** (`department`, select_one): Marketing, product, support, executive reporting, or external partner.
* **What will you use the feedback data for?** (`data_purpose`, text): Required. A clear purpose is what approvers check first.
* **Start date for the feedback period** (`range_start`, date): First day of responses to include.
* **End date for the feedback period** (`range_end`, date): Last day of responses to include.
* **Which feedback sources do you need?** (`feedback_channels`, select_multiple): Any combination of our collected survey, NPS, ticket-rating, and review data.
* **What output format do you need?** (`format_needed`, select_one): CSV, Excel workbook, summary report, or raw JSON.
* **Do you need individual responses or aggregates?** (`aggregation_level`, select_one): Individual rows, weekly, or monthly rollups.
* **Do you need identifiable customer details, or is anonymized data sufficient?** (`contact_data_needed`, select_one): Required. Anonymized requests clear review fastest.
* **By what date do you need the data?** (`deadline`, date): Standard turnaround is five business days from approval.
* **Any extra detail that would help us prepare the extract?** (`notes`, text): Filters or caveats worth knowing up front.

## Before publishing

- Decide who approves requests before this form goes live — submissions without a named approver and turnaround will pile up unanswered.
- This form does not by itself authorize disclosure: identifiable data should only ship after your usual privacy or partner-agreement checks are done.
- Do not use this form to answer individuals asking for their own personal data; direct them to your official data-access channel instead.
- Keep delivery of extracts logged alongside these requests so future audits can see who received what.
