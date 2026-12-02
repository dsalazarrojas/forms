# Medical Consent Withdrawal and Amendment Form - Help Guide

## Purpose
This form lets a patient formally withdraw consent for a specific medical treatment, or ask their provider to correct or amend information in their medical record. It is completed by the patient or their personal representative and reviewed by clinic staff and the treating provider. It collects the patient's identifying details, the reason for the request, any relevant medical context, and dated signatures from both the patient and the reviewing provider.

## How To Complete This Form
1. Enter your full legal name so staff can locate your chart.
2. Explain clearly why you are withdrawing consent or what record change you are asking for, including the treatment or entry involved.
3. Add medical history, conditions, or medications only if they help staff understand this specific request.
4. Type your full name as your electronic signature and date the request.

## Field-by-Field Explanation

* **Patient Full Name** (`user_info`, text, required): Your full legal name as it appears in your medical records, so staff can find the right chart.
* **Preferred Contact Method** (`contact_preference`, select_multiple, not required): How the practice may reach you about this request. Choose all that apply.
* **Relevant Medical History** (`medical_history`, text, not required): Past procedures or history connected to the consent you are withdrawing or the record you want amended.
* **Current Medical Conditions** (`medical_conditions`, text, not required): Conditions your provider should weigh when reviewing the request.
* **Current Medications** (`medication_list`, text, not required): Medications and dosages relevant to the treatment covered by this consent.
* **Reason for Withdrawal or Amendment** (`withdrawal_reason`, text, required): Why you are withdrawing consent, or the specific correction you are requesting.
* **Additional Patient Comments** (`patient_statement`, text, not required): Extra details such as dates of visits or prior conversations about this issue.
* **Healthcare Provider Comments** (`healthcare_provider_comments`, text, not required): Staff-only space to record how the request was reviewed and what action followed.
* **Patient Signature (Type Full Name)** (`patient_signature`, text, required): Typing your full legal name serves as your electronic signature.
* **Provider Signature (Type Full Name)** (`healthcare_provider_signature`, text, not required): Staff-only confirmation that a provider reviewed the request.
* **Date of Request** (`date_of_request`, date, required): The date you submit this form; it starts the review window.

## Before Publishing
This form documents a patient's request; it does not by itself end treatment, alter the provider-patient relationship, or guarantee any outcome. Have your privacy or compliance officer confirm how withdrawal requests are handled in your state, since rules on timing and effective dates vary. Verify the patient's identity before acting on a submission, and route minors' requests to a parent or guardian. Do not use this form for urgent clinical decisions — direct patients with immediate concerns to contact the office directly. Customize the provider comments field to match your records or EHR workflow before deployment.
