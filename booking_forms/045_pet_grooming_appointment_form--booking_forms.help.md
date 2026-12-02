# Pet Grooming Appointment Form - Help Guide

## Purpose
This form lets pet owners request a grooming appointment for a specific animal and service. It is used by clients who need a bath, haircut, nail trim, or specialty treatment for their dog, cat, or small animal. The form collects owner contact details, pet information, service preferences, and preferred date and time so the groomer can confirm availability and prepare safely.

## How To Complete This Form
1. Enter your contact details and your pet's name, type, and breed.
2. Select the main grooming service and any add-ons you want included.
3. Choose your preferred date and time, then share any medical or behavioral notes and whether vaccinations are current before submitting.

## Field-by-Field Explanation
* **Owner Full Name** (`owner_name`, text, required): Primary contact who will drop off and pick up the pet.
* **Phone Number** (`phone`, text, required): Best number for confirmation or if we need to reach you during the appointment.
* **Email Address** (`email`, email, optional): For confirmation and reminder messages.
* **Pet Name** (`pet_name`, text, required): Name as it should appear on the appointment.
* **Pet Type** (`pet_type`, select_one, required): Species of the animal coming in.
* **Breed** (`pet_breed`, text, optional): Helps estimate coat type and grooming time.
* **Pet Age and Weight** (`pet_age_weight`, text, optional): Approximate age and weight for handling and sizing.
* **Service Requested** (`service_type`, select_one, required): Main grooming package. Add-ons are selected separately.
* **Add-On Services** (`add_ons`, select_multiple, optional): Extras like teeth brushing or flea treatment. Leave blank if not needed.
* **Preferred Appointment Date** (`appointment_date`, date, required): First-choice date; your groomer will confirm.
* **Preferred Appointment Time** (`appointment_time`, time, optional): First-choice time; note an alternative in Special Instructions if you have one.
* **Medical or Behavioral Notes** (`medical_notes`, text, optional): Share anything affecting safe handling — allergies, skin issues, anxiety, or bite history.
* **Vaccinations Up to Date?** (`vaccination_current`, select_one, optional): Helps the salon verify eligibility before the visit.
* **Special Instructions** (`special_instructions`, text, optional): Coat preferences, products to avoid, or an alternative date and time.

## Before Publishing
Update the service list, durations, and prices on your booking page to match what this form offers — remove any add-on your staff does not actually perform, and add a note if certain services require veterinary referral. Require proof of current rabies vaccination at check-in for dogs and cats and state that policy clearly alongside the form; this form asks about status but is not itself verification. Handle contact and pet health information as private client data: limit access to grooming staff, retain only as long as needed for appointments and safety, and allow clients to request deletion. Make clear that submission is a request, not a confirmed booking, and describe how and when you will confirm, reschedule, or apply your no-show and cancellation policy.
