# Medical Leave Authorization

## Purpose
This form lets an employee request medical leave and authorize the employer to handle the request through HR. It is used by employees who need time away for a health condition, and by managers and HR to document dates, verify supporting certification, and plan coverage. The information collected supports leave tracking while limiting medical detail to what is needed for administration.

## How To Complete This Form
Enter your full name, employer or department, and the dates you will be away, then describe the general reason for leave without sharing a detailed diagnosis. Indicate whether a medical certification is attached and provide your treating physician's name and a contact reference for verification if required. Review your company's leave policy before submitting and attach supporting documentation separately through your HR portal.

## Field-by-Field Explanation
* **Employee Full Name** (`user`, text, required): Legal name as in HR records so the request matches payroll.
* **Reason for Leave** (`reason`, text, required): Short category of need such as medical procedure or recovery. Keep it brief and do not include sensitive diagnostic detail.
* **Medical Certification Attached?** (`medical_certification`, select_one, required): Whether you are attaching a provider note now, will send it later, or are exempt per policy.
* **Leave Start Date** (`start_date`, date, required): First day of absence.
* **Expected Return Date** (`end_date`, date, required): Planned return date; update HR if it changes.
* **Treating Physician Name** (`physician_name`, text, optional): Provider who can verify the need for leave if HR follows up. Required only if your employer asks for it.
* **Physician Contact or Signature Reference** (`physician_signature`, text, optional): A phone or file reference for verification. Do not upload a signature image through this text field — use the secure certification upload instead.
* **Employer or Department** (`company_name`, text, required): Helps route the request to the correct HR team or site.
* **Employee ID** (`employee_id`, text, optional): From your badge or HR system. Include if your organization uses it to match records.

## Before Publishing
Adapt this template to your jurisdiction's leave laws — such as FMLA in the US or equivalent local requirements — including whether a separate medical certification form is required and how that certification must be stored with restricted access. Do not require employees to disclose detailed diagnoses in this form, and set a clear process for handling medical information as confidential, with role-based access and retention limits. State plainly whether submission constitutes approval or merely a request pending HR review, and ensure employees can access leave policies and a contact for questions before they submit. This form does not provide medical or legal advice and does not guarantee approval.
