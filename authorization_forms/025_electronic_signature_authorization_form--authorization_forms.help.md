# Electronic Signature Authorization and Consent

## Purpose
This form captures a person's informed consent to use an electronic signature instead of a handwritten one for a specific document or agreement. It is used by signers who will type their legal name to indicate intent, and by organizations that must retain proof that the signer agreed to electronic execution. The form records what is being signed, how, and when.

## How To Complete This Form
Enter the title of the document you are signing and choose its category, then select your role and the signature method you accept. Type your full legal name as your electronic signature, confirm the date, and provide an email where a copy can be sent. Read the disclosure note carefully and select the acknowledgment that matches your intent before submitting.

## Field-by-Field Explanation
* **Document or Agreement Title** (`form_title`, text, required): Exact title from the header of the agreement you are signing.
* **Document Category** (`category`, select_one, optional): Helps the organization file the record — choose the closest category.
* **Purpose of This Consent** (`description`, text, optional): One sentence about why you are authorizing e-signature, for example accepting a service agreement remotely.
* **Your Role** (`assigned_user`, select_one, required): How you are signing. Choose individual, parent/guardian, or representative with authority.
* **Document Reference Number** (`form_file`, text, optional): ID printed on the document. Leave blank if none.
* **Consent Date** (`submitted_at`, date, required): Date you agree to the e-signature terms.
* **Consent Time** (`submitted_by`, time, optional): Time of consent, useful when multiple signings occur the same day.
* **Signature Method You Accept** (`signature_type`, select_one, required): Whether you agree to sign electronically, on paper, or either.
* **Typed Legal Signature** (`signature_file`, text, required): Type your full legal name. This entry serves as your signature if you acknowledged consent.
* **Electronic Signature Disclosure** (`note`, note, optional): Read-only summary stating that your typed name carries the same intent as a handwritten signature when you confirm below.
* **Email Address for Confirmation** (`email`, email, required): Confirmation and a copy of the signed record go here.
* **Phone Number** (`phone`, text, optional): For verification only if the signature is disputed.
* **Acknowledgment** (`required_pages`, select_one, required): Explicit intent check — select Yes to give legal effect to your typed name, or No if you will sign on paper instead.
* **Additional Notes** (`submit_button`, text, optional): Optional details such as signing location or device that help with audit trail.

## Before Publishing
Replace the generic disclosure with your jurisdiction-specific UETA, E-SIGN, and eIDAS language and retain the consent-to-electronic-process record as required by law — this template alone does not make an electronic signature legally binding. Ensure signers can access, read, and retain the underlying document before they consent, provide a clear way to withdraw consent and request a paper alternative, and do not imply that every document type is eligible for e-signature. Store IP, timestamp, and delivery receipts outside this form in your system of record and protect them as personal data.
