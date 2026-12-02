# System Update Request Form - Help Guide

## Purpose
This form lets employees and department leads request scheduled updates to agency or company systems. It is used by IT operations to triage and schedule software, hardware, network, and security patch work. Each submission collects the requester identity, the scope of the update, timing and urgency, and the business reason so IT can prioritize without guessing.

## How To Complete This Form
1. Enter your full name, user ID if you have one, and select your department/role.
2. Choose the update type(s) and describe what needs to change and why.
3. Fill in the current software version or affected hardware/system only when relevant.
4. Pick the requested date, priority, and leave the status as Pending Review. Add your contact email and any ticket numbers in Additional Comments.

## Field-by-Field Explanation
* **User ID** (`user_id`, text, optional): Your employee or system account ID, e.g. EMP-00482. Leave blank if you do not have one.
* **Full Name** (`name`, text, required): Your name as it appears in the directory so IT can confirm the requester.
* **Department / Role** (`role`, select_one, required): Choose the department submitting the request — IT Department, HR, Administration, Operations, or Other.
* **Update Type** (`update_type`, select_multiple, required): Select all that apply: Software, Hardware, Network, or Security Patch.
* **Update Description** (`description`, text, required): A concise description of the change and the reason. Example: "Upgrade finance workstation browsers for compatibility with new payroll portal."
* **Current Software Version** (`software_version`, text, optional): The version you are running today, e.g. v4.2.1. Leave blank for non-software requests.
* **Affected System or Hardware** (`hardware_type`, text, optional): The device or system affected, e.g. "Printer Floor 3" or "Server SRV-02."
* **Requested Update Date** (`update_date`, date, required): Your preferred date for the work. IT may propose an alternative window.
* **Current Request Status** (`status`, select_one, required): Leave as Pending Review. Approvers change this to Approved — Scheduled, Approved — Completed, or Denied — See Comments.
* **Priority** (`priority`, select_one, required): Low, Medium, High, or Critical — System Down. Choose the urgency for your operations.
* **Business Justification** (`notes`, text, optional): What this fixes or enables, including any deadline, security advisory, or compliance driver.
* **Additional Comments** (`comments`, text, optional): Related ticket numbers, maintenance windows, or other context for IT.
* **Contact Email** (`email`, email, required): Your work email for follow-up.
* **Contact Phone** (`phone`, text, optional): Best daytime phone number if IT needs to clarify quickly.

## Tips
* Be specific in the description — "update server" delays triage. Name the system, version, and desired outcome.
* Security patches should be marked High or Critical and include the advisory or CVE in the justification.
* Do not include passwords or private keys in this form; share credentials only through your organization's approved method.

## Before Publishing
* **Workflow, not approval on submission:** This form records a request — it does not authorize the change itself. Route submissions through your existing change-management approval (IT lead or change board) before scheduling any work. The status field is a communication aid, not a formal sign-off.
* **Scheduling and downtime:** Make clear who proposes the maintenance window, who notifies affected users, and what the rollback plan is. The requested date is a preference, not a reservation.
* **Access and privacy:** Limit access to IT and approvers; contact details and system identifiers are operational data — do not publish responses publicly and retain them per your organization's IT record policy.
* **No compliance guarantee:** Using this form does not by itself satisfy any regulatory, security, or contractual change-control requirement. Pair it with your documented change and audit procedures.
