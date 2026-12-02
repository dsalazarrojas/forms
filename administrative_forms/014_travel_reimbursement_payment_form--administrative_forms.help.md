# Travel Reimbursement Payment Request Form — Help Guide

## Purpose

This form initiates payment for business travel that an employee has already incurred. It is used by staff returning from work-related trips — and by their managers and finance — to request, verify, and process reimbursement for airfare, lodging, meals, and ground transport. It collects traveler identity, trip details, an itemized expense breakdown, the total requested, and payment preferences.

## How to Complete This Form

1. Enter your name, employee ID, department, destination, purpose, and the travel dates.
2. Itemize each expense on its own line in the breakdown, then enter the total and its currency.
3. Select a preferred payment method and add receipt references so finance can match your uploads.
4. Provide your manager's name and email if routing is not automatic, and add any notes finance should see.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Your name as in payroll.
* **Employee ID** (`employee_id`, text, required): Staff ID for matching to HR records.
* **Department** (`department`, text, required): Cost center charged for this trip.
* **Travel Destination** (`destination`, text, required): City and country visited.
* **Travel Start Date** (`travel_start_date`, date, required): First day of the trip.
* **Travel End Date** (`travel_end_date`, date, required): Last day of the trip.
* **Purpose of Travel** (`travel_purpose`, text, required): Business reason.
* **Expense Breakdown** (`expense_breakdown`, text, required): One line per expense with date, category, and amount.
* **Total Reimbursement Requested** (`total_amount`, number, required): Sum of all expenses in this request.
* **Currency** (`currency`, select_one, required): Currency of the total.
* **Preferred Payment Method** (`payment_method`, select_one, optional): How you prefer to be paid.
* **Receipt Reference** (`receipt_reference`, text, optional): Receipt numbers or filenames for finance matching.
* **Approving Manager** (`manager_name`, text, optional): Person who can authorize payment.
* **Manager Email** (`manager_email`, email, optional): Approver contact for routing.
* **Additional Notes** (`notes`, text, optional): Context for finance.

## Tips

* Keep each trip as a separate submission so finance can close the loop on one trip at a time.
* Ensure receipt totals match the breakdown line-by-line; mismatches are the most common reason for delays.
* Submit promptly within your organization's filing window — late claims may be denied under policy.

## Before Publishing

This form is a request for payment, not an approval or guarantee of reimbursement — every submission still needs manager authorization and finance verification against receipts and your travel policy. Do not collect bank account numbers, card numbers, or tax IDs through this form; handle sensitive banking details in your payroll or expense system with restricted access. Align the currency list and any per-diem caps with your actual policy before publishing, and state the expected processing time so employees know when to expect payment. Retain approved payment records per your financial and tax retention requirements and limit access to finance and authorized managers.
