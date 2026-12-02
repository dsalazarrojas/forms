# Body Piercing Appointment Request Form - Help Guide

## Purpose
This form lets clients of a body piercing studio request an appointment instead of waiting on a walk-in slot. You describe the piercing you want, where it should sit, and when you would like to come in, and the studio's front desk uses those details to confirm a time with a piercer. It collects your contact information, the piercing type and placement, and your preferred date and time. Submitting it starts the booking conversation — it is not itself a confirmed appointment.

## How To Complete This Form
To complete this form, follow the steps below:

1. Describe the piercing you want in Request Details and Piercing Type, including the exact placement and side.
2. Pick the date (and arrival time) you would like to visit; the studio will confirm what is actually available.
3. Give us at least one working way to reach you — email or phone — and select your preferred contact method.

## Field-by-Field Explanation

* **Request Details** (`piercing_request`, text, required): A short summary of what you want pierced so the studio can prepare.
* **Full Name** (`name`, text, required): Your name as it appears on your government-issued ID; studios must check ID before piercing.
* **Email Address** (`email`, email, required): Used to confirm your appointment and send aftercare instructions.
* **Phone Number** (`phone`, text, optional): A second way for the studio to reach you if email fails.
* **Preferred Date** (`date`, date, required): The day you want to come in. Availability is confirmed by the studio.
* **Preferred Time** (`time`, time, optional): Your preferred arrival time during opening hours.
* **Piercing Type** (`piercing_type`, text, optional): The standard name of the piercing, e.g. nostril, eyebrow, navel.
* **Placement on Body** (`desired_location`, text, optional): The exact spot and side, e.g. "left nostril" or "upper right ear cartilage".
* **Additional Notes** (`reason`, note, optional): Allergies (especially to nickel), existing piercings in the area, or jewelry preferences.
* **Preferred Contact Method** (`contact_method`, select_multiple, optional): How you would like the studio to reach you — phone call, text message, or email.
* **Contact Phone** (`contact_phone`, text, optional): The number to use if you chose phone call or text message.
* **Contact Email** (`contact_email`, email, optional): The address to use if you chose email, if different from the one above.

## Before publishing
- Age and consent rules for piercings vary by state and municipality; many jurisdictions require written parental consent and ID for clients under 18. Confirm your local requirements and add a consent step before accepting bookings through this form.
- Do not present this form as medical advice or claim any health outcome. Aftercare guidance belongs in your official aftercare materials, signed in person.
- Make sure the contact methods you list match how your staff actually follows up, and state clearly on the confirmation page that requests are not confirmed appointments until a piercer accepts them.

## Tips
* Double-check your spelling in the email field — confirmations and aftercare instructions go there.
* If you are under 18, expect the studio to require a parent or guardian present with their own ID.
* Mention metal allergies in Additional Notes so the piercer can discuss jewelry materials before your visit.
