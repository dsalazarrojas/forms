# Identity Verification Authorization Form - Help Guide

## Purpose
This form records the authorization for a person's identity to be verified and documents how that verification was carried out. The person whose identity is confirmed uses it to consent, while the verifier records the method, date, and result of the check. The completed form provides an audit trail showing the verification happened and who authorized it.

## How To Complete This Form
1. Enter the full name and date of birth of the person whose identity will be verified.
2. Provide the contact email where the result will be sent.
3. State the purpose of verification - why an identity check is needed.
4. Select who verifies (the person or a third party), the method used, and the date and location.
5. Record the identity document used and the verification result.
6. The person being verified must select "I consent" and sign and date the form.

## Field-by-Field Explanation
* **Full Name** (`full_name`, `text`, required): The legal name of the person being verified.
* **Date of Birth** (`date_of_birth`, `date`, required): Used to check against the identification document.
* **Contact Email** (`contact_email`, `email`, required): Where the result and a copy of the authorization are sent.
* **Purpose of Verification** (`purpose_of_verification`, `text`, required): Why the check is being performed.
* **Verify By** (`verify_by`, `select_one`, required): Self-verification or third-party verification.
* **Verify Method** (`verify_method`, `select_multiple`, required): Face-to-face, online, or phone.
* **Verify Date** (`verify_date`, `date`, required): When the verification happens.
* **Verify Time** (`verify_time`, `time`, optional): The time of the verification.
* **Verification Location** (`verify_location`, `select_one`, required): Office, remote, or other - specify when choosing Other.
* **Verification Method Details** (`verify_method_details`, `text`, optional): The exact document or process used.
* **Identity Document Used** (`identity_document`, `text`, optional): Such as passport or driver's license.
* **Verification Result** (`verification_result`, `select_one`, required): Verified, Not Verified, or Pending.
* **Consent to Verify Identity** (`consent_to_verify`, `select_one`, required): Select "I consent" - the form cannot proceed without it.
* **Signature** (`signature`, `text`, required): The full name of the person consenting, typed as a signature.
* **Signature Date** (`signature_date`, `date`, required): The day the authorization was signed.

## Before Publishing
This form handles personal identification data, so review your data protection obligations before going live. Confirm who in your organization may view and store this information, how long it is retained, and whether identification document numbers must be treated as sensitive under your jurisdiction's law. The verification step (online check via a video call, document validation, etc.) must be described realistically, and the form should not imply a legal notarization or background-check certification that it does not actually do. Consent wording should mirror your real data-sharing practices so the signer is told exactly how their data is used, and keep a copy of this form for an audit trail.