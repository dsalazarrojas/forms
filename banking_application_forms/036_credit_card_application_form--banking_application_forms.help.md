# Credit Card Application - Help Guide

## Purpose

This form collects a preliminary application for a consumer credit card so the bank can evaluate eligibility and, if appropriate, invite the applicant to complete the formal underwriting process. It is used by adults who want to apply for a new card and are prepared to provide contact, employment, and income information. The form gathers application details only; it does not open an account, assign a limit, or authorize charges.

## How To Complete This Form

1. Enter your full legal name, date of birth, address, phone, and email exactly as they appear on your ID and where you can receive disclosures.
2. Provide employment status, employer if applicable, years at your employer, annual gross income, and monthly housing cost so the reviewer can assess ability to pay.
3. Select the card product you prefer and indicate whether you are interested in a balance transfer; you will provide existing-account details only if you are approved and through a secure channel.
4. Optionally tell us how you heard about the offer, then read the consent statement carefully before confirming that the information is accurate and that you authorize a credit inquiry.
5. Add any extra context in the comments field and do not enter sensitive numbers such as full Social Security numbers, existing card numbers, CVVs, or PINs anywhere on this form.

## Field-by-Field Explanation

* **Full Legal Name** (`applicant_full_name`, text, required): Must match your ID. This is the name that will appear on the account if approved.
* **Date of Birth** (`date_of_birth`, date, required): Confirms you meet the minimum age to apply.
* **Residential Address** (`residential_address`, text, required): Physical address used for identity verification and required federal disclosures.
* **Phone Number** (`phone_number`, text, required): For application status updates or requests for additional documentation.
* **Email Address** (`email_address`, email, required): Where disclosures and decisions are sent.
* **Employment Status** (`employment_status`, select_one, required): Current work situation. Choose the closest match.
* **Employer Name** (`employer_name`, text, optional): Required only if you selected an employed status. Students and retirees can leave this blank.
* **Years at Current Employer** (`years_at_employer`, number, optional): Tenure in years. Use 0 if under one year.
* **Annual Gross Income** (`annual_income`, number, required): Total income before taxes that you want considered. Include only income you can document if asked.
* **Monthly Housing Cost** (`monthly_housing_cost`, number, optional): Rent or mortgage to help assess monthly obligations.
* **Card Preference** (`card_preference`, select_one, required): Product you are applying for. "Unsure" routes to a recommendation review.
* **Balance Transfer Interest** (`balance_transfer_interest`, select_one, optional): Whether you would like to transfer a balance if approved. Details are collected later through a secure channel, not here.
* **How Did You Hear About Us** (`referral_source`, select_one, optional): Marketing attribution. Optional.
* **Consent and Acknowledgment** (`consent_acknowledgment`, select_one, required): You must be 18 or older and confirm accuracy, authorization for a credit inquiry, and receipt of disclosures (provided alongside the form, not inside it).
* **Additional Information** (`additional_comments`, text, optional): Space for context such as joint-household income explanation or preferred contact time.
* **Important Notice** (`important_notice`, note, optional): Reminder not to enter sensitive payment credentials or government IDs in free-text fields.

## Before publishing

This application is a request for credit; submission is not an approval, does not guarantee any limit, rate, or product, and all decisions, pricing, and disclosures are made by the issuer after underwriting and verification. Never ask applicants to type full Social Security numbers, existing card numbers, CVVs, PINs, or expiration dates into the form fields or notes — collect that information only through your bank's secure, PCI-DSS-compliant application system and retain it per your records-retention and privacy policy. Replace the generic card names and disclosure reference with the exact products, annual fees, APR ranges, and Regulation Z and fair-lending disclosures your institution provides, and ensure income questions comply with Regulation B regarding permissible inquiries. Provide the required adverse-action notice path and a clear way to withdraw the application, and have compliance counsel review the consent language before publishing.
