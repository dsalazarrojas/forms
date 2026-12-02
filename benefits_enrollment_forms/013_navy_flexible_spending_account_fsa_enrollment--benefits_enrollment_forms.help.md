# Navy Flexible Spending Account Enrollment - Help Guide

## Purpose

This form collects enrollments for the Navy Flexible Spending Account (FSA) program, which lets eligible service members and civilian employees set aside pre-tax dollars for health care or dependent care expenses. It is used during open season or after a qualifying life event to elect an annual contribution for the upcoming plan year. The form gathers identity, eligibility, election amount, and timing details so the benefits office can process the payroll deduction correctly.

## How To Complete This Form

1. Enter your full name, DoD or employee ID (last four digits if your command prefers), email, and optional phone so the benefits coordinator can identify your record and confirm enrollment.
2. Select your duty or employment status and the FSA type you want — health care, dependent care, or both — then choose the plan year you are enrolling for.
3. Enter the total annual amount you want to contribute within current IRS limits and the number of pay periods over which it should be spread, so the per-paycheck deduction can be calculated.
4. Provide the coverage start date and the reason you are enrolling now, such as open season or a qualifying life event, and choose how you want reimbursements delivered.
5. Read the acknowledgment about the use-it-or-lose-it rule and the restriction on mid-year changes, confirm your understanding, add any notes, and submit.

## Field-by-Field Explanation

* **Full Name** (`enrollee_full_name`, text, required): Legal name from your personnel record.
* **DoD ID or Employee ID** (`dod_id_or_employee_id`, text, required): Identifier the benefits office uses to locate your account. Use the portion your command instructs and avoid entering a full Social Security number in this field.
* **Contact Email** (`contact_email`, email, required): For confirmation and plan notices.
* **Contact Phone** (`contact_phone`, text, optional): For follow-up if there is a question about your election.
* **Duty or Employment Status** (`duty_status`, select_one, required): Determines eligibility for specific FSA types.
* **FSA Type** (`fsa_type`, select_one, required): Health care, dependent care, or both. Each has different eligible expenses.
* **Plan Year** (`plan_year`, select_one, required): The benefit year your election applies to.
* **Annual Election Amount** (`annual_election_amount`, number, required): Total pre-tax contribution for the year. Check the current IRS cap before entering an amount.
* **Number of Pay Periods** (`pay_periods`, number, required): How many paychecks will carry the deduction, for example 12 monthly or 26 biweekly.
* **Coverage Start Date** (`coverage_start_date`, date, required): First day of coverage under the elected plan year.
* **Enrollment Reason** (`qualifying_event`, select_one, required): Whether this is open-season, new-hire, or life-event enrollment.
* **Reimbursement Preference** (`direct_deposit_preference`, select_one, optional): How you want approved claims reimbursed.
* **Acknowledgment** (`acknowledgment`, select_one, required): Confirms you understand that unused funds may be forfeited under IRS rules except for any carryover or grace period your plan allows, and that elections are locked after the window unless you have a qualifying event.
* **Additional Information** (`additional_notes`, note, optional): Space for context such as a life-event date or coordination with a spouse's FSA.

## Before publishing

This form collects an election request, not a final plan determination; eligibility, contribution limits, eligible expenses, carryover or grace-period amounts, and deadlines are set by the governing plan documents and current IRS rules, not by the form itself. Do not use this form to collect full Social Security numbers, banking account numbers, or medical details — route reimbursements and claims documentation through the official FSA administrator's secure portal and retain enrollment records per Navy and federal records schedules. Verify the displayed plan-year labels, IRS maximums, and employment-status eligibility against your current benefits guidance before publishing, and provide a link to the official FSA plan summary and to the office that handles qualifying life events. Elections submitted after the published cutoff, or changes without a documented qualifying event, will not be processed.
