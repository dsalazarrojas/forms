# Data Integrity Validation Request — Help Guide

## Purpose
This form lets any employee or data steward request a formal check that a dataset, report, or system still holds accurate and complete information. It is used by operations, finance, compliance, and IT teams before audits, migrations, or month-end closes. The request captures who is asking, which data is in scope, what kinds of integrity checks are needed, and when results are due so the data team can prioritize and document the review.

## How To Complete This Form
1. Enter your name, work email, department, and optional phone number.
2. Identify the dataset or system by name and where it lives.
3. Choose the primary validation type and the specific checks you want.
4. Set the date range and estimated record count to define scope.
5. Select a priority level and explain the business justification; add any ticket or reference link.

## Field-by-Field Explanation

* **Requester Full Name** (`requester_name`, text, required): Person accountable for this request.
* **Requester Email** (`requester_email`, email, required): Where the validation report will be delivered.
* **Department or Business Unit** (`requester_department`, text, required): Helps route to the right data owner.
* **Phone Number** (`requester_phone`, text, optional): For clarification if scope is unclear.
* **Dataset or System Name** (`dataset_system_name`, text, required): Specific table, file, or application.
* **Data Source Location** (`data_source_location`, text, required): Schema, path, or environment (e.g., prod warehouse `sales.orders`).
* **Primary Validation Type** (`validation_type`, select_one, required): High-level purpose; choose Full Suite if unsure.
* **Data Date Range Start / End** (`date_range_start`, `date_range_end`, date, required): Bounds the check; use the same day for a point-in-time snapshot.
* **Estimated Record Count** (`estimated_record_count`, number, optional): Lets the team estimate effort.
* **Specific Checks Requested** (`checks_requested`, select_multiple, required): Concrete tests you expect; pick at least one.
* **Priority and Due Date** (`priority`, select_one, required): Select Urgent only with a business reason in the next field.
* **Business Justification** (`business_justification`, note, required): One to two sentences on why integrity matters here (e.g., upcoming audit).
* **Reference Ticket or Supporting Details** (`supporting_reference`, text, optional): Link to Jira, audit plan, or prior incident.

## Before publishing

Tailor the validation types and check options to the approval workflow you actually support, and connect Priority choices to your published SLAs so expectations are enforceable. Do not imply this request alone certifies regulatory compliance (for example SOX, GDPR, or HIPAA) or guarantees that data is error-free — results are point-in-time findings, not a legal attestation. Route completed requests to a named data owner and retain them per your record-retention policy; avoid asking requesters to paste sensitive personal or customer data into the justification field, and instead reference the data by location.

