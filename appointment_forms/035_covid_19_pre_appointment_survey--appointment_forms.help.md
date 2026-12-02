# COVID-19 Pre-Appointment Survey - Help Guide

## Purpose

This survey screens patients before an in-person appointment to protect patients, staff, and visitors. It is completed by the person scheduled for the visit — clinic staff review the answers to decide whether the appointment can proceed as planned, needs to be rescheduled, or should be moved to a remote or isolated setting. Fields cover appointment details, contact information, recent symptoms, exposure and travel history, vaccination status, and key medical notes.

## How To Complete This Form

1. Confirm your name and the date and time of your upcoming appointment.
2. Provide a phone number where the clinic can reach you if screening requires a change to the visit.
3. Answer the symptom, exposure, travel, and vaccination questions honestly based on the last 14 days.
4. Add any medical conditions or notes your provider should know, then submit the form as close to the appointment as your clinic directs, typically within 24 hours.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Your name as it appears on the appointment record.
* **Appointment Date** (`appointment_date`, date, required): The date of the visit this screening is for.
* **Appointment Time** (`appointment_time`, time, optional): The scheduled time of the appointment.
* **Phone Number** (`phone_number`, text, required): The best number to reach you if the clinic needs to adjust the appointment.
* **Email Address** (`email_address`, email, optional): An alternate contact for updates.
* **Are You Currently Experiencing Any of These Symptoms?** (`recent_symptoms`, select_multiple, optional): Check every symptom you have had recently, or None of the Above.
* **Have You Had Close Contact With Someone Who Tested Positive for COVID-19 in the Last 14 Days?** (`recent_exposure`, select_one, required): Your recent exposure history.
* **Have You Traveled Outside Your Local Area in the Last 14 Days?** (`recent_travel`, select_one, optional): Whether you have traveled domestically or internationally.
* **What Is Your COVID-19 Vaccination Status?** (`vaccination_status`, select_one, optional): Your self-reported vaccination status; choose Prefer not to answer if you do not wish to share it.
* **Current Medical Conditions** (`current_medical_conditions`, text, optional): Conditions or medications relevant to the visit.
* **Emergency Contact** (`emergency_contact`, text, optional): Someone the clinic can contact if needed.
* **Additional Notes for Your Provider** (`additional_notes`, text, optional): Anything else the care team should know before you arrive.

## Before Publishing

Update the symptom, exposure window, and guidance to match current public-health recommendations — COVID-19 protocols change over time and this template must not be treated as a medical authority. This survey is a screening aid only; it does not diagnose infection, clear anyone as infection-free, or substitute for clinical judgment, testing, or required public-health reporting. Decide in advance how your team will handle positive or unclear screens, including thresholds for rescheduling and isolation, and train staff to apply them consistently. Keep health-screening responses confidential, restrict access to staff who need it for scheduling and safety, and follow applicable health-privacy rules and retention policies for this data.

## Tips

* Answer based on how you feel at the time you submit, not how you hope to feel on appointment day — call the clinic if symptoms develop after submission.
* If you are unsure about an exposure, choose Unsure and let the clinic advise on next steps.
* Do not include sensitive identifiers such as a full medical record number; the clinic already has your appointment on file.
