# Third Party Authorization Form - Help Guide

## Purpose
This form records a person's permission for an organization to share their information with a named third party. Account holders complete it to identify themselves, specify which company or individual will receive the information, describe exactly what may be shared and why, and confirm how long the permission lasts. Customer service and compliance staff use the completed form as the record of consent before releasing any information.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the authorizer's own first and last name, plus their phone and email.
2. Provide the third party's name, email, and optional mailing address.
3. Describe exactly what information may be shared and the purpose of the sharing.
4. Choose how long the authorization lasts.
5. Confirm that you understand you can revoke the authorization in writing.
6. Confirm your formal authorization, then enter today's date.

## Field-by-Field Explanation

* **Authorizer First Name** (authorizer_first_name, `text`, required): The first name of the person giving permission. This must be the person whose information is being shared.
* **Authorizer Last Name** (authorizer_last_name, `text`, required): The last name of the person giving permission.
* **Authorizer Phone Number** (authorizer_phone, `text`, required): A phone number so the organization can verify the request if needed.
* **Authorizer Email Address** (authorizer_email, `email`, required): The email address tied to the account or records being shared.
* **Third Party Name** (third_party_name, `text`, required): The company or individual authorized to receive information.
* **Third Party Email** (third_party_email, `email`, required): Where the information should be sent.
* **Third Party Street Address** (third_party_address, `text`, optional): Street address for any mailed correspondence.
* **Third Party City** (third_party_city, `text`, optional): City portion of the mailing address.
* **Third Party State or Province** (third_party_province, `text`, optional): State or province portion of the mailing address.
* **Third Party Postal Code** (third_party_postal_code, `text`, optional): Postal or ZIP code of the mailing address.
* **Third Party Phone Number** (third_party_phone, `text`, optional): A phone number for the third party.
* **What Information May Be Shared?** (information_authorized, `text`, required): Be specific - for example, "account statements from January to March 2026" rather than "all records."
* **Purpose of Authorization** (purpose, `text`, required): Why the information is being shared, such as a background check or loan application.
* **How Long Does This Authorization Last?** (authorization_period, `select_one`, required): How long the permission remains in effect.
* **I Understand I Can Revoke This Authorization** (revocation_note, `select_one`, required): Confirms you know you can withdraw permission in writing at any time.
* **I Authorize the Release of the Information Listed Above** (consent_confirmation, `select_one`, required): Your formal consent to release the information described.
* **Date of Authorization** (authorization_date, `date`, required): Today's date.

## Tips
* Only the person whose information is being shared may sign this authorization.
* Describe the information precisely to avoid sharing more than intended.
* Keep a copy of the completed form and the confirmation you receive.
* If you change your mind, revoke the authorization in writing and keep proof of the revocation.

## Before publishing
* Authorization forms may be subject to specific legal requirements depending on the type of information shared (for example, protected health information under HIPAA, credit information under the FCRA, or student records under FERPA). Review applicable rules before use and do not claim that this generic form satisfies them.
* This form is a record of consent and does not constitute legal advice or a substitute for your organization's approved authorization process.
* Confirm your staff verify the authorizer's identity before releasing information, and keep the authorization on file for as long as your retention policy requires.
* If you handle regulated data, have legal counsel review the wording before publishing.
