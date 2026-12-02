# Pediatric Medical Treatment Authorization

## Purpose
This form documents a parent or legal guardian's permission for a pediatric provider to treat a child when the parent may not be present. It is used by families, schools, or childcare programs to authorize specific care — such as an office visit, procedure, or short inpatient stay — at a named facility and provider. The record states who may be treated, for what reason, and for how long the authorization lasts.

## How To Complete This Form
Enter the patient's full name and the reason care is anticipated, then select the type of treatment and how long the authorization should remain valid. Add the authorized provider, facility, and your contact phone and email, and note any allergies, medications, or limits. Sign and date; the facility should keep the signed copy on file and confirm identity at check-in.

## Field-by-Field Explanation
* **Patient Full Name** (`patient_name`, text, required): Child's legal name as it appears in the medical record to avoid mismatch.
* **Reason for Treatment** (`medical_condition`, text, required): Short reason for the visit or condition being monitored — for example asthma follow-up or ear infection evaluation.
* **Authorization Date** (`authorization_date`, date, required): Date you grant permission. This anchors the valid period.
* **Treatment Being Authorized** (`authorization_type`, select_one, required): Scope of consent. Choose routine visit, scheduled procedure/surgery, or other procedure. Be as narrow as clinically appropriate.
* **Authorization Valid Period** (`authorization_period`, select_one, required): Duration of consent. Use 24 or 72 hours for short episodes, or until revoked in writing for ongoing care.
* **Authorized Provider** (`doctor_name`, text, required): Provider or practice authorized to act under this consent.
* **Treatment Facility** (`medical_facility`, text, required): Where care will be delivered so staff can verify the authorization applies to them.
* **Parent or Guardian Phone** (`phone`, text, required): Number to reach you for verbal confirmation or updates during treatment.
* **Parent or Guardian Email** (`email`, email, optional): For sending a copy and follow-up instructions.
* **Additional Instructions** (`note`, note, optional): Allergies, current medications, insurance information, or explicit limits such as no blood products without callback.

## Before Publishing
Have your form reviewed by your clinic's counsel and risk manager — state laws vary on who may consent for a minor, whether a notary or witness is needed, and when separate surgical consent is required. Do not treat this template as a substitute for procedure-specific informed consent; providers must still explain risks, benefits, and alternatives and obtain that consent separately. Store completed forms securely with access controls for protected health information, set a clear expiration and revocation process, and ensure staff verify identity and relationship to the patient before relying on the authorization. This form does not confer insurance approval or guarantee payment.
