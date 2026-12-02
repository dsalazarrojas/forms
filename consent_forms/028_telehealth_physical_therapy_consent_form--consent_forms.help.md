# Telehealth Physical Therapy Consent Form — Help Guide

## Purpose

Patients use this form to give documented permission before receiving physical therapy by live video instead of in person. It captures who is consenting, which appointment they are requesting, whether they accept telehealth treatment, how sessions will be billed, and a typed signature with the date. Clinics file the completed form in the patient record before the first virtual session.

## How To Complete This Form

1. Enter the patient's full legal name and date of birth.
2. Give your requested appointment date, time, and time zone — the clinic confirms the final slot.
3. Answer the Consent Decision question after reading the telehealth terms your clinic provided.
4. Tell us the video platform and device you plan to use, and complete the billing questions if known.
5. Type your full legal name as your signature and enter today's date.

## Field-by-Field Explanation

* **Full Name of Patient** (`patient_name`, text, required): The person receiving treatment. Note in the comments if a representative is completing the form.
* **Date of Birth** (`date_of_birth`, date, required): Matches this consent to the correct patient record.
* **Requested Appointment Date and Time** (`appointment_info`, text, required): Preferred slot and time zone so scheduling can confirm availability.
* **Consent Decision** (`consent_decision`, select_one, required): Your explicit yes or no to telehealth evaluation and treatment. You may withdraw consent at any time before a session begins.
* **Video Platform and Device You Will Use** (`telehealth_info`, text, optional): Helps your therapist prepare the session and resolve connection problems early.
* **Billing Responsibility** (`payment_details`, select_one, optional): Whether an insurance claim, self-pay, workers' compensation, or clinic arrangement covers the visit. Telehealth coverage varies by plan.
* **Preferred Payment Method** (`payment_method`, select_one, optional): Card, HSA/FSA, bank transfer, insurance-only, or other for any balance you owe.
* **Signature (Type Your Full Legal Name)** (`signature`, text, required): Typing your full legal name serves as your signature on this consent record.
* **Date of Signature** (`signature_date`, date, required): The date you signed; kept on file until you withdraw consent in writing.

## Before Publishing

- Have counsel review this against your state's telehealth informed-consent rules before launch. Some states require verbal plus written consent, specific risk language, or a wet signature — a typed name may not satisfy every requirement, and this form does not by itself establish compliance.
- Confirm every clinician using this workflow is licensed in the state where the patient will be located during sessions, and say so in your terms.
- Attach or link the full telehealth terms patients agree to (risks and limits of remote care, privacy practices, emergency procedures, fallback to in-person care). This form records agreement; it is not the disclosure itself.
- State clearly how patients can withdraw consent and what happens to scheduled sessions afterward.
- Do not collect card numbers, insurance IDs, or other sensitive financial/medical data through this form's free-text fields — billing details belong in your secure billing system.
