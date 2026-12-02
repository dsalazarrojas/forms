# Healthcare Training Registration Form - Help Guide

## Purpose
This form registers participants for a healthcare training program. Participants use it to provide their contact details, choose a session date, time, and facility, and confirm their enrollment and agreement to the program's terms. The training organization uses the collected information to confirm attendance, arrange payment of the program fee, and contact participants with updates.

## How To Complete This Form
1. Enter your name, email address, and phone number so the training coordinator can reach you.
2. Add your mailing address if the organization requires it.
3. Confirm whether you are enrolled, then choose your program date, time, and training facility.
4. Select whether you are a new or returning participant and your experience level.
5. Enter payment details and the program fee if you are paying for the training.
6. Review the participant agreement and select "yes" to accept the terms before submitting.

## Field-by-Field Explanation
* **Participant Name** (`participant_name`, text, required): Enter your full name as it should appear on the registration.
* **Email Address** (`email`, email, required): Enter an email address where the training coordinator can send you confirmations.
* **Phone Number** (`phone_number`, text, required): Enter a phone number where the training coordinator can reach you.
* **Participant Address** (`participant_address`, text, optional): Enter your mailing address, if the training organization needs it.
* **Enrolled in the Training Program** (`training_program`, select one, required): Select "yes" if you are currently enrolled in the training program.
* **Program Date** (`program_date`, date, required): Choose the date of your training session.
* **Program Time** (`program_time`, time, required): Choose the time of your training session.
* **Training Facility** (`training_facility`, text, required): Enter the location or facility where the training session will be held.
* **Participant Type** (`participant_type`, select one, required): Select whether you are a new or returning participant.
* **Experience Level** (`participant_level`, select one, optional): Select your experience level with the training topic.
* **Payment Details** (`payment_details`, text, optional): Describe how you will pay the program fee, such as by card, invoice, or employer sponsorship.
* **Program Fee** (`program_fee`, number, optional): Enter the program fee you are paying for the training.
* **Contact Person** (`contact_person`, text, optional): Enter the name of the person at the training organization handling your registration, if known.
* **I Agree to the Participant Agreement** (`participant_agreement`, select one, required): Select "yes" to confirm you have read and agree to the training program's terms and conditions.

## Before Publishing
This form registers attendance for a training session; it does not certify or license anyone to practice healthcare, so do not present registration as proof of qualification. Before collecting payment details, confirm your payment-processing rules and keep card or bank information out of plain-text fields. The form collects personal contact information, so review your organization's privacy policy and data-retention rules before distributing it, and obtain the participant's consent to be contacted about the program.
