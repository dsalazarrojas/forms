# Old 7 Barber Shop Customer Appointment Form - Help Guide

## Purpose
This form books a customer appointment at Old 7 Barber Shop for hair and grooming services. It is used by clients to share contact details, preferred timing, and the service they want so barbers can prepare and hold the chair. Shop staff use it to confirm availability and coordinate the day's schedule.

## How To Complete This Form
Enter your full name, phone, and optional email, then choose your preferred date and time within the shop's posted hours. Select the service you want and your barber preference, or choose No Preference if any barber is acceptable. Choose how you would like to be contacted for confirmation, add any notes about style or needs, and submit once per appointment.

## Field-by-Field Explanation
* **Full Name** (`customer_full_name`, text, required): Your name as you would like to be addressed at the shop.
* **Phone Number** (`customer_phone`, text, required): Best number for confirmation or delay notices.
* **Email Address** (`customer_email`, email, optional): Optional confirmation channel. Leave blank for phone-only contact.
* **Preferred Date** (`appointment_date`, date, required): Your first-choice appointment date.
* **Preferred Time** (`appointment_time`, time, required): Desired start time. Actual time is confirmed by staff.
* **Service Requested** (`service_requested`, select_one, required): Haircut, Haircut and Beard Trim, Beard Trim or Shave, Haircut and Shave, or Kids Haircut.
* **Preferred Barber** (`barber_preference`, select_one, optional): Select a specific barber or No Preference.
* **Preferred Contact Method** (`contact_method`, select_one, required): Phone, Text Message, or Email for confirmation.
* **Additional Notes** (`additional_notes`, text, optional): Style references, accessibility needs, or other details for the barber.

## Tips
* Arrive a few minutes early with a reference photo if you have a specific cut in mind — it helps the barber match expectations quickly.
* If you provided an email, check your spam folder for the confirmation before calling the shop.
* For kids' cuts, note the child's age in the notes so staff can allocate the right chair and time.

## Before publishing
Update service names, barber options, and shop hours to match your actual menu and roster — replace generic Barber 1/2/3 placeholders with real names or remove the preference question. This is a request, not a guaranteed booking until staff confirm by your chosen contact method; link to posted hours, pricing, and your cancellation or no-show policy. Store client contact data with limited access and a clear retention period, and do not collect employee information through this customer-facing form.
