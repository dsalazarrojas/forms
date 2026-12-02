# Data Access Monitoring Log - Help Guide

## Purpose
This log helps IT administrators and data owners track who requested access to sensitive systems or datasets, when and where the access occurred, and whether it was approved. It is used by supervisors, compliance staff, and system administrators to maintain an auditable record of data access for routine reviews and incident follow-up. Each submission captures the requester, data classification, justification, and reviewer decision in one place.

## How To Complete This Form
Start with the requester name, desired access level, and the date and time of access. Classify the data and indicate the method and location of access so reviewers can assess risk. Write a short business justification, then route to the reviewer and approver; record the final decision before filing.

## Field-by-Field Explanation
* **Requested By** (`user_request`, text, required): Person who needs access. Enter full name and username if applicable (e.g., "Jane Doe — jdoe").
* **Access Level Requested** (`access_level`, select_one, required): Choose View Only for read-only, Standard for normal user rights, Elevated for privileged access, or Administrator for full control.
* **Access Date** (`access_date`, date, required): Calendar date of the access event or requested start date.
* **Access Time** (`access_time`, time, optional): Local time of access; leave blank for future-dated requests.
* **Data Classification** (`data_classification`, select_multiple, required): Check all that apply — Public, Internal, Confidential, or Restricted — based on your data policy.
* **Access Method** (`access_method`, select_one, required): Select On-Site Terminal, VPN/Remote, API/System Account, or Cloud Console.
* **Access Location** (`access_location`, select_one, optional): Where access occurred, such as Headquarters, Remote Office, Data Center, or Cloud Environment.
* **Business Justification** (`access_justification`, text, required): One to two sentences explaining the work that requires access (e.g., "Quarterly audit of billing records").
* **Reviewed By** (`access_reviewed_by`, text, optional): Supervisor or data owner who evaluated the request.
* **Approved By** (`access_approved_by`, text, optional): Authorizing manager who gave final approval.
* **Access Decision** (`access_decision`, select_one, required): Approved, Approved with Conditions, Denied, or Pending Review.

## Before Publishing
This form creates an internal audit trail but does not by itself satisfy privacy, security, or regulatory compliance (such as HIPAA, SOX, or GDPR). Customize the access levels, classifications, and decision options to match your organization's data-governance policy, and store completed logs in a restricted, retention-controlled location with access limited to authorized reviewers. Have legal or IT security confirm retention periods and who may approve Restricted data before you publish.
