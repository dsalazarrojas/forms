# Medication Batch Validation Form - Help Guide

## Purpose
This form records the validation of a medication batch by a pharmacist or qualified designee in a hospital or pharmacy setting. It captures the batch identity, medication, dates, quantity, validation outcome, and verifier details so that quality-control and traceability requirements are met. The form is an internal quality record, not a release authorization on its own.

## How To Complete This Form
1. Enter the batch or lot number and medication name exactly as they appear on labeling.
2. Select the batch status and the validation result, then enter manufacturing, expiry, and verification dates and times.
3. Record the quantity in the batch and the validating pharmacist's name and license number.
4. Enter the facility name and add any validation notes such as observations, deviations, or corrective actions before submitting.

## Field-by-Field Explanation

* **Batch Number** (`batch_number`, text, required): The lot or batch identifier from packaging. Use text because batch numbers are often alphanumeric.
* **Medication Name** (`medication_name`, text, required): Generic and brand name for unambiguous identification.
* **Batch Status** (`batch_status`, select_one, required): Current production status of the batch.
* **Manufacturing or Fill Date** (`batch_date`, date, required): When the batch was produced.
* **Expiry Date** (`expiry_date`, date, optional): Labelled expiry for shelf-life tracking.
* **Quantity in Batch** (`quantity_in_batch`, number, optional): Total units or doses.
* **Validation Result** (`validation_result`, select_one, required): Outcome of the quality check.
* **Validating Pharmacist Name** (`pharmacist_name`, text, required): Person who performed the validation.
* **Pharmacist License Number** (`pharmacist_license`, text, optional): Professional identifier for accountability.
* **Verification Date** (`verification_date`, date, required): When validation was performed.
* **Verification Time** (`verification_time`, time, optional): Time of completion for audit precision.
* **Facility Name** (`hospital_or_facility`, text, optional): Location where validation occurred.
* **Validation Notes** (`batch_comments`, text, optional): Observations, deviations, or follow-up actions.

## Tips
* Copy the batch number character by character; a single transposed digit breaks traceability.
* Record the validation time using the same timezone your facility uses for other quality records.
* If the result is Conditional Pass or Failed, describe the specific observation and the corrective action in Validation Notes.

## Before publishing
This form is a documentation aid and does not itself certify that a batch is safe, effective, or compliant with Good Manufacturing Practice, pharmacopeial standards, or any regulatory requirement. Validation decisions must follow your organization's approved SOPs and be reviewed by qualified personnel; do not present a "Passed" entry as a regulatory release without the required secondary review and approvals. Restrict access to batch and pharmacist information, retain validation records according to your quality-system retention schedule, and ensure any electronic signature or timestamp meets applicable requirements for your jurisdiction. Have pharmacy leadership and quality assurance confirm that the workflow this form supports aligns with current regulations before use.
