# Corporate Finance System Access Request - Help Guide

## Purpose

This form lets employees request access to corporate finance systems such as ERP, budgeting, or reporting platforms. It is used by the requester to specify which system and access level they need and by managers and IT to approve, provision, and audit that access.

## How To Complete This Form

1. Enter your name, work email, department, and your manager's email for approval routing.
2. Specify the system name, system type, and the minimum access level required for your role.
3. Provide a business justification and your requested start date, then add any existing username or notes before submitting.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): Your legal first name as in the employee directory.
* **Last Name** (`last_name`, text, required): Your legal last name.
* **Work Email** (`email`, email, required): Corporate email where provisioning updates will be sent.
* **Department** (`department`, text, required): Your department or business unit.
* **Manager Email** (`manager_email`, email, required): Supervisor's corporate email who will approve the request.
* **System Name** (`system_name`, text, required): The specific finance system you need access to.
* **System Type** (`system_type`, select one, required): ERP, Budgeting and Forecasting, Financial Reporting, Treasury/Cash Management, or Other.
* **Requested Access Level** (`access_level`, select one, required): Read Only, Standard User, Power User/Approver, or Administrator — request the least privilege needed.
* **Business Justification** (`business_justification`, note, required): Why the access is needed and what duties require it.
* **Requested Start Date** (`requested_start_date`, date, required): Date access should become active.
* **Existing Username** (`account_username`, text, optional): Current username in that system, if any.
* **Additional Notes** (`notes`, note, optional): Anything else the approver or IT should know.

## Before Publishing

Never collect passwords, security question answers, or other authentication secrets through this form — credentials must be provisioned through your identity provider or IT service desk. Route submissions to a manager approval workflow and log approvals for audit; align access levels with your role matrix and least-privilege policy. Restrict who can view submissions, retain them per your information security policy, and revoke or review access on role changes or termination. This form is an access request, not an automatic entitlement — provisioning is subject to review and may require additional training or segregation-of-duties checks.
