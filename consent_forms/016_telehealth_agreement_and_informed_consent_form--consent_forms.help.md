# Telehealth Agreement and Informed Consent Form - Help Guide
## Purpose
Patients use this form to confirm their identity, consent to a scheduled telehealth visit, and record the agreement before care begins. Telehealth providers use it to document that the patient reviewed the service terms, understood how the visit works, and gave informed consent. It collects the patient's contact and emergency details, the date, time, and location of the appointment, and signed consent from both the patient and the provider.

## How To Complete This Form
1. Enter your patient and contact information at the top of the form.
2. Review the Telehealth Agreement and Informed Consent sections, then type "I agree" and "I consent" to acknowledge each.
3. Confirm your understanding in your own words in the Patient Understanding field.
4. Enter the appointment details (date, time, and location) and your provider's name.
5. Provide an emergency contact (optional) and type your full legal name to sign.
6. The provider completes and signs the bottom section after discussing the form with you.

## Field-by-Field Explanation
* **Patient Information**: Enter your full legal name, date of birth, and mailing address as they appear on your government-issued ID.
* **Contact Information**: Provide the phone number and email address where your telehealth provider can reach you.
* **Telehealth Agreement** (`telehealth_agreement`, text, required): Type "I agree" to acknowledge that you have read the telehealth service terms.
* **Informed Consent** (`informed_consent`, text, required): Type "I consent" to confirm you understand how telehealth works, including its benefits, risks, and privacy limits.
* **Patient Understanding** (`patient_understanding`, text, required): In your own words, confirm that you understand the telehealth service you are consenting to receive.
* **Patient Signature** (`patient_signature`, text, required): Type or sign your full legal name to confirm your consent to telehealth services.
* **Date of Service** (`date_of_service`, date, required): Enter the date of your scheduled telehealth appointment.
* **Time of Service** (`time_of_service`, time, required): Enter the scheduled start time of your appointment.
* **Service Location** (`service_location`, text, optional): Enter where you will join the appointment, such as your home address or a clinic room.
* **Telehealth Provider** (`telehealth_provider`, text, required): Enter the full name of the provider who will conduct your telehealth visit.
* **Telehealth Agreement Terms** (`telehealth_agreement_terms`, text, optional): Read the full terms provided by your provider before signing this form.
* **Emergency Contact** (`emergency_contact`, text, optional): Provide the name and phone number of someone your provider can reach in an emergency.
* **Contact Information Agreement** (`contact_information_agreement`, text, required): Type "I agree" to confirm we may contact you using the details you provided.
* **Consent Signature Date** (`consent_signature_date`, date, required): Enter today's date when you sign this consent form.
* **Provider Signature** (`provider_signature`, text, required): The provider signs to confirm they discussed the telehealth agreement with you and obtained your consent.
* **Provider Signature Date** (`provider_signature_date`, date, required): Enter the date the provider signs this form.
* **Provider Signature Time** (`provider_signature_time`, time, required): Enter the time the provider signs this form.
* **Witness Signature** (`witness_signature`, text, optional): A witness may sign here if your organization's policy requires one for consent.

## Tips
* Read every section of the agreement before signing; if you have questions, ask your provider before you consent.
* Keep a copy of the completed form for your records, and ask your provider for one if you do not receive it.
* Review each entry carefully so the appointment details, contact information, and signatures are accurate.

## Before publishing
This form is a template and is not legal or medical advice. Have a qualified attorney review it against the telehealth consent laws, licensing rules, and insurance requirements that apply to your practice and to your patients' locations before using it. Confirm that your platform's privacy and security practices actually match what the form promises, and that the person signing is the patient or a legally authorized representative. Retain the completed form, with the patient and provider signatures and dates, in the medical record as required by your jurisdiction.
