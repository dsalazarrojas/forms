# Chit Shoot - Help Guide

## Purpose

A chit is a rotating savings scheme in which members contribute a fixed amount each month, and one member receives the pooled prize during each cycle. This form collects everything a prospective member needs to join a chit — personal details, their preferred chit amount and duration, payment instructions, nominee information, and guarantor details that the organizer uses to approve membership. Organizers review the submitted information to verify the applicant, set up their monthly contribution, and contact the guarantor before finalizing the slot.

## How To Complete This Form

1. Fill out the form with accurate information for each field.
2. Review your submissions before submitting the form.
3. Ensure all required fields are filled.
4. Submit the completed form.

## Field-by-Field Explanation

- **Participant Information**: Provide your basic details so the organizer can identify you.
  - **First Name** (`participant_first_name`, text, required): Enter your legal first name.
  - **Last Name** (`participant_last_name`, text, required): Enter your legal last name.
  - **Email Address** (`email`, email, required): Enter a valid email address where you want chit updates sent.
  - **Phone Number** (`phone`, text, required): Enter a phone number where the organizer can reach you.
  - **Address** (`address`, text, optional): Your street, city, state, and zip code.
  - **Date of Birth** (`date_of_birth`, date, optional): Your date of birth, used to verify your identity.
  - **Age** (`age`, number, optional): Your age at the time of this application.

- **Chit Details**: Choose the chit you want to join.
  - **Preferred Chit Amount** (`chit_amount`, select_one, required): Select the amount you would like in your chit.
  - **Preferred Duration** (`chit_duration`, select_one, required): Choose how long the chit will run.
  - **Monthly Payment Amount** (`monthly_payment`, number, required): Enter the amount you will contribute each month.
  - **Preferred Prize Month** (`prize_month_preference`, select_one, required): Choose when you would like to receive the prize, or select Auction to let the prize go to the highest bidder in the cycle.

- **Nominee Information**: Designate who would take over the chit in your place.
  - **Nominee Name** (`nominee_name`, text, required): Enter the name of the person who will receive the chit if something happens to you.
  - **Relationship to Nominee** (`nominee_relationship`, text, required): Describe your relationship to the nominee.
  - **Nominee Contact** (`nominee_contact`, text, optional): A phone number or email where the nominee can be reached.

- **Payment Information**: Tell the organizer how you will pay.
  - **Preferred Payment Method** (`payment_method`, select_one, required): Select how you prefer to pay your monthly contribution.
  - **Bank Name** (`bank_name`, text, optional): Your bank's name, if paying by bank transfer or auto-debit.
  - **Account Number** (`account_number`, text, optional): Your account number, if paying by bank transfer or auto-debit.
  - **Preferred Payment Date** (`payment_date`, number, optional): The day of the month you prefer to pay.

- **Guarantor Details**: Your application requires a guarantor for approval.
  - **Guarantor Name** (`guarantor_name`, text, required): Enter the full name of your guarantor.
  - **Guarantor Contact** (`guarantor_contact`, text, required): A phone number where the guarantor can be reached.
  - **Guarantor Address** (`guarantor_address`, text, optional): The guarantor's street address, city, and postal code.

- **Additional Information**: Add anything else the organizer should know.
  - **How Did You Hear About This Chit** (`how_did_you_hear`, select_one, optional): Select how you heard about the program.
  - **Have you participated in a chit before?** (`previous_membership`, select_one, optional): Confirm whether you have participated in a chit before.
  - **Special Requests or Comments** (`special_requests`, text, optional): Enter any special requests or comments.
  - **I agree to the terms and conditions** (`terms_agreement`, select_one, required): Confirm you understand and agree to the terms and conditions.
  - **Participant Signature** (`participant_signature`, text, required): Type or draw your signature to confirm the details you provided.
  - **Date of Signup** (`signup_date`, date, required): Enter today's date.

## Before publishing

- **Verify the chit terms with your legal or compliance team first**: Chit schemes are regulated in many jurisdictions (for example, chit funds in India fall under the Chit Funds Act and require registration and a subscriber agreement). Confirm that your terms, prize cycle, and contribution schedule are compliant before you collect member data.
- **Decide who is eligible and confirm the guarantor rule**: The form marks the guarantor as required for approval — make sure that policy is deliberate and that applicants know their guarantor will be contacted. Confirm the minimum-age and residency requirements that apply to your chit.
- **State that amounts are examples, not offers**: The chit amounts and durations listed are sample options. If you offer different values, update the options in the form so members never select a plan you don't actually offer.
- **Guard the financial and identity data**: This form collects date of birth, bank account numbers, and guarantor contact details. Limit who can view submissions, use a secure connection, and do not store account numbers longer than needed.
- **Block submission when someone does not agree**: Make the "No, I do not agree" option on the terms field block submission, so no application is accepted without consent.
- **This is a template, not financial advice**: Review it with your organizer and legal counsel. The form itself does not guarantee chit registration or regulatory approval.

Note: This help guide is based on the provided YAML fields, and explanations are provided for every field to make the user understand the purpose and usage of each field.
