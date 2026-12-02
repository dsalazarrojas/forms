# Electronic Signature Tool Access Request - Help Guide

## Purpose
This form requests authorized access to an electronic signature platform for sending, signing, or administering documents. It is used by employees who need to work with e-signatures and by IT or compliance teams who provision and audit that access. The form captures identity, business need, and manager approval so access can be granted at the right permission level.

## How To Complete This Form
1. Enter your name, work email, department, and job role so the access team can verify your identity.
2. Select the signature tool you need and the minimum access level required for your duties.
3. Describe the business justification, provide the requested start date if time-sensitive, and enter your approving manager's name and email. Confirm the policy acknowledgment and submit for review.

## Field-by-Field Explanation
* **Requester Name** (`requester_name`, text, required): Employee requesting access.
* **Work Email** (`email`, email, required): Where provisioning confirmation will be sent.
* **Department** (`department`, text, required): Requesting business unit.
* **Job Role** (`role`, select_one, required): Determines default permission mapping.
* **Signature Tool Requested** (`tool_name`, select_one, required): Platform you need access to.
* **Access Level Needed** (`access_level`, select_one, required): Least-privilege level that still lets you do your job.
* **Business Justification** (`business_justification`, text, required): Why access is needed and what document types you will handle.
* **Requested Start Date** (`requested_start_date`, date, optional): Target activation date.
* **Approving Manager Name** (`manager_name`, text, required): Authorizing manager.
* **Approving Manager Email** (`manager_email`, email, required): Used to route the approval.
* **Policy Acknowledgment** (`acknowledgment`, select_one, required): Confirmation to follow e-signature and data handling rules.

## Tips
* Request the lowest access level that covers your work — broader permissions require stronger justification and slower review.
* If you select Other for the tool, name the specific product in the justification field.

## Before publishing
Map each access level to your identity provider and audit log configuration before using this form in production, and ensure approvals are routed and recorded — do not auto-provision on submission. This form does not confer legal authority to sign on behalf of the organization; signing authority is governed by your delegation and authorization policies. Customize tool names to the platforms you actually support and handle the submitted data under your access-management and privacy policies.
