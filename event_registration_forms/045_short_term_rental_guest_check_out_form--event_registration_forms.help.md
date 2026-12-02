# Short Term Rental Guest Check Out Form - Help Guide

## Purpose
This form is used by short-term rental hosts and property managers to record the moment a guest checks out of a property. It captures who the guest is, when they left, any additional charges, and the final payment details so the booking can be closed out accurately. It also captures the guest's feedback before they leave. Use it for every check-out so records stay consistent across bookings.

## How To Complete This Form

1. Enter the guest's name and email — these are required.
2. Select the date the guest checked out; add the time they returned the keys if you record it.
3. If the stay incurred extra costs (cleaning, damage, late fees), enter the amount under Additional Charges.
4. Select the guest's Payment Status. If anything was paid, choose the Payment Method and enter the payment date and amount.
5. Note any feedback the guest gave and any comments about the property's condition.
6. Submit the form after the guest has returned the keys and the property has been checked.

## Field-by-Field Explanation

* **Guest Check Out** (`check_out_intro`, note, optional): The instructions shown at the top of the form.
* **Guest Name** (`guest_name`, text, required): The full name of the guest who is checking out.
* **Guest Email** (`guest_email`, email, required): The email used to book the stay, for sending the receipt or follow-up.
* **Guest Phone** (`contact_phone`, text, optional): A phone number to reach the guest if there are questions after check-out.
* **Check Out Date** (`check_out_date`, date, required): The date the guest left the property.
* **Check Out Time** (`check_out_time`, time, optional): The time the keys were returned and the property was vacated.
* **Host Name** (`host_name`, text, optional): The host or property manager completing the check-out.
* **Additional Charges** (`additional_charges`, number, optional): Extra fees such as cleaning, damage, or late charges; leave blank if there are none.
* **Payment Status** (`payment_status`, select_one, required): Whether the stay is Paid, Partially Paid, or Unpaid.
* **Payment Method** (`payment_method`, select_one, optional): How the guest paid — Cash, Credit Card, Debit Card, Bank Transfer, Payment App, or Other.
* **Payment Date** (`payment_date`, date, optional): The date the payment was received.
* **Payment Time** (`payment_time`, time, optional): The time the payment was received.
* **Total Amount Paid** (`payment_total`, number, optional): The total collected, including any additional charges.
* **Guest Feedback** (`guest_feedback`, text, optional): Feedback the guest shared about the stay.
* **Comments** (`comments`, text, optional): Internal notes about property condition, key return, or anything else relevant.

## Before Publishing
If this form collects guest contact details and payment information, make sure it complies with your platform's and jurisdiction's data-protection rules for short-term rentals (for example, storing card information through a secure payment processor rather than in the form). Do not imply that this form creates a binding contract or a damage waiver — it only documents the check-out. Only ask for the payment details you actually need, and keep payment and personal data separate from public-facing answers. Review the Additional Charges and Payment Status fields before use to confirm they match the way you bill guests.
