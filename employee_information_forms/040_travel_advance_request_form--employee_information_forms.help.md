# Employee Travel Advance Request Form - Help Guide

## Purpose

Employees use this form to request a travel advance — funds paid up front by Finance — so they do not have to cover business-trip costs such as airfare, lodging, or meals out of pocket. It collects your name and employee ID, the trip's dates and destination, the business reason for travel, an estimated total cost, and the department that will fund the trip. Supervisors and Finance staff rely on the approval and status fields to move each request from submission to payout. Submit one form per trip, before you book travel.

## How To Complete This Form

To complete this form, follow these steps:

1. Fill in your employee name and ID exactly as they appear in payroll.
2. Select the department that will fund the trip.
3. Describe the business purpose of the trip in a sentence or two.
4. Enter the travel start and end dates.
5. Specify the travel destination (city and state, or city and country).
6. Estimate total travel expenses.
7. Answer the supervisor-approval and first-request questions.
8. Leave the request status set to Open and submit the form.

## Field-by-Field Explanation

* **Employee name** (`employee_name`, text, required): Your full name as it appears on payroll records.
* **Employee ID** (`employee_id`, number, required): The ID number shown on your badge or pay stub.
* **Business purpose** (`business_purpose`, text, required): One or two sentences on why the trip is needed, such as a client visit, conference, or training.
* **Travel start date** (`travel_start_date`, date, required): The day you depart.
* **Travel end date** (`travel_end_date`, date, required): The day you return; must be the same as or later than the start date.
* **Travel destination** (`travel_destination`, text, required): City and state, or city and country for international travel.
* **Estimated travel expenses** (`travel_expense_estimate`, number, required): Your best estimate of the total trip cost in dollars, covering transport, lodging, and meals.
* **Department** (`department`, select_one, required): Accounting, Finance, or HR — select the one funding the trip.
* **Request status** (`form_status`, select_one, optional): Leave set to Open when you submit; Finance moves it to Pending Review or Closed during processing.
* **First request for this trip?** (`submitted_by`, select_multiple, optional): Choose Yes unless you are resubmitting a corrected copy of an earlier request for the same trip.
* **Supervisor approval received?** (`approved_by`, select_multiple, optional): Select Yes only if your supervisor has already approved the advance; otherwise select No and send their written approval to Finance.
* **Notes for the approver** (`form_status_update`, text, optional): Anything Finance should know, such as shared lodging, a split itinerary, or an attached cost breakdown.

## Tips

* Submit the form before booking travel — advances generally cannot be issued retroactively.
* Be realistic with your expense estimate; padding it delays approval.
* Check whether your trip includes personal days before listing the full cost, since only business-related expenses qualify.
* Use the notes field to explain anything unusual, like shared hotel rooms or multiple destinations.

## Before Publishing

Confirm the advance covers business costs only — personal extensions added to a business trip are usually not eligible, so check your company's travel policy first. Most organizations require you to reconcile an advance against receipts and return unused funds soon after the trip ends; verify your reconciliation deadline and acceptable documentation with Finance before requesting. Larger advances often require an additional signature, so flag any amount near your department's limit in the notes field. Attaching quotes or a simple cost breakdown with your estimate speeds up review.
