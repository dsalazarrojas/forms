# Employee Clearance Form - Help Guide

## Purpose
This form documents that a departing or transferring employee has returned property and settled obligations before their last day. It is used by HR, the employee, their manager, and clearance desk officers across IT, facilities, finance, and records. The form captures identity, timing, which department sign-offs are complete, and any remaining exceptions in one auditable record.

## How To Complete This Form
Enter the employee name, ID, department, title, and manager name, then record the last working day and the clearance reason. Mark each department clearance as it is obtained rather than all at once, note background and health clearance status where applicable, and select the security access level to be revoked. Add notes for any pending handovers and have HR confirm the final completion date.

## Field-by-Field Explanation
* **Employee Full Name** (`employee_name`, text, required): Name exactly as in HR records for filing.
* **Employee ID** (`employee_id`, text, required): Payroll or staff number to avoid confusion between similar names.
* **Department** (`department`, text, required): Unit the employee is leaving.
* **Job Title** (`job_title`, text, optional): Current title; helps facilities and IT verify the correct equipment and access.
* **Manager Name** (`manager_name`, text, required): Direct supervisor who verifies handover and return of team property.
* **Last Working Day** (`last_working_day`, date, required): Final scheduled day — drives cutoff for systems and payroll.
* **Clearance Type** (`clearance_type`, select one, required): Reason for clearance — resignation, contract end, transfer, retirement, or termination — since workflow differs.
* **Department Clearances Obtained** (`department_clearances`, select multiple, optional): Check IT, badge and keys, library, finance, HR interview, and facilities as each signs off.
* **Background Check Status** (`background_check_status`, select one, optional): Latest verification status for roles that require it; choose Not Required if inapplicable.
* **Health Clearance Date** (`health_clearance_date`, date, optional): Occupational health sign-off date for roles with clinical or safety requirements.
* **Security Access Level To Be Revoked** (`security_clearance_level`, select one, optional): Highest access held so IT knows what to revoke — not the outcome of a security adjudication.
* **Clearance Notes** (`clearance_notes`, text, optional): Outstanding items, asset tags, or knowledge-transfer notes.
* **Clearance Completion Date** (`clearance_date`, date, optional): When the last department signed — leave blank until fully cleared.
* **HR Officer Name** (`hr_officer_name`, text, optional): HR staff providing final confirmation for the personnel file.

## Before publishing
This form records administrative clearance only and does not itself grant, deny, or confer any government security clearance or legal eligibility — remove any language suggesting regulatory determination. Customize the department checklist to your organization, add your privacy notice for handling personal data, and store completed clearances in the HR system with role-based access rather than shared drives. Require original sign-offs instead of bulk Yes ticks, and align revocation timing with your IT security policy. For involuntary separations, involve HR and legal before communicating outcomes via this form.

## Tips
* Complete clearances in order — IT and facilities last — so equipment is not recalled before knowledge transfer finishes.
* Keep notes factual and specific; attach asset receipts rather than relying on memory.
