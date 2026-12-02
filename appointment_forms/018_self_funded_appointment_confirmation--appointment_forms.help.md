# Self-Funded Appointment Confirmation - Help Guide

## Purpose
This form confirms a self-pay appointment where no insurance will be billed for the visit. It is used by patients or their guardians to verify who they are, when and where the appointment is scheduled, and that they understand the self-pay fee and payment terms. The clinic uses the confirmation to hold the time slot, prepare for payment at time of service, and reduce last-minute billing confusion.

## How To Complete This Form
Complete the form in order from patient details to confirmation. Enter your legal name, date of birth, phone, and email so staff can match your record and send a confirmation. Select the appointment date and time exactly as listed on your scheduling notice, then enter the provider or clinic name and the type of service. Enter the quoted self-pay amount, choose how you plan to pay, and answer the two acknowledgment questions before signing and dating the form. Submit once per appointment.

## Field-by-Field Explanation
* **Patient Full Name** (`patient_full_name`, text, required): Your full legal name as on your ID. Used to match your chart.
* **Date of Birth** (`patient_date_of_birth`, date, required): YYYY-MM-DD format. Helps verify identity and avoid duplicate records.
* **Phone Number** (`patient_phone`, text, required): Mobile or best contact number for reminders or if the schedule changes.
* **Email Address** (`patient_email`, email, required): Where your confirmation will be sent. Check for typos before submitting.
* **Appointment Date** (`appointment_date`, date, required): The date you were offered and wish to confirm.
* **Appointment Time** (`appointment_time`, time, required): Scheduled start time. Include time-zone notes in Additional Notes if needed.
* **Provider or Clinic Name** (`provider_or_clinic`, text, required): Clinician or site as printed on your appointment letter.
* **Service or Appointment Type** (`service_type`, text, optional): Short description such as consultation, lab review, or procedure.
* **Quoted Self-Pay Fee** (`quoted_fee`, number, required): The total amount quoted by the clinic. Enter numbers only.
* **Intended Payment Method** (`payment_method`, select_one, required): Choose Cash, Credit or Debit Card, Bank Transfer, Payment Plan, or Other.
* **Self-Pay Acknowledgment** (`payment_acknowledgment`, select_one, required): Confirms you understand you are responsible for full payment and that no insurer will be billed. If you select that you need to discuss options, staff will contact you and the appointment is not yet confirmed.
* **Cancellation Policy Acknowledgment** (`cancellation_understanding`, select_one, required): Confirms you have read the clinic's cancellation and no-show fee policy.
* **Additional Notes or Questions** (`additional_notes`, text, optional): Accessibility needs, interpreter request, or questions about fees.
* **Typed Signature** (`confirmation_signature`, text, required): Type your full name to attest the information is accurate.
* **Confirmation Date** (`confirmation_date`, date, required): Today's date.

## Tips
* Have your scheduling letter and fee quote in front of you before you start so dates and amounts match.
* Use a private device and secure connection; do not include credit card numbers in this form — payment is taken separately at the clinic or via its secure payment link.
* If anything is unclear about the fee or cancellation policy, choose the Need to discuss options and wait for staff to confirm rather than confirming with uncertainty.

## Before publishing
Tailor this form to your actual self-pay workflow: verify that the quoted-fee amount, accepted payment methods, and cancellation policy shown here match your posted fee schedule and front-desk scripts, and remove any method you do not accept. This confirmation is an administrative hold on a time slot, not a medical record, guarantee of care, or insurance claim — do not present it as coverage or eligibility, and do not collect card numbers, bank details, or full payment inside the form itself. Store responses with access controls and a clear retention period because they contain health-related appointment data and contact information. Provide links to your privacy notice, financial-hardship or payment-plan application if offered, and the full cancellation policy. A typed name is an acknowledgment of accuracy, not a legally binding electronic signature unless your jurisdiction and system meet those requirements — have counsel review if you need enforceable consent.
