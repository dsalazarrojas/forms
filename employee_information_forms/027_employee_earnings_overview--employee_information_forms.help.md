# Employee Earnings Overview - Help Guide

## Purpose

This form gives HR and payroll staff a single overview of an employee's earnings for a pay period, summarizing base pay, hours, bonuses, gross earnings, deductions, and net pay. It is filled out by an HR or payroll administrator when preparing or reviewing an employee's pay record, and it is used to confirm the earnings breakdown before or after processing a paycheck. The information collected is a summary for internal review; it is not a payslip substitute and does not calculate or guarantee tax withholding accuracy.

## How To Complete This Form

1. Enter the employee's name and the pay period covered by the overview.
2. Fill in the earnings figures as they appear in your payroll system, and include hours and overtime only if the employee is paid hourly.
3. Select the deductions that apply and enter the net pay if it is available.
4. Add the pay date and your name as the preparer, then review the figures before submitting.

## Field-by-Field Explanation

* **Employee Full Name** (`employee_name`, `text`, required): Enter the full name of the employee whose earnings are being reviewed.
* **Employee ID** (`employee_id`, `text`, optional): Enter the employee ID number from your HR or payroll system.
* **Department** (`department`, `text`, optional): Enter the employee's department or team.
* **Pay Period Start Date** (`pay_period_start`, `date`, required): Select the first day of the pay period covered by this overview.
* **Pay Period End Date** (`pay_period_end`, `date`, required): Select the last day of the pay period covered by this overview.
* **Base Pay or Salary** (`base_pay`, `text`, optional): Enter the base pay or salary for the period, before deductions.
* **Hourly Rate** (`hourly_rate`, `text`, optional): Enter the employee's hourly rate, if they are paid hourly.
* **Hours Worked** (`hours_worked`, `text`, optional): Enter the total hours worked during the period, if applicable.
* **Overtime Hours** (`overtime_hours`, `text`, optional): Enter the number of overtime hours worked during the period, if any.
* **Bonuses or Commissions** (`bonuses_commissions`, `text`, optional): Enter any bonuses or commissions earned during the period.
* **Total Gross Earnings** (`total_gross_pay`, `text`, required): Enter the employee's total gross earnings for the period before taxes and deductions.
* **Deductions Applied** (`deductions_applied`, `select_multiple`, optional): Select the main deductions applied to the employee's earnings.
* **Net Pay** (`net_pay`, `text`, optional): Enter the net pay the employee received after taxes and deductions, if available.
* **Payment Method** (`payment_method`, `select_one`, optional): Select how the employee received this payment.
* **Pay Date** (`pay_date`, `date`, required): Select the date the earnings were paid.
* **Prepared By** (`prepared_by`, `text`, required): Enter the name of the HR or payroll staff member who prepared this overview.
* **Notes** (`notes`, `text`, optional): Add any notes about adjustments, corrections, or questions regarding this earnings overview.

## Tips

1. Pull the figures straight from your payroll system rather than typing them from memory.
2. Fill in the hours and overtime fields only for hourly employees, and leave them blank for salaried staff.
3. Note any adjustments in the notes field so reviewers know why the overview differs from the standard pay.

## Before publishing

This form summarizes employee earnings, which is sensitive financial and employment data, so access should be limited to staff who handle payroll. The totals are entered manually and are not calculated by the form, so confirm the gross and net figures against your payroll system before using them. This form is a review aid, not a substitute for your payroll system, tax filings, or wage-and-hour record keeping, and it is not legal or tax advice. Check that the deduction list matches what your organization actually withholds, and keep completed forms protected according to your retention rules for payroll records.
