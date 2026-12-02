# Interactive Demo Approval Form - Help Guide

## Purpose

This form requests and tracks approval for an interactive product demo with customers, partners, or internal stakeholders. It is used by the person organizing the demo — typically a sales, product, or enablement lead — and by the demo team and approvers who review, schedule, and staff the session. Fields collect requester and company details, a description of the demo and audience, preferred scheduling, and the approval decision.

## How To Complete This Form

1. Enter your name, email, company, and role so the demo team knows who is making the request.
2. Describe the demo you want — what should be shown and who will be in the audience.
3. Provide your preferred date, time, format, and expected attendee count.
4. Leave Approval Status blank when submitting; the reviewer will update it and follow up after submission. Add any supporting notes before sending.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Your full name as the person requesting the demo.
* **Requester Email** (`requester_email`, email, required): Your work email for scheduling and follow-up.
* **Company Name** (`company_name`, text, required): The organization the demo is for.
* **Job Title** (`job_title`, text, optional): Your role at the company.
* **Phone Number** (`phone_number`, text, optional): An optional number for call follow-up.
* **Demo Description** (`demo_description`, text, required): What you want demonstrated, the problem you are evaluating, and who will attend.
* **Preferred Demo Date** (`preferred_demo_date`, date, optional): The date you would prefer for the session.
* **Preferred Demo Time** (`preferred_demo_time`, time, optional): The time you prefer, in your local timezone.
* **Demo Location or Format** (`demo_location_or_format`, select_one, optional): Whether you need an on-site, virtual, or hybrid demo.
* **Expected Number of Attendees** (`expected_attendees`, number, optional): Approximate audience size so the demo team can staff appropriately.
* **Approval Status** (`approval_status`, select_one, optional): For reviewers — the decision on the request. Requesters should leave this as Pending.
* **Additional Notes** (`additional_notes`, text, optional): Current tools, constraints, or context that will help the team tailor the demo.

## Before Publishing

Map this form to your actual intake and approval workflow — decide who reviews, who marks the approval status, and what happens after each outcome, so submissions do not stall after filing. Make clear that submitting a request does not guarantee a date, staffing, or a customized build; availability is confirmed separately by the demo team. Restrict editing of the approval-status field to authorized reviewers if your platform supports field-level permissions, or handle the decision in a separate approval step. Keep company and contact data private to your demo-operations team and follow your retention policy for prospect information.

## Tips

* The more specific your demo description, the more relevant the session will be — include the product area, use case, and any must-see features.
* If you have a hard deadline, mention it in Additional Notes so the team can prioritize or propose alternatives.
* Do not include sensitive credentials or proprietary data in the description; the demo team will arrange a secure way to connect if needed.
