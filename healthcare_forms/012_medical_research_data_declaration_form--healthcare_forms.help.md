# Medical Research Data Declaration Form - Help Guide
## Purpose
This form collects a participant's declaration of their medical history and prior research participation for a medical research study. Researchers and study coordinators use it to gather the health information a study needs — conditions, medications, allergies, and past procedures — and to record the participant's previous research experience. The completed form also captures the participant's electronic confirmation that the information they provided is accurate.

## How To Complete This Form
1. Fill out the **Participant Information** section with your full name and contact email so the study team can reach you.
2. In the **Medical History** section, select the conditions, medications, and procedures that apply to you, and list any allergies. Choose "Prefer not to say" for any health question you don't want to answer.
3. In the **Medical Research History** section, tell us whether you have participated in research before and, if so, the most recent study, its date, institution, and any relevant details.
4. Read the **Declaration and Consent** section, confirm the information is accurate, and type your full name as your electronic signature with today's date.
5. If anything is unclear, ask your research study coordinator before submitting rather than guessing.

## Field-by-Field Explanation

### Participant Information
* **Full Name** (`full_name`, `text`, required): Your full legal name as it appears on identification documents.
* **Email Address** (`email`, `email`, required): The email the study team will use to contact you.
* **Phone Number** (`phone`, `text`, optional): A phone number we can use if needed.

### Medical History
* **Medical Conditions** (`medical_conditions`, `select_multiple`, required): Select any conditions that apply to you, or "None". You may also choose "Prefer not to say".
* **Medication Usage** (`medication_usage`, `select_multiple`, optional): Select the types of medication you currently take, or "None".
* **Allergies** (`allergies`, `text`, optional): List any known allergies, including medication allergies.
* **Past Medical Procedures** (`past_procedures`, `select_multiple`, optional): Select any past medical procedures that apply, or "None".

### Medical Research History
* **Have You Participated in a Medical Research Study Before?** (`participated_before`, `select_one`, required): Answer "No" if this is your first time in research.
* **Previous Study Name** (`previous_study_name`, `text`, optional): Name of the most recent study you participated in.
* **Previous Study Date** (`previous_study_date`, `date`, optional): When you participated in that study.
* **Previous Study Institution** (`previous_study_institution`, `text`, optional): Institution or organization that ran the study.
* **Previous Study Details** (`previous_study_details`, `text`, optional): Anything else about the previous study that may be relevant.

### Declaration and Consent
* **Data Declaration** (`data_declaration`, `select_one`, required): Choose "Yes, I confirm" only if the information you provided is accurate to the best of your knowledge.
* **Electronic Signature** (`signature`, `text`, required): Your full name, typed, as your electronic signature.
* **Declaration Date** (`declaration_date`, `date`, required): Today's date.

## Before Publishing
- This form collects sensitive health information. Before publishing, confirm you have the approvals your institution requires (for example, an institutional review board or research ethics committee) and that the form is only used within a study that already has informed-consent processes in place. This form alone is not a valid informed-consent document.
- Protect the responses as protected health information: store them in an access-controlled system, use encryption or the controls your study protocol requires, and keep them only as long as your data-retention plan allows.
- Tell participants what the information will be used for, who will see it, and how they can correct or withdraw their data. Include a link to your privacy notice next to the form.
- Do not present the medical questions as a diagnosis or screening tool. The form records what participants self-report; it does not verify medical conditions and should not be described as medically validated.
- If your study involves EU or other regulated participants, confirm the form meets the applicable data-protection and health-data requirements (e.g., GDPR, HIPAA) before collecting responses.
- Have the Data Declaration and signature fields reviewed by your ethics or legal team; they document an accuracy statement, not a legally binding consent.
