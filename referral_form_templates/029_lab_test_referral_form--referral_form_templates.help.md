# Lab Test Referral Form - Help Guide

## Purpose
Healthcare providers use this form to refer a patient to a laboratory for testing and to give the lab the details it needs to run and report the test. Clinic staff or the ordering provider fills it out when a test is ordered. It collects the patient's name, date of birth, and ID, the ordering provider's contact, the test type and priority, and the clinical reason for the test. The lab keeps the referral with the test record so results can be matched to the right patient.

## How To Complete This Form
1. Enter the patient's name, ID (if your clinic uses one), and date of birth.
2. Add the referring provider's name and, optionally, a contact email.
3. Select the test type and priority, and state the clinical reason for the test.
4. Add a preferred test date and any patient notes, then submit the referral.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Enter the full name of the patient being referred for testing.
* **Patient ID** (`patient_id`, text, optional): Enter the patient's medical record or hospital ID if your clinic uses one.
* **Date of Birth** (`patient_dob`, date, required): Enter the patient's date of birth so the lab can confirm identity.
* **Referring Provider Name** (`referring_provider_name`, text, required): Enter the name of the provider ordering the test.
* **Provider Contact Email** (`provider_contact_email`, email, optional): Optional. Enter an email where the lab can reach the ordering provider.
* **Test Type** (`lab_test_type`, select_one, required): Select the test being ordered.
* **Test Priority** (`test_priority`, select_one, required): Select how quickly the test needs to be run (Routine, Urgent, or STAT).
* **Clinical Reason for Test** (`clinical_reason`, note, required): Briefly state why the test is being ordered. Do not include information the patient has not authorized.
* **Requested Test Date** (`requested_test_date`, date, optional): Optional. Enter the preferred date for the test to be performed.
* **Patient Notes** (`patient_notes`, note, optional): Optional. Add relevant history or instructions for the lab.
* **Result Summary** (`result_summary`, note, optional): Completed by the lab after testing. Leave blank when submitting the referral.
* **Result Date** (`result_date`, date, optional): Completed by the lab. Enter the date results were finalized.

## Before publishing
- This form is for routing a lab order; it does not diagnose, treat, or interpret results, and must not be presented as providing medical advice or a clinical conclusion.
- Lab ordering is regulated, so confirm the form matches your lab's and jurisdiction's requirements for test orders, patient identifiers, and record keeping before using it.
- This form collects health data, so check your practice's privacy and retention rules (such as HIPAA where it applies) and restrict who can see responses.
- Make sure the test type options match the tests your lab actually offers, and set a process for lab staff to verify patient identity before testing.
