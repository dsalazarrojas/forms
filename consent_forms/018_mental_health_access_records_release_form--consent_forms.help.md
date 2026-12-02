# Mental Health Records Release Authorization — Help Guide

## Purpose
This authorization tells a mental health provider it may release specific records about you to a specific person or organization. Patients use it when changing therapists, applying for benefits, responding to a legal request, or involving family in treatment. It limits the release to the record types, date range, recipient, and purpose you choose, and it expires on the date you set. Nothing is released until you sign and the provider accepts the authorization.

## How To Complete This Form
1. Enter the patient's full name, date of birth, and phone so the provider can verify identity.
2. Name the provider holding the records and exactly who should receive them.
3. Choose the purpose of the disclosure and add detail if you selected Other.
4. Select which record types to release and set a date range if you want one.
5. Set an expiration date, complete both acknowledgments, then sign and date.

## Field-by-Field Explanation
* **Patient Full Name** (`patient_name`, text, required): Whose records are covered.
* **Date Of Birth** (`date_of_birth`, date, required): Helps the provider find the right chart.
* **Patient Phone** (`patient_phone`, text, required): For identity confirmation and questions.
* **Provider Or Clinic Holding Records** (`provider_name`, text, required): Who releases the records.
* **Recipient Name And Organization** (`recipient_name`, text, required): Who may receive them — be exact.
* **Purpose Of Disclosure** (`disclosure_purpose`, select_one, required): Why the release is requested.
* **Purpose Detail** (`purpose_detail`, text, optional): Extra context when Other fits best.
* **Records To Release** (`records_scope`, select_multiple, required): The only record types covered.
* **Records From Date** (`date_range_start`, date, optional): Start of the covered period.
* **Records To Date** (`date_range_end`, date, optional): End of the covered period.
* **Authorization Expires On** (`expiration_date`, date, required): When the permission ends automatically.
* **Revocation Acknowledgment** (`revocation_acknowledgment`, select_one, required): Confirms you know you can withdraw consent in writing.
* **Redisclosure Acknowledgment** (`redisclosure_acknowledgment`, select_one, required): Confirms you know the recipient may share the information further.
* **Signature Of Patient Or Representative** (`signer_name`, text, required): Typed legal name acting as signature.
* **Relationship If Signing For Patient** (`representative_relationship`, text, optional): Your authority if signing for someone else.
* **Date Signed** (`signature_date`, date, required): When the authorization took effect.

## Tips
Release the narrowest scope that meets the need — a treatment summary usually serves a new provider better than full progress notes. Keep a copy of the signed authorization for your own records.

## Before publishing
Many providers and jurisdictions require their own authorization form with specific statutory wording before releasing mental health records, and special rules apply to psychotherapy notes and to substance-use-treatment records — confirm with the provider whether this record is sufficient before relying on it. Submit through a secure channel; do not email signed authorizations unencrypted. You may revoke this authorization in writing at any time, but revocation does not undo releases already made.
