# Medical Marijuana Treatment Consent Form - Help Guide

## Purpose

This form records a patient's informed consent to use medical marijuana as part of a treatment plan discussed with their doctor. Patients (or their legal representatives) complete it before starting or continuing treatment so the clinic has a signed record of who is being treated, which doctor is involved, and what safety acknowledgments the patient made. It collects the patient's identity, diagnosis status, certifying doctor's contact details, relevant medical history, and four consent acknowledgments.

## How To Complete This Form

1. Enter your **Patient Name and Date of Birth** exactly as shown on your identification.
2. Answer **Diagnosed Qualifying Condition?** - select Yes only if a doctor has actually diagnosed the condition being treated.
3. Provide the **Certifying Doctor's Name and Contact** - name, clinic, and phone number.
4. Summarize your **Relevant Medical History**: current medications, allergies, and previous treatments for the condition.
5. In **Consent Acknowledgments**, select every statement you understand and agree with - all four are required to complete the form.
6. Type your full name in **Signature (Type Your Full Name)**; a legal representative may sign on the patient's behalf.

## Field-by-Field Explanation

* **Patient Name and Date of Birth** (`patient_info`, text, required): Full legal name and date of birth as they appear on identification.
* **Diagnosed Qualifying Condition?** (`medical_conditions`, select_one, required): Yes if a doctor has diagnosed the condition being treated with medical marijuana; No otherwise.
* **Certifying Doctor's Name and Contact** (`doctor_info`, text, required): Name, clinic, and phone of the doctor who diagnoses or treats your condition.
* **Relevant Medical History** (`medical_history`, text, required): Current medications, allergies, and previous treatments related to the condition.
* **Consent Acknowledgments** (`consent`, select_multiple, required): Confirm each statement - risks/benefits discussion with your doctor, no driving or machinery use afterward, secure storage away from children, and understanding this is not emergency care.
* **Signature (Type Your Full Name)** (`signature`, text, required): Typed full name of the patient or legal representative acting as the electronic signature.

## Before Publishing

* Medical marijuana laws differ by state and country - confirm with the clinic that your condition qualifies and that you hold any required registry card or certification before relying on this form.
* This form records your consent and safety acknowledgments only. It is not a prescription, not medical advice, and does not itself establish eligibility - eligibility is determined by your doctor under your jurisdiction's rules.
* Answer the diagnosis question honestly; selecting Yes without an actual diagnosis can create legal problems for you and the clinic.
* Keep a copy of the signed form with your medical records, and tell the clinic if your medications or condition change so your treatment plan can be reviewed.
