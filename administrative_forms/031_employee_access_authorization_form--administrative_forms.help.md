# Employee Access Authorization Form - Help Guide

## Purpose
This form requests authorization for an employee to obtain access to facilities, systems, or data needed for their role. It is used by employees, managers, or HR to document who needs access, what is being requested, why it is needed, and for how long, so that approvers and IT or facilities staff can evaluate the request against least-privilege and security policies before granting access.

## How To Complete This Form
1. Enter the employee's full name, ID, job title, department, and the name of their direct manager or sponsor.
2. Select the type of access and the level required, then list the specific buildings, doors, systems, or applications in Specific Systems or Areas.
3. Choose the start date and, if the access is temporary, an end date. Leave the end date blank for ongoing access that will be reviewed periodically.
4. Provide a clear business reason explaining why the access is necessary for the employee's duties and submit for approval.

## Field-by-Field Explanation

* **Employee Full Name** (`employee_name`, text, required): The person who will receive the access.
* **Employee ID** (`employee_id`, text, required): Unique identifier for accurate provisioning.
* **Job Title** (`job_title`, text, required): Role that determines appropriate access scope.
* **Department** (`department`, text, required): Organizational unit accountable for the request.
* **Manager Name** (`manager_name`, text, required): Direct manager or sponsor who can confirm the need.
* **Access Type Requested** (`access_type`, select_multiple, required): Categories of access such as facility or system.
* **Access Level** (`access_level`, select_one, required): Privilege tier. Choose the lowest level that still allows the work to be done.
* **Specific Systems or Areas** (`systems_or_areas`, text, required): The exact resources needed — be specific rather than listing entire buildings or systems.
* **Access Start Date** (`start_date`, date, required): When access should become active.
* **Access End Date** (`end_date`, date, optional): When access should be revoked. Blank means ongoing until reviewed or revoked.
* **Business Reason for Access** (`reason_for_access`, text, required): Justification that approvers will use to evaluate risk and necessity.

## Tips
* Request the minimum access needed; overly broad requests are more likely to be returned for clarification.
* List systems or areas by their official names as they appear in your directory or badge system to avoid provisioning errors.
* If access involves sensitive data or regulated systems, be prepared to provide additional approvals or training completions outside this form.

## Before publishing
Connect this form to a documented approval and provisioning workflow — including manager approval, system-owner review, and periodic access recertification — and make clear that submitting the request does not itself grant access. This template does not itself enforce identity verification, least-privilege, or compliance with any security standard; your published process should describe how access is actually verified, provisioned, logged, and revoked. Limit visibility of access requests to approvers and administrators, require revocation when an employee changes roles or leaves, and retain authorization records according to your security policy. Do not collect passwords, tokens, or other credentials through this form.
