# Mpox Vaccine Appointment Request Form - Help Guide

## Purpose

This form lets individuals request an appointment to receive the mpox vaccine at a clinic or health provider. It is used to collect contact information, preferred timing, and dose information so staff can confirm eligibility, schedule the visit, and send preparation instructions. It does not itself determine who is eligible or guarantee a dose is available.

## How To Complete This Form

1. Enter the patient's full name, date of birth, phone number, and email so staff can verify identity and send confirmation.
2. Choose your preferred appointment date and time window and select which dose you are requesting.
3. Enter your preferred clinic location if your system has more than one site, and add any eligibility or exposure context that helps staff prioritize scheduling.
4. Check the acknowledgment that this is a scheduling request and submit; clinic staff will contact you to confirm eligibility and availability.

## Field-by-Field Explanation

- **Patient Full Name** (`patient_name`, text, required): The person who will be receiving the vaccine.
- **Date of Birth** (`date_of_birth`, date, required): Helps staff verify age eligibility for the requested dose.
- **Phone Number** (`contact_number`, text, required): Used for confirmation and day-of updates.
- **Email Address** (`email`, email, required): Where preparation instructions and confirmation will be sent.
- **Preferred Appointment Date** (`appointment_date`, date, required): Your first choice for the visit.
- **Preferred Time** (`appointment_time`, select_one, required): Morning, afternoon, or evening window.
- **Dose Requested** (`vaccine_dose`, select_one, required): First dose, second dose, or unsure and needing guidance.
- **Preferred Clinic or Location** (`clinic_location`, text, optional): Desired site if multiple locations are available.
- **Eligibility or Exposure Information** (`eligibility_notes`, text, optional): Brief, non-sensitive context that helps staff confirm scheduling priority — keep it general.
- **Acknowledgment** (`consent_ack`, select_one, required): Confirms you understand this form is a scheduling request, not a guarantee of eligibility or supply.

## Before publishing

This form touches a health topic and must not imply medical advice, eligibility determination, or guaranteed vaccine availability. Eligibility criteria, dose schedules, and supply change over time — have clinical staff confirm each request against current public-health guidance before scheduling. Do not collect government IDs, insurance numbers, or detailed medical history through this form; collect only what is needed to schedule and follow your privacy and data-retention practices for health-related information. State clearly in your confirmation message what the patient should bring, what the visit will include, and how cancellations are handled. Ensure the form's routing complies with your organization's information-security handling for personal health contact data.

## Tips

- Complete one request per person being vaccinated so contact and birth-date information stays accurate.
- Check whether your site requires a prior dose record for second-dose requests and ask patients to bring it.
- If you have multiple clinic sites, confirm the preferred location is offering mpox vaccination on the selected date before confirming.
