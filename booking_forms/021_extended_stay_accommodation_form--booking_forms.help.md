# Extended Stay Accommodation Booking Form — Help Guide

## Purpose

This form collects booking details for guests planning an extended stay of several nights or weeks at a hotel, serviced apartment, or corporate housing property. It is used by travelers, relocating employees, and corporate travel coordinators to request dates, accommodation type, and billing preferences. The information helps the property confirm availability, assign a suitable unit, and arrange payment without handling raw card data in the form.

## How to Complete This Form

1. Enter your full name, email address, and phone number so the property can confirm your reservation.
2. Select your check-in and check-out dates and, if known, your estimated arrival time.
3. Choose your accommodation type, room preference, and purpose of stay, and add any special requests such as housekeeping frequency or accessibility needs.
4. Select your preferred payment method and provide a billing address if you want correspondence sent there, then submit the form and watch for a confirmation email.

## Field-by-Field Explanation

* **Guest Full Name** (`guest_name`, text, required): Your full legal name as on your ID.
* **Email Address** (`email`, email, required): Where the booking confirmation and any payment link will be sent.
* **Phone Number** (`phone`, text, required): A number where staff can reach you about the booking.
* **Check-In Date** (`check_in_date`, date, required): Your planned arrival date.
* **Check-Out Date** (`check_out_date`, date, required): Your planned departure date.
* **Estimated Arrival Time** (`check_in_time`, time, optional): Approximate time you expect to arrive.
* **Number of Guests** (`number_of_guests`, number, required): Total occupants for the stay.
* **Accommodation Type** (`accommodation_type`, select_one, required): Studio, one-bedroom suite, two-bedroom suite, or corporate apartment.
* **Room Preference** (`room_preference`, select_one, optional): Standard, deluxe, accessible, or no preference.
* **Purpose of Stay** (`stay_purpose`, select_one, optional): Reason for the extended stay, used for service planning.
* **Special Requests or Accessibility Needs** (`special_requests`, text, optional): Housekeeping, pet, kitchen, or accessibility requests.
* **Preferred Payment Method** (`payment_preference`, select_one, required): How you intend to pay — card details are collected later via a secure payment system, not in this form.
* **Billing Address** (`billing_address`, text, optional): Street address for billing correspondence.
* **City** (`city`, text, optional): City for the billing address.
* **State / Province** (`state_province`, text, optional): State, province, or region.
* **ZIP / Postal Code** (`zip_code`, text, optional): Postal code for the billing address.
* **Country** (`country`, text, optional): Country for the billing address.
* **How Did You Hear About Us?** (`how_heard`, select_one, optional): Source of referral, used for outreach analysis.

## Before Publishing

Do not collect full credit card numbers, CVVs, or other card security codes through this form — that data requires PCI DSS-compliant handling and must be taken via your payment processor, a hosted payment link, or at check-in, never as plain form fields. If you need a deposit to hold an extended stay, state the amount, refund policy, and cancellation window clearly on the page that hosts the form. Extended stays may trigger local lodging-tax or tenancy rules after a threshold (commonly 28–30 nights); confirm the correct tax treatment and any registration requirements with local authorities rather than implying a tax status in the form itself. Keep billing data access restricted to staff who need it and retain booking records only as long as your privacy policy states.
