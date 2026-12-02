# Hardware Usage Monitoring Checklist - Help Guide

## Purpose
This checklist tracks shared hardware through every checkout-and-return cycle so managers know where each item is, who is responsible for it, and what shape it came back in. Warehouse staff, site leads, or team members filling it in create the paper trail that turns "someone borrowed the drill press chuck" into an accountable handover. Each record captures the asset's tag number, who used it, when it went out and came back, its return status, and its condition.

## How To Complete This Form
1. Enter the asset tag or serial number printed on the item.
2. Describe the hardware so the record is readable without looking it up.
3. Fill in your name as the person responsible during this use.
4. Record the date, plus check-out and return times if you have them.
5. Select the current status — returned, still out, handed over, or missing.
6. Inspect the item and tick everything you observe about its condition.
7. Describe any damage or faults found, and add anything else in notes.

## Field-by-Field Explanation
* **Asset tag or serial number** (`equipment_id`, text, required): Ties this usage record to the exact unit in your asset register.
* **Hardware type or description** (`equipment_type`, text, required): Plain-language description of the item, useful when tags fall off.
* **Who used the hardware** (`user_name`, text, required): The accountable person for this cycle — accountability is the whole point of the log.
* **Date of use** (`date_used`, date, required): The day the hardware was checked out.
* **Check-out time** (`usage_start_time`, time, optional): When the item left storage, helpful for high-turnover items.
* **Return time** (`usage_end_time`, time, optional): When it came back, so turnaround times can be reviewed later.
* **Current status** (`usage_status`, select_one, required): Whether the item is back in storage, still with the user, passed to someone else, or reported missing.
* **Handed over to** (`handed_over_to`, text, optional): Name of the next user if custody transferred directly without returning to storage.
* **Condition on return** (`equipment_condition`, select_multiple, required): What inspection revealed — tick all that apply, including "No issues found" when clean.
* **Describe damage or faults** (`issue_description`, text, optional): Details behind any damage ticks: location on the item, severity, remaining functionality.
* **Additional notes** (`notes`, text, optional): Missing cables, unusual working conditions, near-misses — context that helps the next user.

## Tips
* Inspect the item at return while the user is present — disputes are much easier to settle face to face.
* If you selected "Needs repair before next use", also tell your equipment manager directly rather than relying on this form alone.
* Report missing items immediately; a same-day report makes recovery far more likely than a week-old one.
* One record per checkout cycle keeps the usage history clean for utilization reviews.

## Before publishing
* Confirm the asset numbering used here matches your existing asset register so records join up cleanly.
* Decide whether "Reported missing" should automatically notify security or management — build that routing before launch.
* Consider adding mandatory photo references for any damage claims above a value your organization sets.
* If items are calibrated tools, link this log to your calibration schedule — heavy use may shorten intervals.
