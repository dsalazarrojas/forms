# Website Downtime Incident Form - Help Guide

## Purpose

This form is used by IT support and on-call engineers to record a website downtime incident from first detection through resolution. It collects the incident's start and end times, suspected cause, impact on users, and the fix applied so that outages can be tracked, reported, and prevented in the future. Complete it as soon as the incident is noticed so the timeline stays accurate.

## How To Complete This Form

* Fill in all required fields (marked as "required" in the form); most notably the downtime start, impact, cause, and resolution status.
* Report the timeline consistently (for example, in your local timezone) and note the timezone in the incident description if the team is distributed.
* Use the Error Message and Incident Description fields to capture what was actually observed rather than assumptions.
* Update the Resolution Status and Resolution Notes as the incident progresses rather than waiting until the end.

## Field-by-Field Explanation

* **Incident Number (1)** (`text`): Enter the tracking or ticket number for this incident, if one exists.
* **Website URL (2)** (`text`): Enter the full URL of the website or page that was affected.
* **Downtime Start (3)** (`date`): Enter the date and time the downtime began.
* **Downtime End (4)** (`date`): Enter the date and time service was restored, or leave blank if the incident is still ongoing.
* **Downtime Duration (Hours) (5)** (`number`): Enter the total duration in hours (for example, 1.5 for one and a half hours).
* **Downtime Type (6)** (`select_one`): Select the kind of downtime you are reporting, such as planned maintenance or an unplanned outage.
* **Downtime Cause (7)** (`select_multiple`): Select all causes that contributed to the downtime.
* **Downtime Impact (8)** (`select_one`): Select how severely the downtime affected users and services.
* **Affected Users (9)** (`select_multiple`): Select all groups that were affected by the downtime.
* **Error Message (10)** (`text`): Paste or describe any error message that appeared, such as a 500 or 502 error.
* **Incident Description (11)** (`text`): Describe what happened, what you noticed first, and any steps already taken.
* **Assigned Team Member (12)** (`select_one`): Select the team role assigned to investigate and resolve the incident.
* **Monitoring Tool Used (13)** (`text`): Enter the monitoring or diagnostic tool that detected the incident, if any.
* **Resolution Status (14)** (`select_one`): Select the current status of the resolution effort.
* **Resolved By (15)** (`select_one`): Select the team role that resolved the incident, if it has been resolved.
* **Resolution Date and Time (16)** (`date`): Enter the date and time the incident was resolved.
* **Resolution Notes (17)** (`text`): Summarize the root cause and the fix applied so the same issue can be handled faster next time.
* **Additional Comments (18)** (`text`): Add any other context or follow-up actions related to this incident.

## Before publishing

* Decide in advance whether error messages may contain sensitive data (customer details, API keys, tokens). If they might, add a note on the form telling users to redact that information before submitting, or remove the Error Message field entirely.
* Confirm everyone on the team reports times in the same timezone; otherwise the downtime timeline will be unreliable.
* Adjust the Assigned Team Member and Resolved By options to match your actual teams, and the Monitoring Tool Used field to the tools your organization uses, so the drop-downs are meaningful.
* If you export these submissions to a ticketing system, make sure the Incident Number field matches the format your tracker expects.
