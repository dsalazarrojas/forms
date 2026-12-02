# COVID-19 Nail Salon Service Consent and Screening Form - Help Guide

## Purpose

This form collects client contact details, appointment information, and a brief COVID-19 symptom and exposure screening before nail services. It is used by nail salons to document that each client was informed of potential risks during the pandemic and voluntarily consented to proceed. The salon uses the responses to decide whether to proceed, reschedule, or apply additional precautions.

## How To Complete This Form

Enter your name and contact information exactly as you want the salon to reach you, then select your appointment date and the services you expect to receive. Answer the health screening honestly by checking any symptoms or exposures that apply, or choose None of the Above if you have none. Read the safety acknowledgment, select your consent choice, then type your full name and today's date to sign.

## Field-by-Field Explanation

- **About This Consent Form** (`introduction`, note): Explains that honest answers protect clients and staff and that the form is not a medical diagnosis.
- **Client Full Name** (`client_name`, text, required): Legal name for the appointment record.
- **Phone Number** (`client_phone`, text, required): Primary contact for day-of changes. Use format 555-123-4567.
- **Email Address** (`client_email`, email): Optional but helps with confirmation. Must be in valid email format if provided.
- **Appointment Date** (`appointment_date`, date, required): Your scheduled visit date.
- **Services Requested** (`services_requested`, select_multiple): Check each service you plan to get; this helps the salon prepare stations and timing.
- **In the last 10 days, have you experienced any of the following?** (`health_screening`, select_multiple, required): Check all that apply. Choose "None of the Above" only if no items apply — do not leave blank.
- **Safety Acknowledgment** (`safety_acknowledgment`, note): Summarizes that the salon follows enhanced cleaning, mask availability, and ventilation steps, and that risk cannot be eliminated entirely.
- **I understand the risks and voluntarily consent to receive nail services** (`consent_agreement`, select_one, required): Choose Yes to proceed or No to cancel. Staff will reschedule if you select No or report symptoms.
- **Client Signature** (`signature`, text, required): Type your full legal name as an electronic signature.
- **Signature Date** (`signature_date`, date, required): Date you signed — usually today.

## Before publishing

Customize the safety acknowledgment note to describe your actual practices (cleaning frequency, mask policy, ventilation, staff screening) — do not copy generic promises you don't follow. This form documents informed consent and symptom self-reporting; it does not provide medical advice, guarantee a COVID-free environment, or certify compliance with any health regulation. Have your legal counsel review the consent language for your state and add your privacy notice explaining how health screening answers are stored and when they are deleted. If local guidance has changed since the pandemic, update the screening questions and time window accordingly.

## Tips

- Place this form in your online booking flow so clients complete it within 24 hours of arrival, not weeks earlier.
- Train front-desk staff on what to do when a client reports fever, cough, or recent exposure — offer rescheduling, don't argue about symptoms.
