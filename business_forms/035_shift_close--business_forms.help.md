# Shift Close Report Form - Help Guide
## Purpose
This form is used by store staff at the end of a shift to hand off a summary to the next team and to management. It is completed by the employee closing the register or the shift lead. The form captures where and when the shift occurred, who closed it, sales and refund totals, inventory observations, and any incidents or follow-up needed.

## How To Complete This Form
1. Enter the store name, your name and ID, and the date and times of the shift.
2. Record the total sales and any refunds, then add inventory notes and general shift notes before submitting.

## Field-by-Field Explanation
* **Store or Location Name** (`store_name`, text, required): The branch or store where the shift took place.
* **Closing Employee Name** (`employee_name`, text, required): The person submitting this close report.
* **Employee ID** (`employee_id`, text, optional): Your staff identification number for payroll and audit matching.
* **Shift Date** (`shift_date`, date, required): The calendar date of the shift.
* **Shift Start Time** (`shift_start_time`, time, optional): When your shift began.
* **Shift End Time** (`shift_end_time`, time, optional): When your shift ended.
* **Total Sales** (`total_sales`, number, required): The total sales recorded during this shift. Use the register or POS total.
* **Total Refunds Issued** (`total_refunds`, number, optional): The sum of refunds processed. Enter 0 if none.
* **Inventory Notes** (`inventory_notes`, text, optional): Stock issues, deliveries, shortages, or reorders the next shift should know about.
* **Shift Notes** (`shift_notes`, text, optional): Incidents, customer issues, equipment problems, or other handover items.

## Before publishing
Align the money fields with your actual POS workflow — confirm whether totals include tax, discounts, and cash vs. card breakdowns, and whether staff should attach a register tape or screenshot. Restrict access to shift close submissions to managers and limit who can edit totals after submission; keep an immutable log if figures are tied to reconciliation. Add guidance on what counts as an inventory discrepancy versus a normal variance, and tell staff where to report urgent loss or safety events outside this form.
