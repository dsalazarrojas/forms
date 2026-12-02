# Cashier Shift Handoff Form - Help Guide

## Purpose

This form documents the transfer of a cash register and its cash between two cashiers at the end of one shift and the start of the next. The outgoing cashier records shift information, the cash count, and the state of the register, and the incoming cashier verifies it before taking over. It creates a written record of who handled the drawer, what the expected and actual balances were, and any discrepancies, so cash handling stays accountable.

## How To Complete This Form

1. The outgoing cashier fills in the shift information and both cashier names, then verifies the cash count before leaving.
2. The incoming cashier should physically count the drawer and confirm the actual balance rather than trusting the register total.
3. If the expected and actual balances differ, record the exact variance and explain it in the notes field.
4. Note any register or equipment problems so they get fixed before they affect the next shift.

## Field-by-Field Explanation

* **Handoff Date** (`handoff_date`, `date`, required)
	+ The date the shift handoff takes place, in MM/DD/YYYY format.
* **Business Location** (`business_location`, `text`, required)
	+ Store, branch, or location name.
* **Cash Register Number** (`register_number`, `text`, required)
	+ Number or ID printed on the cash register.
* **Outgoing Cashier Name** (`outgoing_cashier_name`, `text`, required)
	+ Full name of the cashier completing the shift.
* **Shift Start Time** (`shift_start_time`, `time`, required)
	+ When the outgoing cashier's shift began, in HH:MM AM/PM format.
* **Shift End Time** (`shift_end_time`, `time`, required)
	+ When the outgoing cashier's shift ended, in HH:MM AM/PM format.
* **Incoming Cashier Name** (`incoming_cashier_name`, `text`, required)
	+ Full name of the cashier taking over the shift.
* **Opening Balance** (`opening_balance`, `number`, required)
	+ Cash in the drawer at the start of the shift.
* **Total Sales for Shift** (`total_sales`, `number`, required)
	+ Total sales recorded on the register for this shift.
* **Returns or Refunds** (`returns_refunds`, `number`, optional)
	+ Total value of returns and refunds processed this shift.
* **Cash Drops or Deposits** (`cash_drops`, `number`, optional)
	+ Total cash removed as drops or deposits during the shift.
* **Expected Closing Balance** (`expected_closing_balance`, `number`, required)
	+ What the register should contain, calculated from the transactions above.
* **Actual Closing Balance** (`actual_closing_balance`, `number`, required)
	+ The physical count of the cash in the drawer at handoff.
* **Cash Variance or Discrepancy** (`cash_variance`, `number`, required)
	+ Expected closing balance minus actual closing balance.
* **Explanation of Any Variance** (`variance_explanation`, `text`, optional)
	+ If the variance is not zero, explain what happened.
* **Cash Register Status** (`register_status`, `select_one`, required)
	+ Report the working condition of the register, from good working order to malfunctioning.
* **Any Equipment Issues to Report?** (`equipment_issues`, `text`, optional)
	+ Describe any malfunction or damage in detail.
* **General Shift Notes or Comments** (`shift_notes`, `text`, optional)
	+ Important information for the next cashier, such as customer issues or pending tasks.

## Before Publishing

* Cash figures are sensitive — keep completed handoff forms accessible only to managers and the cashiers involved, and retain them for the period your accounting or audit process requires.
* Both cashiers should verify the count together if possible; a form filled in by only one person provides weaker protection if a discrepancy is later disputed.
* This form records the handoff, but it is not an audit or an official financial statement. Do not present it as such, and make sure any significant variance still goes through your normal reporting and approval process.
* Decide who reviews variances before publishing — unexplained discrepancies should not sit unreviewed until the next shift.

Tips:

* Physically count the drawer; do not rely only on the register total.
* If there is a variance, enter the exact number and give a clear explanation.
* Note equipment problems in detail so maintenance can act on them.
