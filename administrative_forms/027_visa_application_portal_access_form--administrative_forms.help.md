# Visa Application Portal Access Form - Help Guide
## Purpose
This form collects the applicant, contact, and passport details needed to set up a visa application portal account and begin a new visa request. It is meant for people who are applying for a visa and need to provide their personal and passport information in one place. The information gathered here is used to verify identity, choose the correct visa category, and prepare the application for review.

## How To Complete This Form

1. Have your passport and travel plans on hand before you start.
2. Enter your details exactly as they appear on your passport.
3. Complete all required fields, then submit the form. You will be asked to upload supporting documents after your portal account is created.

## Field-by-Field Explanation

* **Full Legal Name**: Enter your name exactly as it appears on your passport. Inconsistencies between your name here and your passport can delay the application.
	+ Type: `text` (text box)
	+ Required: Yes
* **Email Address**: Use an email you check regularly, because status updates and portal login instructions are sent there.
	+ Type: `email` (email input field)
	+ Required: Yes
* **Phone Number**: Include your country code, for example +1 555 123 4567, in case we need to reach you about your application.
	+ Type: `text` (text box)
	+ Required: No
* **Date of Birth**: Enter your date of birth as it appears on your passport.
	+ Type: `date` (date picker)
	+ Required: Yes
* **Country of Birth**: Select the country where you were born.
	+ Type: `select_one` (drop-down menu)
	+ Required: Yes
* **Nationality**: Select the nationality listed on the passport you will travel with.
	+ Type: `select_one` (drop-down menu)
	+ Required: Yes
* **Passport Number**: Enter the full number printed on your passport, including any letters.
	+ Type: `text` (text box)
	+ Required: Yes
* **Passport Expiration Date**: Many embassies require the passport to be valid for at least six months beyond your planned stay, so check before submitting.
	+ Type: `date` (date picker)
	+ Required: Yes
* **Visa Type**: Select the kind of visa you intend to apply for. Eligibility rules differ for each type.
	+ Type: `select_one` (drop-down menu)
	+ Required: Yes
* **Application Category**: Select whether this is a new visa, a renewal, a change of status, or something else.
	+ Type: `select_one` (drop-down menu)
	+ Required: No
* **Supporting Documents**: Informational note. Keep your passport photo page, proof of travel plans, and financial documents ready to upload once your portal account is active.
	+ Type: `note` (note field)
	+ Required: No
* **Additional Comments**: Use this space for anything else you think we should know about your application.
	+ Type: `text` (text box)
	+ Required: No

## Before publishing

Before you put this form online:

- Do not imply that this form is an official government application or that submitting it guarantees visa approval. Only an embassy or consulate can decide a visa application.
- Passport numbers, dates of birth, and nationality are sensitive personal data. Collect them over a secure (HTTPS) connection and restrict who can view submissions.
- Add a privacy notice that tells applicants how their data is stored, how long it is kept, and how to request its removal.
- Confirm the visa categories you list match what your office actually supports; eligibility varies by country and visa type.
- Provide a real contact address for applicants with questions, and consider access controls or a CAPTCHA to reduce spam submissions.
