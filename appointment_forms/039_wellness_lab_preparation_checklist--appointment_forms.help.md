# Wellness Lab Preparation Checklist - Help Guide

## Purpose
This checklist is used by clinic staff to prepare for a patient's lab visit and confirm that the necessary steps are complete before collection. It is used by reception, nursing, or care staff ahead of an appointment. It collects the patient's identity and appointment details, the tests ordered, fasting and medication information, and the preparation steps completed.

## How To Complete This Form
1. Enter the patient's name and ID, the appointment date and time, and the physician who ordered the tests.
2. List the tests ordered exactly as they appear on the order.
3. Answer the fasting questions, and note any medications the patient has taken that could affect results.
4. Check every pre-lab step that has been completed, review prior results if applicable, and set the current lab status.
5. Add any notes for the lab or physician, then submit the checklist.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): The patient being prepared for the visit.
* **Patient ID** (`patient_id`, text, required): The patient's ID or record number.
* **Appointment Date** (`appointment_date`, date, required): The date of the lab appointment.
* **Appointment Time** (`appointment_time`, time, required): The time of the lab appointment.
* **Ordering Physician** (`ordering_physician`, text, required): The physician who ordered the tests.
* **Tests Ordered** (`lab_tests`, text, required): The tests ordered, as written on the order.
* **Fasting Required** (`fasting_required`, select_one, required): Yes, No, or Not Specified.
* **Patient Fasted** (`fasting_completed`, select_one, required): Whether the required fast was completed.
* **Medications Taken** (`medications_taken`, text, optional): Medications that could affect the results.
* **Pre-Lab Steps Completed** (`pre_lab_steps`, select_multiple, required): Identification, consent, fasting and hydration instructions, and prior results.
* **Prior Results Reviewed** (`test_results_reviewed`, select_one, required): Yes, No, or Not Applicable.
* **Lab Status** (`lab_status`, select_one, required): Scheduled, Ready For Collection, Collected, Results Pending, or Results Received.
* **Additional Notes** (`additional_notes`, text, optional): Anything the lab or physician should know.

## Tips

* Confirm fasting and medication instructions against the specific test order rather than assuming, since requirements vary by test.
* Complete the checklist on the day of the visit so the status reflects the patient's actual preparation.
* Double-check the patient ID when matching results, and flag any discrepancy in the notes.

## Before publishing

* Treat this as an internal preparation aid, not medical advice or a guarantee. It does not ensure that a patient is ready or that results will be valid; staff should follow their own clinical protocols and verify requirements with the ordering physician.
* This form is not a substitute for the lab's official instructions. If you list fasting or medication rules anywhere on the form, make clear that the ordering physician or lab is the authority.
* Because it contains patient identifiers and health details, restrict access to authorized staff, transmit and store responses securely, and follow the applicable privacy and record-keeping rules.
* Decide who is responsible for reviewing the checklist and resolving any "No" or incomplete answers before collection, so gaps are caught while there is still time to act.
