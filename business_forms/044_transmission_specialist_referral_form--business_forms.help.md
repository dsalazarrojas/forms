# Transmission Specialist Referral Form - Help Guide

## Purpose
This form refers a customer vehicle to a qualified transmission specialist for diagnosis, repair, or replacement. It is used by service advisors, shop managers, and front-desk staff when an in-house assessment indicates the issue needs specialist attention. The form collects client contact details, vehicle identification, observed symptoms, and the specific service requested so the specialist can triage the case quickly.

## How To Complete This Form
1. Enter the client's full name and best contact phone number.
2. Select the vehicle make and enter the model and year.
3. Choose the primary transmission symptom and select all services being requested.
4. Indicate whether the client has been referred to a specialist before and, if known, add the specialist's phone and email.
5. Use Additional Notes for mileage, warning-light details, or prior repair history, then set the referral date and time before submitting.

## Field-by-Field Explanation
* **Client Full Name** (`client_name`, text, required): Vehicle owner's legal name as it appears on the service record.
* **Contact Phone Number** (`contact_number`, text, required): Best phone number to reach the client about scheduling or follow-up questions.
* **Vehicle Make** (`vehicle_make`, select_one, required): Manufacturer of the vehicle. Choose Other if not listed and clarify in notes.
* **Vehicle Model** (`vehicle_model`, text, required): Model and year, for example Civic 2019 or F-150 2021.
* **Transmission Symptom** (`transmission_problem`, select_one, required): Primary symptom reported or observed. Pick the closest match.
* **Service Requested** (`service_request`, select_multiple, required): All services requested. Use Diagnostic Inspection Only when the exact repair is not yet known.
* **Previously Referred to a Specialist?** (`transmission_specialist`, select_one, optional): Whether this client has had a prior transmission referral.
* **Specialist Phone Number** (`transmission_specialist_phone`, text, optional): Receiving specialist's direct phone number.
* **Specialist Email Address** (`transmission_specialist_email`, email, optional): Receiving specialist's email for records and follow-up.
* **Additional Notes** (`notes`, note, optional): Mileage, fluid condition, prior shop visits, or instructions such as whether a tow is needed.
* **Referral Date** (`date_submitted`, date, required): Date the referral was created.
* **Referral Time** (`time_submitted`, time, optional): Time the referral was submitted.

## Before Publishing
This is an operational referral, not a diagnosis or warranty guarantee. Do not imply that completing the form reserves a repair slot, authorises work, or determines coverage. Customize the make list to match the vehicles you service, review what contact information you store and how long you retain it, and confirm that any specialist contact details you pre-fill are accurate and consented for sharing. If your jurisdiction requires a repair authorization disclosure, add that language outside this form rather than embedding claims inside the field hints.

## Tips
* Confirm the phone number with the client before sending the referral to avoid missed appointments.
* Be specific in Additional Notes about when the symptom occurs (cold start, highway, reverse) to speed up diagnosis.
* If you select Other for make or symptom, always explain in the notes so the specialist does not have to guess.
