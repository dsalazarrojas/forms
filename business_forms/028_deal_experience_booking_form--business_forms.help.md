# Deal Experience Booking Form - Help Guide

## Purpose
This form is for customers booking a promotional or package experience — such as an outdoor adventure, tasting, wellness session, or guided tour — offered under a deal or voucher. It collects guest details, the type of experience desired, preferred date and party size, and agreement to booking terms so the operator can confirm availability and pricing.

## How To Complete This Form
1. Enter your contact information in **First Name**, **Last Name**, **Email Address**, and **Phone Number**.
2. Choose the kind of experience you want in **Experience Type**.
3. Pick when you want to attend with **Preferred Date** and **Preferred Time**, and indicate your party in **Number of Guests**.
4. Add needs in **Special Requests**, enter any **Promo or Deal Code**, and confirm the **Booking Agreement** before submitting.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Your first name for the reservation.
* **Last Name** (`last_name`, text, required): Your last name for the reservation.
* **Email Address** (`email`, email, required): Address for confirmation and updates.
* **Phone Number** (`phone`, text, optional): Number for last-minute coordination.
* **Experience Type** (`experience_type`, select_one, required): Category such as Adventure, Wellness, Dining, Cultural Tour, or Workshop.
* **Preferred Date** (`preferred_date`, date, required): Date you would like to attend.
* **Preferred Time** (`preferred_time`, time, required): Preferred start time on that date.
* **Number of Guests** (`number_of_guests`, number, required): Total participants including yourself.
* **Special Requests** (`special_requests`, text, optional): Dietary, accessibility, or other preferences.
* **Promo or Deal Code** (`promo_code`, text, optional): Voucher or deal code, if applicable.
* **Booking Agreement** (`agreement`, select_one, required): Confirmation that you accept the booking and cancellation terms.

## Before publishing
Replace the generic Experience Type options with your actual catalog of experiences and their availability rules, and link or summarize the real booking terms and cancellation policy your agreement refers to. Clarify that submitting the form is a request — final confirmation, pricing, and deal-code validation depend on availability and the terms at the point of booking. Do not guarantee availability, discounts, or refunds beyond what your policy states, and include a privacy notice for guest contact data.

## Tips
* Book early for peak dates; if your schedule is flexible, mention alternative dates in Special Requests.
* Verify that any promo or deal code is still valid and note its expiration in case the operator needs to confirm pricing.
