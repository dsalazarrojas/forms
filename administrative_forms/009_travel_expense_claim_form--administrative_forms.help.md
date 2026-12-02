# Business Travel Expense Claim Form — Help Guide

## Purpose

This form collects the information finance needs to verify and reimburse business travel spending. It is used by employees after a work trip to claim airfare, lodging, ground transport, meals, and related costs. It captures who traveled, where and why, the dates, a breakdown of expense categories, the total claimed, and approver details.

## How to Complete This Form

1. Enter your name, employee ID, department, destination, purpose, and the start and end dates of the trip.
2. Select all expense categories you are claiming and enter the total amount with its currency.
3. Choose a preferred reimbursement method and list receipt references so finance can match them.
4. Add your manager's name and email if approval routing is not automatic, plus any notes for finance.

## Field-by-Field Explanation

* **Employee Name** (`claimant_name`, text, required): Your name as in payroll.
* **Employee ID** (`employee_id`, text, required): Staff ID for matching to HR records.
* **Department** (`department`, text, required): Cost center charged for the trip.
* **Destination** (`travel_destination`, text, required): City and country visited.
* **Purpose of Travel** (`travel_purpose`, text, required): Business reason for the trip.
* **Travel Start Date** (`travel_start_date`, date, required): First day of travel.
* **Travel End Date** (`travel_end_date`, date, required): Last day of travel.
* **Expense Categories** (`expense_category`, select_multiple, required): All categories included in this claim.
* **Total Amount Claimed** (`total_amount`, number, required): Sum of all receipts in this submission.
* **Currency** (`currency`, select_one, required): Currency of the total.
* **Preferred Reimbursement Method** (`reimbursement_method`, select_one, optional): How you prefer to receive the reimbursement.
* **Receipt Details** (`receipt_notes`, text, optional): Receipt numbers or instructions; upload actual receipts through your expense system.
* **Manager or Approver Name** (`approver_name`, text, optional): Person who can authorize the claim.
* **Approver Email** (`approver_email`, email, optional): Approver contact for routing.
* **Additional Notes** (`additional_notes`, text, optional): Context for finance.

## Tips

* Submit one claim per trip — combining multiple trips into one form slows verification.
* Keep itemized receipts; credit card statements alone are not sufficient proof of business purpose.
* Convert foreign amounts using the rate on the transaction date and note the source if finance requires it.

## Before Publishing

This form initiates a reimbursement request; approval and payment still require manager authorization and finance verification against receipts and your travel policy. Do not collect bank account numbers, card numbers, or photos of government IDs through this form — handle sensitive banking details in your payroll or expense system with restricted access. Configure the approver field to route to the correct manager and enforce your per diem, receipt-threshold, and filing-deadline rules outside the form. Retain approved claims according to your financial record-keeping and tax requirements, and limit access to completed forms to finance and authorized managers.
