# Golf Performance Training Agreement - Help Guide

## Purpose

This agreement records the terms between a golfer (or a junior player's family) and a coach for a defined performance training program. It captures who is being trained, which services are included, the program dates, the fee, and how payment will be made. Both parties sign it so expectations about scheduling, cancellations, and refunds are written down before the first lesson.

## How To Complete This Form

1. Enter the client's full name and mailing address.
2. Add a contact person if scheduling and payments are handled by someone else, such as a parent.
3. Provide a contact email and phone number for confirmations and weather-related changes.
4. Enter the coach's name and indicate whether their teaching certification is current.
5. Check every service included in the program and describe any custom services.
6. Set the start date, end date, total fee, and payment plan.
7. Read the terms summary, accept the terms, and sign by typing your full legal name.

## Field-by-Field Explanation

* **Client Full Name** (`client_info`, `text`, required): The golfer entering the program; use the player's own name even when a parent completes the form.
* **Client Address** (`client_info_address`, `text`, optional): Mailing address for invoices and correspondence.
* **Contact Person** (`contact_person`, `text`, optional): The person handling scheduling and payments if that is not the client.
* **Contact Email** (`contact_email`, `email`, required): Where session confirmations, schedule changes, and invoices are sent.
* **Contact Phone** (`contact_phone`, `text`, optional): A daytime number for urgent rescheduling such as weather cancellations.
* **Coach Full Name** (`coach_info`, `text`, required): The instructor delivering the program.
* **Coach Certification Current** (`coach_license`, `select_one`, optional): Yes if the coach holds a current PGA, LPGA, or equivalent teaching certification.
* **Additional Coaching Services** (`coaching_services`, `text`, optional): Custom services outside the standard checklist, such as on-course playing lessons.
* **Services Included in This Program** (`services_offered`, `select_multiple`, required): Every service covered by the agreed fee, from swing analysis to fitness screening.
* **Program Start Date** (`program_start_date`, `date`, required): First day of the training period.
* **Program End Date** (`program_end_date`, `date`, required): Last day of the training period.
* **Program Duration in Weeks** (`program_duration`, `number`, optional): Total program length in weeks.
* **Program Fee (USD)** (`program_fees`, `number`, required): Total agreed fee before payment-plan adjustments.
* **Payment Plan** (`payment_plan`, `select_one`, required): Paid in full at signing, monthly installments, or pay per session.
* **Payment Notes** (`payment_details`, `text`, optional): Installment amounts, due dates, or agreed late-payment terms.
* **Terms of Service Summary** (`terms_of_service`, `note`): A read-only summary covering cancellation, refunds, weather makeups, and liability assumptions.
* **Terms Acceptance** (`agreements_signed`, `select_one`, required): Confirms you have read and accept the summarized terms.
* **Client Signature** (`client_signature`, `text`, required): Type your full legal name to sign electronically.
* **Coach Countersignature** (`coach_signature`, `text`, optional): Completed by the coach when countersigning.
* **Date of Signing** (`date_of_signing`, `date`, required): The date the client signed.

## Tips

* Make sure the services checklist matches what you actually discussed with the coach; anything unchecked is not part of the fee.
* If you expect to travel or miss weeks for school or work, note it in Payment Notes so makeup sessions can be planned up front.
* Keep the confirmation email of this signed agreement with your records for the life of the program.

## Before Publishing

* Have the full terms of service reviewed by a qualified attorney in your state; this form records an agreement but does not by itself create an attorney-reviewed contract or satisfy local consumer-protection requirements.
* Typed-name signatures are convenient but check whether your jurisdiction and payment processor recognize electronic signatures for coaching contracts.
* If your program includes fitness screening, collect medical clearance or a health disclosure separately; this form does not capture medical information.
* State your refund and cancellation policy in the terms summary itself, and comply with any local auto-renewal notice rules if you offer recurring installments.
