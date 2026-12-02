# Industrial Hazard Control Report - Help Guide

## Purpose
This form is used by employees to report workplace hazards that need to be addressed before they cause an accident or injury. It captures who found the hazard, where it is, how severe it is, and the actions already taken, so safety staff can review, approve, and track the problem until it is resolved. The report also records the follow-up work downstream right on the same form, keeping an audit trail in one place.

## How To Complete This Form
1. Fill in your company, the hazard location, and your job title.
2. Rate the hazard severity, note the date you identified it and the date you are filing the report.
3. Select the hazard type and describe the hazard and the immediate action you took.
4. Choose a prevention method and add any extra preventive measures.
5. Enter your name as submitter. Once reviewed and approved, update status, follow-up details, and assignment fields as the hazard is closed.

## Field-by-Field Explanation
* **Company Name** (`company_name`, `text`, required): The company or site where the hazard is located.
* **Location** (`location`, `text`, required): The specific area - building, floor, department, or machine.
* **Reporter Job Title** (`job_title`, `text`, optional): Your position so safety staff can reach you.
* **Hazard ID (if assigned)** (`hazard_id`, `text`, optional): Leave blank unless the site already has a tracking number.
* **Hazard Severity** (`hazard_level`, `select_one`, required): Low, Moderate, High, or Critical - your best assessment.
* **Date Identified** (`date_identified`, `date`, required): When the hazard was first noticed.
* **Date Reported** (`date_reported`, `date`, required): When this report is being filed.
* **Hazard Type** (`hazard_type`, `select_one`, required): Fire, Chemical, Physical, Biological, or Electrical.
* **Hazard Description** (`hazard_description`, `text`, required): What and where the hazard is, and why it is dangerous.
* **Immediate Action Taken** (`immediate_action_taken`, `text`, required): Anything done right away to reduce the risk.
* **Prevention Method** (`prevention_method`, `select_one`, required): The main method to prevent recurrence.
* **Additional Preventive Measures** (`preventive_measures`, `text`, optional): Extra steps beyond the main prevention method.
* **Additional Notes** (`notes`, `text`, optional): Anything else to pass to safety staff.
* **Submitter Name** (`submitter`, `text`, required): Who filed the report.
* **Reviewer Name** (`reviewer`, `text`, optional): Who reviewed the report (typically a supervisor).
* **Approver Name** (`approver`, `text`, optional): Who approved the corrective action.
* **Approved Date** (`approved_date`, `date`, optional): When the corrective action was approved.
* **Completed Date** (`completed_date`, `date`, optional): When all corrective actions were finished.
* **Report Status** (`status`, `select_one`, required): Open, In progress, Resolved, Duplicate, or Closed.
* **Follow-up Action** (`follow_up`, `text`, optional): The next steps that still need to happen.
* **Follow-up Date** (`follow_up_date`, `date`, optional): Target date for the next follow-up.
* **Follow-up Status** (`follow_up_status`, `select_one`, optional): State of the follow-up action specifically.
* **Assigned To** (`assigned_to`, `text`, optional): Person responsible for resolving the hazard.

## Before Publishing
This form supports internal hazard tracking; it does not itself satisfy any specific workplace health and safety regulation, and reporting to regulatory authorities may have separate legal requirements in your jurisdiction. Confirm your company's incident reporting procedure so this form is routed to the right team and responsibilities (submit, review, approve) are assigned. Keep the severity scale defined so reporters use it consistently. Decide who updates the status and follow-up fields, and state your document retention policy for health and safety records. This form collects personal contact details, so store it per your company's privacy rules.