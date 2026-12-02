# Stripe Virtual Course Registration Form - Help Guide

## Purpose
This form registers students for a paid virtual course and collects payment through Stripe. Course organizers use it to capture the student's name, a working email for delivering the access link and receipt, the course they're enrolling in, and their payment method and amount before checkout. It is intended for anyone offering a single-payment online course through Stripe.

## How To Complete This Form
Follow these steps in order:

1.  Enter your first and last name, matching the name on the card you'll pay with.
2.  Provide a working email address, then re-enter it in the Confirm Email field to avoid typos.
3.  (Optional) Add a phone number if you're willing to be contacted about the course.
4.  Select the course you want to enroll in from the dropdown.
5.  Choose how you'll pay the course fee.
6.  Enter the course fee amount you're paying, including any discount.
7.  Confirm your registration details before continuing to the Stripe payment page.
8.  (Optional) Add any questions or special requests in the Notes field.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): Your first name, as it appears on the payment card.
* **Last Name** (`last_name`, text, required): Your last name, as it appears on the payment card.
* **Email** (`email`, email, required): The address where your course access link and receipt will be sent.
* **Phone** (`phone`, text, optional): A number the organizer can use only if they need to reach you about the course.
* **Course** (`course`, select_one, required): The virtual course you're registering for. Choose "Other" if your course isn't listed.
* **Payment Method** (`payment_method`, select_one, required): How you'll pay the course fee at Stripe checkout.
* **Payment Amount** (`payment_amount`, number, required): The fee you're paying for the course, including any discount. This should match the price shown on the course page.
* **Confirm Email** (`confirm_email`, email, optional): Re-entering your email helps catch typos so your access link isn't lost.
* **Confirm Registration** (`confirmation`, select_one, required): A last check that your details are correct before you're taken to payment.
* **Notes** (`notes`, note, optional): Anything else the organizer should know about your registration.

## Before publishing
- Never ask students to type their card number, security code, or full card details into this form. Stripe handles card data securely at checkout, so keep card information out of the form and out of the Notes field.
- Make sure the course options in the dropdown and the payment amount match what is actually shown on your course page and Stripe product, so students are never charged a different fee than they entered.
- Publish a refund or no-refund policy on the course page and mention it on the confirmation step, since payment is collected at the time of registration.
- Only ask for the phone number if you genuinely plan to contact students about the course, and tell them how their data is used.
- Run one real test registration before publishing to confirm the email with the access link goes out and the Stripe payment completes.
