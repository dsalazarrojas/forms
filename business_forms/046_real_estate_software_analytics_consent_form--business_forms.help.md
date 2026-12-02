# Real Estate Analytics Consent Form - Help Guide

## Purpose
This form records whether you allow your real estate software activity to be used for anonymized analytics. It is used by clients, agents, and brokers who use the platform and want a clear, revocable record of their choice. The form captures your decision, which data types are covered, and how long the consent lasts so the platform can honor your preferences accurately.

## How To Complete This Form
1. Enter your full name and choose your consent decision.
2. Select the data types and sharing preferences you agree to, then set the consent date and preferred duration.
3. Add an email if you want withdrawal instructions, note any questions or conditions, confirm the acknowledgment, and submit.

## Field-by-Field Explanation
* **Full Name** (`full_name`, text, required): Your legal name for the consent record.
* **Analytics Consent Decision** (`consent_decision`, select_one, required): Whether you consent, do not consent, or want more information.
* **Data Types You Consent To** (`data_types_consented`, select_multiple, optional): Categories such as search activity or approximate location. Select None of the above if you are not consenting.
* **Sharing Preferences** (`sharing_preferences`, select_multiple, optional): How anonymized data may be used, such as internal improvement versus aggregated partner reporting.
* **Consent Date** (`consent_date`, date, required): Date you are making this decision.
* **Consent Time** (`consent_time`, time, optional): Time you are making this decision.
* **Consent Duration** (`consent_duration`, select_one, optional): How long the consent remains valid before it must be renewed.
* **Contact Email** (`contact_email`, email, optional): Address for sending you a copy of the notice or withdrawal steps.
* **Questions or Conditions** (`additional_notes`, text, optional): Any limits or questions you want recorded with the consent.
* **Acknowledgment** (`acknowledgment`, select_one, required): Confirmation that you have read the analytics notice and know you can withdraw consent at any time.

## Before Publishing
Analytics consent is a privacy commitment, not just a checkbox. Ensure the field options match your actual published analytics notice and privacy policy, that withdrawal is as easy as giving consent, and that you only collect the contact details you need to honor requests. Do not pre-select consent, do not imply that using the software requires analytics consent, and have counsel review the notice before this form goes live. Limit access to completed consents, set a clear retention period, and test that the backend actually respects the data-type and duration selections made here.

## Tips
* Read the analytics notice linked from the acknowledgment before choosing. If you are unsure, select I want more information before deciding.
* If you consent, be specific about data types rather than agreeing to everything by default.
* Save or request a copy of your submission so you have proof of what you agreed to and can reference it when withdrawing.
