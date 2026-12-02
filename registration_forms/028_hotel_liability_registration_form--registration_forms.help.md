# Hotel Liability Registration Form - Help Guide
## Purpose
This form is for hotel guests to register on arrival and confirm they have read the hotel's liability and safety terms. Front desk staff collect it at check-in to record who is staying in each room, how to reach them, and who to contact in an emergency. The signed copy also documents that the guest acknowledged the hotel's rules about valuables and property responsibility.
## How To Complete This Form
1. Enter the guest's name and contact details, plus the check-in and check-out dates.
2. Read the hotel's liability and safety terms, then select "Yes" to accept them and to confirm you will store valuables in the room safe or front desk deposit box.
3. Provide an emergency contact who the hotel can reach if needed.
4. Type your full name to sign, enter today's date, and hand the form to front desk staff.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): Enter the guest's first name as it appears on their ID.
* **Last Name** (`last_name`, text, required): Enter the guest's last name as it appears on their ID.
* **Email Address** (`email`, email, required): Enter the address where the hotel can send stay confirmations.
* **Phone Number** (`phone_number`, text, required): Enter the best number to reach the guest during the stay.
* **Room Number** (`room_number`, text, optional): Front desk staff record the assigned room here.
* **Check-In Date** (`check_in_date`, date, required): Enter the arrival date.
* **Check-Out Date** (`check_out_date`, date, required): Enter the planned departure date.
* **I understand and accept the hotel's liability and safety terms** (`accept_liability_terms`, select_one, required): Select "Yes" to accept the terms shown at check-in.
* **I will store valuables in the room safe or front desk deposit box** (`valuables_declaration`, select_one, required): Select "Yes" if the guest agrees to keep valuables in the safe.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Enter the full name of someone the hotel can contact in an emergency.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Enter the phone number of that emergency contact.
* **Relationship to Guest** (`emergency_contact_relation`, text, optional): Note how the contact relates to the guest (spouse, parent, friend, etc.).
* **Guest Signature** (`guest_signature`, text, required): Type the guest's full name to sign.
* **Date Signed** (`signature_date`, date, required): Enter today's date.
* **Hotel Representative Signature** (`hotel_signature`, text, optional): Front desk staff sign here after reviewing the form.
* **Special Requests** (`special_requests`, text, optional): Note accessibility needs or room preferences, if any.

## Before publishing
Review the liability and safety terms with your legal counsel before publishing this form, because many jurisdictions limit how much a hotel may disclaim responsibility for guest injury or loss, and waiver language that is too broad may not be enforceable. Confirm that collecting guest and emergency-contact details complies with your privacy and data-protection obligations, and keep signed forms for the same retention period you use for other check-in records. Typing a name into the guest signature field is treated as a digital signature, so make sure your hotel policy and local law accept this in place of a handwritten signature. If guests who decline the terms still need to be accommodated, arrange a process for that case instead of leaving the form incomplete.
