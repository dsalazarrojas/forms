# Dental Anesthesia Complications Survey - Help Guide
## Purpose
This survey is used by dental professionals to record complications that occurred in connection with anesthesia during a dental procedure. It captures the procedure and anesthesia details, the complication observed, its severity, how it was managed, and the patient outcome. Clinics use completed records to monitor the safety of anesthesia in their practice and identify recurring issues for quality improvement. It should be filled out by the dentist or anesthesia provider involved in the procedure.

## How To Complete This Form
To complete this form:

1. Enter your name and the clinic or practice where the procedure was performed, plus the date of the procedure.
2. Select the type of procedure and the type or types of anesthesia used, and note the patient's age group.
3. Select the complication observed, describe what happened, and record its severity.
4. State the patient outcome, the steps taken to manage the complication, and any follow-up recommended.

## Field-by-Field Explanation

* **Dentist Name** (`dentist_name`, text, required): The full name of the dentist or provider completing the report.
* **Clinic or Practice Name** (`clinic_name`, text, required): The clinic or practice where the procedure was performed.
* **Procedure Date** (`procedure_date`, date, required): The date of the dental procedure.
* **Procedure Type** (`procedure_type`, select_one, required): The type of dental procedure performed, such as extraction, root canal, crown, implant, or periodontal surgery.
* **Anesthesia Type** (`anesthesia_type`, select_multiple, required): The type or types of anesthesia used during the procedure.
* **Patient Age Group** (`patient_age_group`, select_one, optional): The age group of the patient. This field asks for an age group, not identifying details, to protect patient privacy.
* **Complication Observed** (`complication`, select_one, required): The complication observed in connection with the anesthesia, such as prolonged numbness, paresthesia, an allergic reaction, or a cardiovascular or respiratory event.
* **Complication Description** (`complication_description`, text, required): A description of what happened and when it was first noticed.
* **Severity** (`severity`, select_one, required): The severity of the complication: mild, moderate, or severe.
* **Patient Outcome** (`patient_outcome`, select_one, required): How the complication resolved, such as recovery without intervention or referral to hospital.
* **Actions Taken** (`actions_taken`, text, required): The steps taken to manage the complication.
* **Follow-Up Notes** (`follow_up_notes`, text, optional): Any recommended follow-up for the patient.

## Before publishing

- This survey is for clinical record-keeping and quality monitoring within a practice. It is not medical advice and does not substitute for any adverse-event reporting a practice or provider is legally or professionally required to make to the appropriate authority.
- Do not collect identifying patient information through this form. Record the age group only, keep completed forms confidential, and handle them in line with applicable patient-privacy law (for example HIPAA in the United States or GDPR in the EU).
- Filling out this survey does not by itself establish that anesthesia was administered correctly or that the practice complies with sedation and anesthesia regulations. Verify your practice's requirements for anesthesia use, patient monitoring, and incident reporting.
- If responses are used for research or publication, obtain the required ethical or institutional review approval first.