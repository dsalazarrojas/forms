# Unpaid Leave Request Form - Help Guide
## Purpose
The Unpaid Leave Request Form is used by employees to formally request time away from work that will not be paid. It collects who is requesting leave, the department and manager, the requested dates and duration, the reason category, a brief explanation, how work will be covered, and an acknowledgment of unpaid-leave terms. Managers and HR use it to review eligibility, ensure coverage, and document the decision.

## How To Complete This Form
1. Enter your name, employee ID, department, and your manager's name and email.
2. Select the start and end dates and enter the total working days requested.
3. Choose the reason for leave and add brief additional details without including sensitive medical information.
4. Describe your work coverage plan, provide an optional contact for urgent matters during leave, confirm the acknowledgment, and submit.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): Full name as in HR records.
* **Employee ID** (`employee_id`, text, required): Badge or payroll ID.
* **Department** (`department`, text, required): Your team or unit.
* **Manager Name** (`manager_name`, text, required): Direct supervisor reviewing the request.
* **Manager Email** (`manager_email`, email, optional): For approval routing.
* **Leave Start Date** (`start_date`, date, required): First day of leave.
* **Leave End Date** (`end_date`, date, required): Last day of leave, inclusive.
* **Total Working Days Requested** (`total_days`, number, optional): Workdays only, excluding weekends/holidays.
* **Reason for Leave** (`leave_reason`, select_one, required): Personal/Family, Education/Training, Medical (Self), Care for Family, or Other.
* **Additional Details** (`reason_details`, text, optional): Context the manager needs; keep health information minimal.
* **Work Coverage Plan** (`coverage_plan`, text, optional): Handover or coverage arrangement.
* **Contact During Leave** (`contact_during_leave`, text, optional): Optional phone or email for urgent contact.
* **Acknowledgment** (`acknowledgment`, select_one, required): Confirm understanding that leave is unpaid and subject to policy.

## Tips
* Submit as early as your policy requires so coverage can be arranged before approval.
* Do not attach medical certificates or detailed health information to this request; HR will request documentation separately if needed.
* Check your leave balance and policy on benefits continuation during unpaid leave before submitting.

## Before publishing
This form is a request, not a grant of leave — state that approval is subject to manager and HR review per your leave policy and local employment law. Do not use this form to collect medical diagnoses or detailed health records; keep reason categories general and route any medical documentation through a confidential, authorized channel. Limit access to submissions to the employee, their manager, and HR, apply your retention schedule, and ensure decisions are communicated in writing. Configure required fields to match your actual policy (e.g., whether manager email or total days is mandatory for your workflow).
