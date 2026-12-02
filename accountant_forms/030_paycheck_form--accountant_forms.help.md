# Paycheck Information Form - Help Guide

## Purpose
This form collects the core details needed to record or request a paycheck for a specific pay period. It is used by employees to confirm their pay information and by payroll or finance staff to verify employer, period, and amounts before processing. The form captures who is being paid, the pay period and pay date, gross and net figures, and the delivery method.

## How To Complete This Form
Enter the employee's legal name and work email, then fill in the employer name and the exact pay period and pay date from your payroll schedule. Enter gross pay and, if known, total deductions and net pay — do not include bank account or tax ID numbers. Select the payment method and add any notes about corrections before submitting one form per pay period.

## Field-by-Field Explanation
* **Employee Full Name** (`employee_full_name`, text, required): Legal name as shown in payroll.
* **Employee Email Address** (`employee_email`, email, required): Work email for pay stub delivery.
* **Employee ID** (`employee_id`, text, optional): Payroll number if your organization uses one.
* **Employer or Company Name** (`employer_name`, text, required): The entity issuing the paycheck.
* **Pay Period Start Date** (`pay_period_start`, date, required): First day of the period being paid.
* **Pay Period End Date** (`pay_period_end`, date, required): Last day of that period.
* **Pay Date** (`pay_date`, date, required): Date the paycheck is issued.
* **Gross Pay Amount** (`gross_pay`, number, required): Pay before taxes and deductions.
* **Total Taxes and Deductions** (`total_deductions`, number, optional): Combined withholdings for the period.
* **Net Pay Amount** (`net_pay`, number, optional): Pay after deductions; leave blank if payroll calculates it.
* **Payment Method** (`payment_method`, select_one, required): How the funds will be delivered.
* **Additional Notes** (`additional_notes`, text, optional): Context for payroll, such as a prior-period correction.

## Tips
* Submit one form per pay period per employee; do not combine multiple periods into one form.
* If you do not know deductions or net pay, leave those fields blank rather than guessing.

## Before Publishing
This form records self-reported pay information; it is not a payroll authorization, tax filing, or proof of payment. Net and gross amounts entered here should be verified against your payroll system before any disbursement, and the form does not calculate taxes or compliance with wage, tax, or benefits law. Decide who may submit and view pay data, restrict access to payroll-authorized staff, and do not collect sensitive identifiers such as Social Security numbers, bank routing numbers, or full account numbers in this form. Confirm that the pay-period and pay-date fields match your organization's payroll calendar before publishing.
