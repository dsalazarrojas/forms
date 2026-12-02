# Reflexology Consultation Health Intake - Help Guide

## Purpose

This intake form registers a new client for a reflexology consultation and collects the health background the practitioner needs before a first session. It is filled out by the client (or their caregiver) when booking, and reviewed by the reflexologist ahead of the appointment. It captures contact details, scheduling preferences, the client's main health concern, and screening answers such as relevant conditions, medications, and any medical clearance note.

## How To Complete This Form

1. Start with your contact details and preferred date and time so the studio can confirm your booking.
2. Describe your primary health concern in your own words - there is no need for medical terminology.
3. Answer the screening questions honestly; they exist to keep your session safe, not to judge your answers.
4. If you have a doctor's clearance note, fill in who issued it, when, and its reference number.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Your name as it should appear on your consultation record.
* **Phone Number** (`phone_number`, text, required): Used to confirm your appointment time and follow up on anything you flagged.
* **Email Address** (`email_address`, email, required): Where your booking confirmation and preparation instructions are sent.
* **Preferred Consultation Date** (`preferred_date`, date, optional): The day you would like to come in. The studio confirms actual availability by phone.
* **Preferred Time of Day** (`preferred_time`, select_one, optional): Morning, afternoon, or evening preference.
* **Primary Health Concern** (`client_health_problem`, text, required): What you would like the sessions to focus on - foot pain, tension, sleep trouble, and so on.
* **Current Pain Level** (`client_pain_level`, select_one, optional): Your typical week-to-week discomfort: none, mild, moderate, or severe.
* **Relevant Health Conditions** (`medical_condition`, select_multiple, optional): Conditions your reflexologist should know about beforehand, such as diabetes, circulation problems, pregnancy, recent foot injury or surgery, or epilepsy.
* **Medications And Medical History** (`client_medical_history`, text, optional): Current medications and diagnoses related to your feet, circulation, or nervous system.
* **Previous Reflexology Experience** (`reflexologist_experience`, text, optional): Whether you have had reflexology before and how your body responded.
* **Doctor Recommendation** (`doctor_recommended`, select_one, optional): Whether a healthcare provider suggested reflexology for you.
* **Medical Clearance Provided By** (`medical_certificate_issued_by`, select_one, optional): Who issued your clearance note, if you were asked to get one.
* **Clearance Note Date** (`medical_certificate_issue_date`, date, optional): When that note was issued.
* **Clearance Note Reference Number** (`medical_certificate_number`, text, optional): The reference number printed on the note, if any.
* **Dietary Considerations** (`client_diet`, select_one, optional): Diet can affect circulation and foot health, so pick what best describes yours.
* **What Happens Next** (`therapist_note`, note, optional): A reminder that the reflexologist reviews your answers before the visit and may call you to discuss anything you flagged.

## Tips

* Answer the screening questions as fully as you can - incomplete histories are the most common reason a first session gets rescheduled.
* If you are unsure whether a condition is relevant, mention it anyway and let the reflexologist decide.
* Bring your clearance note with you if you listed one, in case the studio wants to see the original.

## Before publishing

* This form collects health information, so make sure your privacy policy explains how intake answers are stored, who sees them, and how long records are kept before you publish.
* Do not add copy promising diagnosis, treatment, or cure of any condition. Reflexology is complementary care, and this form is an intake and scheduling tool only - keep claims about outcomes out of the page title, description, and confirmation emails.
* Decide your studio's rule for flagged conditions (for example pregnancy, recent foot surgery, or epilepsy) before going live: does the client need a doctor's note first, and who calls them? The form surfaces the answers but does not make that decision.
* If you edit the field list, regenerate the Excel export from this yaml rather than editing the spreadsheet by hand, so the two stay in sync.
