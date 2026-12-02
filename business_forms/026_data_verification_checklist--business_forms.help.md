# Data Verification Checklist - Help Guide

## Purpose

This checklist records a manual verification of a dataset, spreadsheet, or database table to confirm the data is accurate and complete. It captures who verified the data, when, which dataset was checked, and which checks were performed - names, contact details, dates, numeric values, duplicates, and missing fields. Data administrators and quality assurance staff use the completed form to document the state of the data and to track errors and follow-up work.

## How To Complete This Form

1. Enter your name, the date of the verification, and the name of the dataset or table being checked.
2. In Number of Records Checked, enter how many records you actually reviewed.
3. Work through the checks and answer Yes if the check was done, No if it was skipped, or Not Applicable if that type of data is not present in the dataset.
4. Record how many errors were found and how many of those were corrected.
5. Select an overall Verification Status and use Notes to describe any remaining issues or follow-up actions.

## Field-by-Field Explanation

* **Verifier Name**: The person performing the verification.
	+ Type: Text
	+ Required: True
* **Verification Date**: The date the verification is performed.
	+ Type: Date
	+ Required: True
* **Dataset or Table Name**: The dataset, spreadsheet, or table being verified.
	+ Type: Text
	+ Required: True
* **Number of Records Checked**: How many records were reviewed.
	+ Type: Number
	+ Required: True
* **Names Checked**: Whether names were checked for correct spelling and format.
	+ Type: Select One
	+ Required: False
* **Contact Details Checked**: Whether email addresses and phone numbers were checked for validity.
	+ Type: Select One
	+ Required: False
* **Dates Checked**: Whether dates were checked for correct format and accuracy.
	+ Type: Select One
	+ Required: False
* **Numeric Values Checked**: Whether amounts and numeric values were checked for accuracy.
	+ Type: Select One
	+ Required: False
* **Duplicate Records Checked**: Whether the dataset was checked for duplicate entries.
	+ Type: Select One
	+ Required: False
* **Missing Data Checked**: Whether blank or incomplete fields were checked for.
	+ Type: Select One
	+ Required: False
* **Errors Found**: How many errors were found during verification.
	+ Type: Number
	+ Required: True
* **Errors Corrected**: How many of the errors found were corrected.
	+ Type: Number
	+ Required: False
* **Verification Status**: The overall result - complete, complete with issues, or needs follow-up.
	+ Type: Select One
	+ Required: True
* **Notes**: Any remaining issues or follow-up actions.
	+ Type: Text
	+ Required: False

## Before Publishing

- This checklist documents a manual verification; it does not guarantee that a dataset is accurate or error-free, and it is not a substitute for automated data validation. Do not present it as a certification of data quality.
- Do not claim the form ensures compliance with a specific regulation (for example, data protection or financial reporting rules) unless you have confirmed that with the relevant team - it only records the checks that were done.
- Decide who reviews completed checklists and how long the records are kept, and note that verifiers should describe follow-up actions in the Notes field so issues are not lost.
- If the dataset contains personal data, remind verifiers to follow the organization's data-handling rules and to avoid adding sensitive information to the Notes field.
