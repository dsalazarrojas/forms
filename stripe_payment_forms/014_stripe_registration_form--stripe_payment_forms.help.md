# Stripe Registration Form - Help Guide

## Purpose
This form registers individuals, teams, or organizations for an event or program and collects the information needed to create the registration and process payment through Stripe. It is used by participants to sign up, provide contact and billing details, and choose a payment method. Organizers use the responses to confirm enrollment and issue receipts.

## How To Complete This Form
1. Enter your full name, email, and phone number.
2. If applicable, add your organization or business name and select your registration type.
3. Enter the event or program you are registering for and your preferred date.
4. Choose your payment method and provide your billing address.
5. Review the terms and refund policy, check the agreement box, and submit. You will be redirected to Stripe to complete payment if you chose card or bank transfer.

## Field-by-Field Explanation
* **Full Name** — Your legal name for the registration record.
* **Email Address** — Used to create or link your account and to send confirmation and receipts.
* **Phone Number** — Optional but helps with verification and day-of contact.
* **Organization or Business Name** — For group or business registrations; leave blank for individual sign-ups.
* **Registration Type** — Whether you are registering as an individual, team, business, or volunteer/staff.
* **Event or Program You Are Registering For** — The specific event, league, or program you want to join.
* **Preferred Registration Date** — When you plan to start or attend.
* **Additional Notes** — Dietary, accessibility, or other requests for the organizer.
* **Preferred Payment Method** — How you will pay; card and bank transfer are handled securely through Stripe, or choose invoice to pay later.
* **Billing Address** — Street address for card verification and invoicing.
* **Agreement to Terms** — You must agree to the event's terms, privacy notice, and refund policy to submit.

## Before Publishing
* **Replace examples before going live:** Update the "Event or Program" placeholder with your actual events, and link the terms and refund policy to the real documents. Remove any registration types or payment options you do not offer.
* **Stripe integration, not just a form field:** Selecting "Credit or debit card via Stripe" does not charge a card by itself. You must connect this form to Stripe Checkout or Payment Links and test a live transaction in test mode before publishing. Never ask respondents to type full card numbers, expiry dates, or CVVs into form text fields.
* **PCI and privacy:** Card data must be handled only inside Stripe's hosted checkout. Store only the registration record and Stripe payment reference in your system, with access limited to staff who need it. Include a privacy notice explaining what data is collected and how long it is retained.
* **Not affiliated with Stripe, Inc.:** This is an independent registration form that uses Stripe as a payment processor. Do not imply endorsement or partnership by Stripe.
