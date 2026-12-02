# Oral Surgery Consent Form — Help Guide

## Purpose

This form records a patient's informed consent for a planned oral surgery procedure, together with the health information the surgical team needs to screen for risks. It is completed by the patient, or by a legal guardian consenting on the patient's behalf, before the scheduled operation. It collects the patient's identity and date of birth, the named procedure and its date, relevant medical history, allergies, current medications, and explicit consent decisions.

This form is an administrative record. It is not medical advice, and completing it does not replace the informed-consent discussion with your oral surgeon.

## How To Complete This Form

1. Enter the patient's full legal name and date of birth.
2. Enter the planned procedure exactly as your care team described it, plus the surgeon's name if known and the scheduled date.
3. List any medical conditions that could affect surgery or sedation, all allergies, and all current medications and supplements — write 'none' where nothing applies.
4. Confirm that the risks, benefits, and alternatives (including no treatment) have been explained to you.
5. Answer whether your questions have been answered; if not, contact the practice before consenting.
6. Record your consent decision, then type the name of the patient or legal guardian and the date.

## Field-by-Field Explanation

* **About This Form** (`general_information`, `note`): Explains what the form records and that it supplements the clinician discussion.
* **Patient Full Name** (`patient_full_name`, `text`, required): The patient's legal identity on record.
* **Date of Birth** (`date_of_birth`, `date`, required): Confirms the patient's identity.
* **Planned Procedure** (`procedure_name`, `text`, required): The specific operation being consented to.
* **Surgeon or Provider Name** (`surgeon_name`, `text`, optional): The clinician performing or supervising the surgery.
* **Scheduled Procedure Date** (`procedure_date`, `date`, required): When the surgery is booked.
* **Relevant Medical History** (`medical_history`, `text`, required): Conditions affecting surgery or sedation risk, or 'none'.
* **Allergies** (`allergies`, `text`, required): Medication, latex, or material allergies, or 'none'.
* **Current Medications and Supplements** (`medications`, `text`, required): All current medications including over-the-counter and herbal products, or 'none'.
* **Risk Discussion Acknowledgment** (`consent_risks`, `select_one`, required): Confirms the risks, benefits, and alternatives were explained and understood.
* **Questions Answered** (`questions_answered`, `select_one`, required): Whether outstanding questions remain.
* **Consent Decision** (`consent_confirmation`, `select_one`, required): Whether the patient consents to the procedure.
* **Signature of Patient or Legal Guardian** (`signatory_name`, `text`, required): Typed signature of the patient or their legal guardian.
* **Date Signed** (`signature_date`, `date`, required): The date consent is given.

# Tips

* Include prescribed, over-the-counter, and herbal products in the medications list — blood thinners and supplements matter for surgical safety.
* If you select that risks are not yet explained or questions remain unanswered, do not confirm consent; contact the practice first.

## Before Publishing

* Have the form reviewed by the practice's clinical governance and legal advisors: informed-consent requirements (what must be disclosed, who may consent, guardian rules) vary by jurisdiction, and this template does not encode them.
* This form captures a typed name, not a handwritten or certified electronic signature. Verify whether your jurisdiction and malpractice carrier accept that, or pair it with an in-person signature.
* Submissions contain protected health information. Use encrypted storage, restrict access to clinical staff, and publish a privacy notice describing use and retention before launch.
* Ensure a clinician reviews each submission before the appointment — a 'do not consent' or unanswered-questions response must route to staff, never straight to scheduling.
