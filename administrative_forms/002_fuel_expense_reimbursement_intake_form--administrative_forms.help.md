# Fuel Expense Reimbursement Intake Form - Help Guide

## Purpose
This form is used by employees to request reimbursement for fuel purchased for approved business travel. It is used by the employee to document the trip, date, fuel type, and cost, and by finance or a manager to verify the business purpose and process payment. The form collects the employee's identity, the purchase details, and a description of the business reason for the expense.

## How To Complete This Form
Enter your name, ID, and department as shown in HR records, then fill in the fuel purchase date, fuel type, and amount exactly as shown on your receipt. Select the business purpose that best fits, describe the trip in one sentence, and add the receipt reference before submitting. Attach the actual receipt through the method your organization specifies — do not paste card numbers into the form.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): Full name for payment and audit records.
* **Employee ID** (`employee_id`, text, required): Payroll or HR identifier.
* **Department** (`department`, select_one, required): Department to be charged.
* **Fuel Purchase Date** (`fuel_expense_date`, date, required): Date on the receipt.
* **Fuel Type** (`fuel_type`, select_one, required): Gasoline, diesel, or alternative.
* **Amount Paid** (`amount`, number, required): Total on the receipt, numbers only.
* **Miles Driven for Business** (`mileage`, number, optional): Business miles if your policy reimburses by mileage as well as fuel cost; leave blank if not applicable.
* **Odometer Reading at Fill-Up** (`odometer_reading`, number, optional): Only if your fleet policy requires an odometer log.
* **Business Purpose** (`purpose`, select_one, required): Category that explains why the trip was necessary.
* **Reimbursement Description** (`reimbursement_request`, text, required): One-sentence context such as destination and meeting.
* **Receipt Reference** (`receipt_reference`, text, required): Receipt number or file reference so finance can match the claim to the receipt.

## Tips
* Submit one form per fuel purchase; do not bundle multiple receipts into the Amount field.
* Keep the original receipt until reimbursement is confirmed, even though you only enter the reference here.

## Before Publishing
This form initiates a reimbursement request; it does not itself approve payment or certify tax compliance. Verify that the department list matches your cost-center structure, decide whether you require both odometer and mileage entries or only one, and communicate the receipt-attachment method and retention period before publishing. Do not collect full payment card numbers or bank details in this form — handle those through your secure expense or payroll system. Make clear that personal fuel use should not be submitted here and that personal and commuting miles are handled under your separate travel policy.
