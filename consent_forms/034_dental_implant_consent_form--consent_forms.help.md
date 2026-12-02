# Dental Implant Consent Form - Help Guide

## Purpose
This form records a patient's consent to a dental implant procedure and captures the information a clinic needs to keep on file. It is completed by the patient and the treating dentist together: the patient provides identifying and contact details, chooses whether they consent to the procedure, and signs; the dentist confirms their own details, the clinic details, and signs as well. It collects the patient's name, address, date of birth, insurance provider, and emergency contact, the dentist's name and license information, the clinic's address and contact details, and the signatures and date of both parties.

## How To Complete This Form
To complete this form, follow these steps:

1. The patient fills in **Patient Name**, **Patient Address**, **Contact Number**, and **Date of Birth**, and adds their **Medical Insurance Provider** if they have one.
2. After discussing the procedure with the dentist, the patient selects one option in **Consent Decision** — this is the core of the form.
3. The patient may provide an **Emergency Contact** name, relationship, and phone number.
4. The dentist or clinic staff completes the **Dentist Name**, **Dentist License Number**, **Dentist Phone**, and **Clinic Address** and **Clinic Phone**, plus optional title, specialty, email, and fax.
5. Both the patient and the dentist sign (**Patient Signature** and **Dentist Signature**) and set the **Consent Date**. The form should not be submitted until both signatures are present.

## Field-by-Field Explanation
* **Patient Name** (`patient_name`, `text`, required: true): Full legal name of the patient receiving the implant treatment.
* **Patient Address** (`patient_address`, `text`, required: true): Current home address, for the consent record.
* **Contact Number** (`contact_number`, `text`, required: true): Phone number where the clinic can reach the patient.
* **Date of Birth** (`date_of_birth`, `date`, required: true): The patient's date of birth, used to confirm identity and eligibility.
* **Medical Insurance Provider** (`medical_insurance`, `text`, required: false): The patient's insurance or dental plan provider, if any.
* **Consent Decision** (`consent_decision`, `select_one`, required: true): Whether the patient consents to the procedure after discussing it with the dentist.
* **Emergency Contact Name** (`emergency_contact_name`, `text`, required: false): Person to contact in an emergency, if provided.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, `text`, required: false): How the contact is related to the patient.
* **Emergency Contact Phone** (`emergency_contact_phone`, `text`, required: false): Phone number for the emergency contact.
* **Dentist Name** (`dentist_name`, `text`, required: true): The dentist who will perform or supervise the procedure.
* **Dentist Title** (`dentist_title`, `text`, required: false): Professional title, for example DDS or DMD.
* **Dentist License Number** (`dentist_license_number`, `text`, required: true): License number from the clinic record.
* **Dentist Specialty** (`dentist_specialty`, `text`, required: false): Specialty such as oral surgery or prosthodontics, if applicable.
* **Dentist Phone** (`dentist_phone`, `text`, required: true): Phone number for the dentist or clinic.
* **Dentist Email** (`dentist_email`, `email`, required: false): Email for the dentist or clinic, if used for correspondence.
* **Clinic Address** (`clinic_address`, `text`, required: true): Address of the clinic where the treatment will take place.
* **Clinic Phone** (`clinic_phone`, `text`, required: true): Main phone number of the clinic.
* **Clinic Fax** (`clinic_fax`, `text`, required: false): Fax number, if records are sent by fax.
* **Patient Signature** (`patient_signature`, `text`, required: true): The patient's signature confirming the information is correct and the consent decision is their own.
* **Dentist Signature** (`dentist_signature`, `text`, required: true): The dentist's signature confirming the procedure was discussed and the record is complete.
* **Consent Date** (`consent_date`, `date`, required: true): The date both parties signed.

## Before Publishing
- This form captures information and records consent, but submitting it does not by itself make the treatment legally or medically valid. Informed consent comes from the discussion between dentist and patient; this form is the record of that decision. Review it with whoever carries professional or legal responsibility before using it as the official consent record for implant treatment.
- Store submissions as protected health information. Consent forms contain identity, contact, and medical details, so the clinic's usual security and retention rules apply, and access should be restricted to staff who need it.
- Require **Patient Name**, **Date of Birth**, **Consent Decision**, **Patient Signature**, **Dentist Signature**, and **Consent Date** in your publishing settings. Both signatures and the date must be present before the form is considered complete.
- Do not claim this form is valid for minors or legally appointed representatives; those cases need different consent arrangements and should be handled by the clinic, not by changing this form.
