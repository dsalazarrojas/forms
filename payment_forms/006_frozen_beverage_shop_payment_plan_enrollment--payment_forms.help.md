# Frozen Beverage Shop Payment Plan Enrollment - Help Guide

## Purpose
This form enrolls customers of the frozen beverage shop in a payment plan so they can pay for a drink package in installments rather than all at once. It is filled out by the customer (or by staff on the customer's behalf) at the counter or online. The form collects the customer's contact and billing details, the payment schedule they want, and their agreement to the plan terms.

## How To Complete This Form

1. Enter your full name, email, and phone number so we can send reminders and confirm enrollment.
2. Choose a payment schedule (weekly, biweekly, or monthly) and how many payments the plan will take.
3. Pick your first payment date and enter the billing address associated with your payment account.
4. Tell us how you will pay, then confirm you agree to the plan terms.
5. Review your enrollment details and submit.

## Field-by-Field Explanation

* **Full Name** (`full_name`, `text`, required): The name of the customer enrolling in the plan.
* **Email Address** (`email`, `email`, required): Where payment reminders and plan updates are sent.
* **Phone Number** (`phone`, `text`, required): Used to confirm enrollment and send payment reminders. No text marketing.
* **Payment Schedule** (`plan_schedule`, `select_one`, required): How often you will make a payment. Choose one:
	+ Weekly Payments
	+ Biweekly Payments
	+ Monthly Payments
* **Number of Payments** (`number_of_payments`, `select_one`, required): How many payments complete the plan. Choose one:
	+ 3 payments
	+ 6 payments
	+ 12 payments
* **First Payment Date** (`first_payment_date`, `date`, required): When your first payment is due. Later payments are spaced per your chosen schedule.
* **Billing Address** (`billing_address`, `text`, required): The street address associated with your payment account.
* **How You Will Pay** (`payment_method`, `select_one`, required): How the payments will be made. Choose one:
	+ Card on file at the shop
	+ Pay in person at the counter
	+ Other arrangement
* **I Agree to the Payment Plan Terms** (`agree_to_terms`, `select_one`, required): Confirms you agree to the terms. Choose one:
	+ I Agree
	+ Do Not Agree
* **Comments or Questions** (`comments`, `text`, optional): Anything the shop should know about your enrollment.

## Tips

* Check the exact amounts and the cancellation policy at the counter before submitting — this form confirms enrollment, it does not set the amounts.
* Make sure your billing address matches the address your card issuer has on file to avoid declined payments.
* You will need to select "I Agree" to complete enrollment; if you select "Do Not Agree", your plan will not be set up.

## Before publishing

- This form is a payment plan enrollment request, not a loan or credit agreement. Do not describe it as financing, credit, or a lending product, and do not imply that enrollment is guaranteed or approved until shop staff confirm it.
- Never collect card numbers, CVV, or full card data in this form — that would create PCI-DSS scope. Collect "card on file" as a method, not the card details themselves.
- Have a staff member or legal review the actual plan terms (amounts, schedule, cancellation, late payment policy) and keep them posted so the agreement field in this form is accurate.
- Add a line stating that this form alone is not binding and the plan takes effect once the shop confirms enrollment.
