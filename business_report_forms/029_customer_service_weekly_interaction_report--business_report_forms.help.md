# Customer Service Weekly Interaction Report - Help Guide

## Purpose
This form gives a customer service manager one place to summarize a full week of customer interactions: total volume, which teams handled them, how quickly issues were resolved, and how service quality rated overall. It is completed by the customer service manager or a delegated team lead at the end of each week and reviewed by operations leadership. The responses build a week-over-week record of workload and service quality so staffing gaps and recurring problems surface early instead of staying buried in individual agents' inboxes.

## How To Complete This Form
1. Enter the week the report covers and answer whether every interaction from that week is included.
2. Fill in the volume and resolution figures: total interactions, overall resolution status, outcomes that occurred, average resolution time in hours, and your quality rating.
3. Add context in Comments if anything unusual affected the numbers (outages, absences, escalations), and flag whether follow-up is needed.
4. Sign off with your name, email, and optional phone; your sign-off state shows whether the report is approved, pending, or returned for changes.

## Field-by-Field Explanation

* **Report Week** (`customer_service_weekly_interaction_report`, text, required): The week this report covers, for example "August 11-15, 2026". Use the same format every week so reports are easy to compare.
* **All Interactions Included?** (`customer_service_represents`, select_one, required): Choose Yes only if every channel and day of the week is represented. If No, explain what is missing in Comments so readers know the numbers are partial.
* **Service Teams Involved** (`customer_service_team`, select_multiple, optional): Every team that handled customer interactions this week - frontline, billing, technical, escalations, sales support, or another team.
* **Total Weekly Interactions** (`customer_service_weekly_interactions`, number, required): The combined count of calls, chats, and emails handled during the week. Count each contact once, not each follow-up message.
* **Overall Resolution Status** (`customer_service_resolution`, select_one, required): How much of the week's issue volume was closed out by week's end, from all resolved to few resolved.
* **Resolution Outcomes** (`customer_service_resolution_outcomes`, select_multiple, optional): Every outcome that occurred during the week, such as full resolution, temporary workarounds, escalations, refunds or credits issued, customers declining further help, or no customer response.
* **Average Resolution Time (Hours)** (`customer_service_average_resolution_time`, number, required): Average elapsed hours from first customer contact to resolution. Keep the unit consistent (hours) across weeks.
* **Service Quality Rating** (`customer_service_service_quality`, select_one, required): Your overall assessment of the week's service quality on a four-point scale from Excellent to Poor.
* **Comments** (`customer_service_comments`, text, optional): Context that changes how the numbers should be read - staffing gaps, system outages, VIP escalations, or the specific items needing follow-up.
* **Manager Email** (`customer_service_email`, email, required): Email address of the manager submitting the report, used if reviewers have questions.
* **Manager Phone** (`customer_service_phone`, text, optional): Optional phone number for time-sensitive questions about the reported figures.
* **Follow-Up Required?** (`customer_service_notes`, select_one, optional): Choose Yes if any item needs action before next week's report, and describe those items in Comments.
* **Manager Name** (`customer_service_manager_name`, text, required): Full name of the manager responsible for this report.
* **Manager Sign-Off** (`customer_service_manager_signature`, select_one, optional): Current approval state - signed and approved, pending review, or returned for changes.
* **Manager Notes** (`customer_service_manager_notes`, text, optional): Optional remarks from the reviewing manager, such as agreement or disagreement with the rating and why.

## Before Publishing
- This report is an internal management summary, not an audited record. Do not present it to customers or partners as proof of contractual service levels.
- Use one consistent unit (hours) for resolution time and one consistent counting rule for interactions, otherwise week-over-week comparisons will be misleading.
- Do not include customers' personal details, account numbers, or complaint text in Comments - keep specifics in your ticketing system and reference ticket IDs there instead.
- If Follow-Up Required? is Yes, make sure the follow-up items are written in Comments before submitting, otherwise reviewers will not know what action is expected.
