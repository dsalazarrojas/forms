# Absence Reporting Form - Help Guide
## Purpose
This form is used by employees to report an absence from work to their employer. It captures who is absent, the period of the absence, the general reason for it, whether the absence is related to a work incident, and how the employee's work will be covered. Managers and the HR or people team use the submitted reports to track attendance, coordinate coverage, and respond to any workplace-incident follow-up.

## How To Complete This Form
To complete this form:

1. **Employee Details**: Enter your name, work email, employee ID, department, and the name of your direct manager or supervisor.
2. **Absence Information**: Enter today's date, the first day of your absence, and your expected return date if you know it. Select the category of absence, give a brief description, and say whether the absence is work-related and whether medical attention was required.
3. **Work Coverage**: Indicate whether coverage has been arranged, name the person covering your duties if applicable, and list any pending deadlines affected by your absence.
4. Add any additional notes, then submit.

## Field-by-Field Explanation

* **Employee Full Name** (`employee_name`, text, required): Your full name as it appears on your employee records.
* **Employee Email Address** (`employee_email`, email, required): Your work email address.
* **Employee ID** (`employee_id`, text, required): Your employee identification number.
* **Department** (`department`, text, required): The department or team you work in.
* **Direct Manager or Supervisor** (`manager_name`, text, required): The name of your direct manager or supervisor.
* **Date This Report Is Being Submitted** (`report_date`, date, required): Today's date.
* **First Day of Absence** (`absence_start_date`, date, required): The date your absence began.
* **Expected Return Date** (`absence_end_date`, date, optional): The date you expect to return, if you know it. Leave blank if unknown.
* **Category of Absence** (`absence_category`, select_one, required): The main reason for your absence.
* **Brief Description of the Absence Reason** (`absence_description`, text, required): A short explanation, limited to the details needed to support your absence request.
* **Is This Absence Related to a Work Incident** (`is_work_related`, select_one, required): Whether the absence stems from an incident at work.
* **Was Medical Attention Required** (`medical_attention_required`, select_one, required): Whether you needed medical attention for this absence.
* **Has Work Coverage Been Arranged** (`coverage_arranged`, select_one, required): Whether someone will cover your duties.
* **Name of Person Covering Duties** (`coverage_person_name`, text, optional): The name of the person covering your duties, if applicable.
* **Pending Deadlines Affected by This Absence** (`pending_deadlines`, text, optional): A description of any urgent work items affected by your absence.
* **Additional Notes** (`additional_notes`, text, optional): Any other information you want to share about the absence.

## Before publishing

- This form collects absence and health-related information that is personal and confidential. Share reports only with the people who need them to manage attendance and coverage, and do not publish individual absence details.
- Ask only for the description details needed to process the absence; employees should not be required to provide a specific medical diagnosis, and medical information must be handled in line with company policy and applicable privacy law.
- Completing this form does not by itself approve leave or establish eligibility under any specific law (for example FMLA or local workers' compensation rules). Route work-related incidents and medical absences to the correct internal process for review.
- If absence reporting is subject to a legal deadline in your jurisdiction, confirm that the form is submitted within the required window.