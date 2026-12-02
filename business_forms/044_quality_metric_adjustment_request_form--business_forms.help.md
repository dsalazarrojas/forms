# Quality Metric Adjustment Request — Help Guide

## Purpose
This form requests a documented correction to a quality metric that was reported incorrectly due to a data, calculation, or scope error. It is used by staff, analysts, and managers who own or report a metric and need a reviewed audit trail for the change. The request captures who is asking, which metric and period are affected, current and corrected values, and the evidence behind the correction.

## How To Complete This Form
1. Enter your name, email, department, and submission date.
2. Identify the metric — name, type, reporting period, current value, requested adjusted value, and adjustment type.
3. Explain the reason, reference supporting evidence reviewers can verify, name a reviewer if known, set urgency, and confirm the acknowledgment before submitting.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Submitter accountable for accuracy.
* **Requester Email** (`requester_email`, email, required): Decision notification address.
* **Department or Team** (`requester_department`, text, required): Owning unit for the metric.
* **Submission Date** (`submission_date`, date, required): Request date.
* **Metric Name** (`metric_name`, text, required): Name as shown in the dashboard or report.
* **Metric Type** (`metric_type`, select_one, required): Quality domain.
* **Reporting Period** (`reporting_period`, text, required): Period impacted.
* **Current Metric Value** (`current_metric_value`, number, required): Existing reported value.
* **Requested Adjusted Value** (`requested_adjusted_value`, number, required): Proposed corrected value.
* **Adjustment Type** (`adjustment_type`, select_one, required): Category of error.
* **Reason for Adjustment** (`reason_for_adjustment`, note, required): Specific explanation and verification method.
* **Supporting Evidence Reference** (`supporting_evidence`, text, required): Where reviewers can verify — ticket, export, or file path.
* **Reviewer or Manager Name** (`reviewer_name`, text, optional): Intended reviewer.
* **Urgency** (`urgency`, select_one, required): Timing of the needed correction.
* **Acknowledgment** (`acknowledgment`, select_one, required): Attests information is accurate.

## Before publishing

Route this form to your quality governance or data steward workflow and align urgency levels with your reporting calendar and any regulatory deadlines. This request is for internal correction and audit-trailing only; it does not by itself validate the new value or guarantee acceptance, and reviewers must independently verify evidence before updating any system of record. Do not paste protected health information, personal data, or full patient identifiers into the form — reference evidence by ID or secure location and restrict access to approved reviewers with retention per your compliance policy.

