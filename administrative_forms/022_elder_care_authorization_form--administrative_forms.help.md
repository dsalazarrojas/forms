# Elder Care Authorization Form - Help Guide

## Purpose
This form documents permission for a designated caregiver to assist an older adult with daily living, medical coordination, or related support. It is used by family members, legal guardians, or persons holding power of attorney to identify the elder, the authorized caregiver, the scope and dates of authorization, and the healthcare context. The completed form serves as an administrative record of who is authorized and for what activities.

## How To Complete This Form
1. Enter the elder's full legal name and date of birth for identification, then enter your own name and relationship to the elder.
2. Provide the authorized caregiver's name, agency if applicable, and contact phone and email.
3. Select the scope of authorization and the start and end dates. Leave the end date blank if the authorization is ongoing until revoked in writing.
4. Enter the primary healthcare provider if care coordination is part of the authorization.
5. Review the consent acknowledgement, type your full name as a signature, and enter the signature date.

## Field-by-Field Explanation

* **Elder Full Name** (`elder_full_name`, text, required): The older adult who will receive care. Use the legal name on file with the provider.
* **Elder Date of Birth** (`elder_date_of_birth`, date, optional): Helps distinguish between individuals with similar names.
* **Authorizing Person Name** (`authorizing_person`, text, required): The person granting permission. Must have legal authority to do so.
* **Relationship to Elder** (`relationship_to_elder`, select_one, required): Your legal or family relationship that establishes authority.
* **Authorized Caregiver Name** (`caregiver_name`, text, required): The individual being given permission to provide care.
* **Caregiver Agency or Organization** (`caregiver_agency`, text, optional): The employer or agency, if the caregiver is not a private hire.
* **Caregiver Phone** (`caregiver_contact_phone`, text, optional): Daytime contact for care coordination.
* **Caregiver Email** (`caregiver_contact_email`, email, optional): Email for scheduling and updates.
* **Scope of Authorization** (`authorization_scope`, select_multiple, required): The specific activities authorized. Select all that apply.
* **Authorization Start Date** (`authorization_start_date`, date, required): When the authorization takes effect.
* **Authorization End Date** (`authorization_end_date`, date, optional): When it expires. Blank means until revoked.
* **Primary Healthcare Provider** (`healthcare_provider_name`, text, optional): The clinic or provider who coordinates the elder's medical care.
* **Consent Acknowledgement** (`consent_acknowledgement`, select_one, required): Your confirmation that you have authority to grant this permission.
* **Signature (Type Full Name)** (`signature_name`, text, required): Your typed legal name acting as a signature for this administrative record.
* **Signature Date** (`signature_date`, date, required): The date you signed.

## Tips
* Only authorize activities that the caregiver is actually trained and permitted to perform; do not select medical tasks that require a licensed professional unless that is specifically arranged.
* Keep a copy of the signed authorization with both the family and the caregiver, and notify relevant providers when authorization is granted or revoked.
* If the authorizing person's authority rests on a legal document such as power of attorney or guardianship, be prepared to provide that document separately — this form alone does not prove legal authority.

## Before publishing
Review this form with legal counsel or your compliance officer before using it with real participants. This template is an administrative convenience and does not itself create legal authority to make healthcare, financial, or other decisions for another adult; authorization is only valid if the signer actually holds that authority under applicable law, and your process should include verification of guardianship, power of attorney, or other documents where required. Do not imply HIPAA compliance or medical validity — sharing health information still requires proper privacy authorizations and minimum-necessary handling, and care decisions remain the responsibility of qualified professionals. Store completed authorizations with access controls, set a clear revocation process, and retain records according to your policy. A typed name in this form is not necessarily a legally binding electronic signature in all jurisdictions.
