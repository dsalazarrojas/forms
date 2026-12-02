# Corporate Travel Policy Verification Form - Help Guide

## Purpose
This form verifies that an employee's planned or recent business travel complies with the company's travel policy. Employees use it to document trip details, confirm they have read the policy, and request any exceptions, while managers use it to review and approve travel before costs are incurred.

## How To Complete This Form
1. Enter your name, department, and the business purpose, destination, and dates of the trip.
2. Add the estimated cost if known and confirm you have read the current travel policy.
3. Select the booking method, describe any policy exceptions needed, and provide your manager's name and the verification date.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): Your full name as in HR records.
* **Department** (`department`, text, required): Your department or business unit.
* **Trip Purpose** (`trip_purpose`, text, required): Business reason for the travel.
* **Destination** (`destination`, text, required): City and country or region.
* **Travel Dates** (`travel_dates`, text, required): Departure and return dates.
* **Estimated Total Cost** (`estimated_cost`, text, optional): Approximate total cost for budgeting.
* **I Have Read and Understood the Corporate Travel Policy** (`policy_acknowledgement`, select_one, required): Yes or No.
* **Booking Method** (`booking_method`, select_one, required): Company Travel Portal, Approved Agency, Self-Booked (Reimbursement), or Other.
* **Exceptions to Policy Requested** (`exceptions_requested`, text, optional): Describe exceptions or write None.
* **Manager Name** (`manager_name`, text, required): Manager verifying the submission.
* **Verification Date** (`verification_date`, date, required): Date of submission.

## Tips
* Attach or link the current travel policy so employees can review it before answering the acknowledgement question.
* Submit the verification before booking when possible to avoid non-reimbursable costs.

## Before Publishing
* **This form supports internal review; it does not itself make travel compliant or authorized.** Approval must come from the designated manager and, where required, finance — a submitted form alone is not authorization to travel or spend.
* **Link the authoritative policy.** Include the policy version and effective date on or alongside the form, and update the acknowledgement wording when the policy changes.
* **Handle exceptions explicitly.** Route any requested exceptions to the correct approver and state the reimbursement consequences for travel booked outside policy without approval.
