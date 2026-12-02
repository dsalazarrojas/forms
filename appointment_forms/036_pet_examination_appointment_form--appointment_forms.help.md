# Pet Examination Appointment Form

## Purpose
This form lets pet owners request a veterinary examination appointment for a specific animal. It is used by the owner or authorized contact to provide their information, describe the pet and the reason for the visit, and propose a preferred date and time. The clinic uses the details to triage urgency, assign the appropriate clinician, and confirm the appointment.

## How to Complete This Form
1. Enter your name, email, and phone number.
2. Provide your pet's name, species, breed, and age if known.
3. Select the reason for the visit and describe any symptoms or concerns.
4. Choose your preferred date and time window, note any handling instructions, and submit.

## Field-by-Field Explanation
* **Owner Full Name** (`owner_name`, text, required): The person responsible for the pet on the day of the visit.
* **Email Address** (`email`, email, required): For confirmation and any preparation instructions.
* **Phone Number** (`phone`, text, required): A number where you can be reached if the time needs to change.
* **Pet Name** (`pet_name`, text, required): Your pet's name as you would like it called at the clinic.
* **Species** (`species`, select one, required): Dog, Cat, Bird, Small mammal, Reptile, or Other.
* **Breed** (`breed`, text, optional): Breed if known.
* **Pet Age** (`pet_age`, text, optional): Approximate age in years or months.
* **Reason for Visit** (`reason_for_visit`, select one, required): Routine check-up, vaccination, illness, injury, follow-up, or other.
* **Symptoms or Concerns** (`symptoms_notes`, text, optional): Brief details that help the team prepare (e.g., "vomiting for 2 days, less active").
* **Preferred Appointment Date** (`preferred_date`, date, required): Your first-choice date.
* **Preferred Appointment Time** (`preferred_time`, time, optional): Preferred time window; final time will be confirmed.
* **Special Instructions** (`special_instructions`, text, optional): Handling needs, carrier, anxiety, or aggression notes for staff safety.

## Before Publishing
Update species and reason options to match the patients your practice sees and remove any category you do not treat. This form is for scheduling routine and non-critical examinations only — it is not an emergency triage service and does not provide a diagnosis; publish a separate emergency number and state that owners with urgent symptoms should call, not submit the form. Do not imply a guaranteed appointment time, diagnosis, or treatment outcome, and keep owner contact and pet health details private and accessible only to clinic staff. Confirm the final appointment and any preparation (fasting, samples, carrier) by phone or email after submission.
