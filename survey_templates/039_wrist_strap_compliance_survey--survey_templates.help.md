# Wrist Strap Compliance Survey - Help Guide

## Purpose

This survey helps ESD coordinators and line supervisors spot-check whether operators are wearing and testing wrist straps correctly on the production floor. It records the location, strap type, tester result, and any corrective action so teams can track compliance trends and target retraining.

## How To Complete This Form

Complete one entry per operator observation. Record the survey date and testing location, identify the wrist strap type and its test result, and note whether it was worn correctly. If a failure was found, log the corrective action and the tester used. Add the auditor's name and any follow-up comments before submitting.

## Field-by-Field Explanation

* **Survey Date** (`survey_date`, date, required): Date the spot-check was performed.
* **Testing Location** (`testing_location`, select_one, required): Area or line where the observation occurred.
* **Wrist Strap Type Observed** (`wrist_strap_type`, select_one, required): Type of strap the operator was wearing, or None if absent.
* **Wrist Strap Test Result** (`test_result`, select_one, required): Tester reading — Pass, Fail, or Not Tested.
* **Tester or Test Station Used** (`tester_used`, text, optional): ID of the tester or station for traceability.
* **Is the Strap Worn Correctly?** (`operator_wearing_correctly`, select_one, required): Whether skin contact, fit, and cord connection were correct.
* **Corrective Action Taken** (`corrective_action_taken`, select_one, optional): Action taken for any failure or misuse.
* **Supervisor or Auditor Name** (`supervisor_name`, text, required): Person who performed the check.
* **Supervisor Email** (`supervisor_email`, email, optional): Contact for follow-up on issues found.
* **Additional Comments** (`comments`, text, optional): Free-text notes on equipment or repeat issues.

## Tips

* Test the strap with the approved continuous monitor or daily tester — do not rely on visual inspection alone.
* Perform checks at shift start and after breaks when non-compliance is most common.
* If you select "Fail" or "No" for correct wear, always record a corrective action so the record is actionable.

## Before Publishing

Map the Testing Location options to your actual lines, rooms, and stations, and update the Tester list to match calibrated equipment IDs. Confirm the pass/fail thresholds align with your ESD control program (e.g., ANSI/ESD S20.20 or internal spec) and state that this survey is an internal compliance spot-check, not a certification of ESD program conformance. Decide retention for audit records and who may access operator-level results before distributing the link.
