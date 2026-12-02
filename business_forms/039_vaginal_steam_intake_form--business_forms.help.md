# Vaginal Steam Session Intake Form - Help Guide
## Purpose
This form collects intake information before a voluntary vaginal steam wellness session. It is used by clients booking with a spa, wellness studio, or holistic practitioner and by the practitioner preparing the session. The form records contact details, prior steam experience, relevant health history, and consent so the practitioner can assess comfort, suitability, and any precautions needed.

## How To Complete This Form
1. Enter your full name and the date, plus an email or phone number for appointment contact.
2. Answer the experience and reason-for-booking questions and share any health history, allergies, or sensitivities that may affect your session.
3. Complete the pregnancy-related question honestly, as steaming is generally not recommended during pregnancy and shortly postpartum.
4. Read the acknowledgement carefully, select your consent choice, and type your full name as your signature. Leave the practitioner notes field blank.

## Field-by-Field Explanation
* **Full Name** (`client_name`, text, required: true): Your name for the client session record.
* **Date** (`intake_date`, date, required: true): When you are completing the intake.
* **Email Address** (`email`, email, required: false): For appointment confirmations.
* **Phone Number** (`phone`, text, required: false): Best number to reach you about scheduling.
* **Date of Birth** (`date_of_birth`, date, required: false): For identification in your client record.
* **Have you had a vaginal steam session before?** (`steam_experience`, select_one, required: true): Helps the practitioner tailor guidance for first-time versus returning clients.
* **Reason for Booking** (`reason_for_visit`, text, required: false): Brief reason for the visit.
* **Relevant Health History** (`health_history`, text, required: false): Conditions, recent procedures, or sensitivities relevant to comfort and safety.
* **Are you currently pregnant, trying to conceive, or postpartum?** (`pregnancy_status`, select_one, required: true): Needed to determine whether steaming is appropriate at this time.
* **Do you currently use an IUD or other intrauterine device?** (`contraception_iud`, select_one, required: false): Some practitioners advise caution with IUDs; share this so you can discuss it.
* **Allergies or Sensitivities to Herbs or Essential Oils** (`allergies_sensitivities`, text, required: false): List allergies or write None.
* **Acknowledgement and Consent** (`consent_acknowledgement`, select_one, required: true): Confirms you understand this is a voluntary wellness service.
* **Client Signature** (`signature`, text, required: true): Type your full name to sign.
* **Practitioner Notes** (`practitioner_notes`, text, required: false): For practitioner use only.

## Before Publishing
This is a wellness-service intake form, not a medical intake or diagnosis, and must not imply that vaginal steaming diagnoses, treats, cures, or prevents any disease or medical condition. Do not present the service as medically approved or as a substitute for care from a qualified health professional. Advise clients who are pregnant, recently postpartum, have an active infection, have an IUD, or have recent pelvic surgery to consult their clinician before booking, and refer anyone with concerning symptoms to their provider. Keep health information confidential, store it securely with limited access, and retain it only as long as needed for service records. Have your intake language reviewed by a qualified advisor to ensure it fits local wellness-service regulations.

## Tips
* Answer honestly about pregnancy, IUD use, and allergies — this information protects your safety and comfort.
* If you have questions about whether steaming is appropriate for you, speak with your healthcare provider before your appointment.
