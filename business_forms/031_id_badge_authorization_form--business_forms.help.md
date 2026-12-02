# ID Badge Authorization Form - Help Guide

## Purpose

This form requests authorization to issue a company ID badge that grants physical access to facilities. It is used by managers or security staff to document who is receiving a badge, what level of access the badge provides, and who approved it. It collects employee identity, role, badge type, validity dates, and authorizer confirmation.

## How To Complete This Form

Enter the employee's full name, ID, department, and job title exactly as they should appear on the badge, then select the badge type and any color/access indicator your site uses. Provide the issue and expiration dates, confirm the photo arrangement, and have the authorizing manager enter their name and signature acknowledgment. Use the notes field only for specific restrictions such as buildings, floors, or time-limited access.

## Field-by-Field Explanation

* **Employee Full Name** (`employee_name`, text, required): Legal name to be printed on the badge.
* **Employee ID** (`employee_id`, text, required): Company employee identifier; allows security to link the badge to HR records.
* **Department** (`department`, select_one, required): Employee's current department for access grouping.
* **Job Title** (`job_title`, text, required): Role as it should appear on the badge and in access logs.
* **Badge Type** (`badge_type`, select_one, required): Level of access — Standard, Temporary/Visitor, Contractor, or Management/All-Access.
* **Badge Color or Access Level Indicator** (`badge_color`, select_one, optional): Color band if your site uses visual access tiers; choose No color coding if not applicable.
* **Issue Date** (`issue_date`, date, required): When the badge becomes active.
* **Expiration Date** (`expiration_date`, date, required): When access should end; align with employment, contract, or visitor policy.
* **Badge Number** (`badge_number`, text, optional): Pre-assigned number if applicable; otherwise left blank for system assignment.
* **Photo for Badge** (`employee_photo`, select_one, required): Confirm whether a photo is already on file or will be taken at issuance.
* **Authorized By Name** (`authorized_by_name`, text, required): Printed name of the person approving the badge.
* **Authorizer Signature** (`authorized_by_signature`, text, required): Typed acknowledgment of approval; collect a wet signature at pickup if your policy requires it.
* **Additional Notes** (`additional_notes`, text, optional): Any extra restrictions or instructions, such as building or time limits.

## Before Publishing

This form creates a record of authorization but does not itself grant compliant physical security or employment verification. Verify the requester's identity before issuing a badge, apply your organization's least-privilege access principle, and confirm that the authorizer has actual authority to approve that badge type. Set expiration dates according to policy for employees, contractors, and visitors, and define a return-or-deactivation process for lost, stolen, or terminated badges. The typed-signature field is an acknowledgment within this system; it is not a legal digital signature unless you add an e-signature solution. Store badge data securely and limit access to security and HR personnel.
