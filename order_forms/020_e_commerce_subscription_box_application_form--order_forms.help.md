# E-Commerce Subscription Box Application Form - Help Guide
## Purpose
This form lets customers apply to subscribe to your e-commerce subscription box. Customers use it to pick a box plan, choose how often boxes arrive, and provide the contact, delivery, and billing details needed to start their subscription. It collects the customer's name and email, their chosen plan and payment method, the delivery address, and optional billing information so you can fulfill the first box and charge recurring payments.

## How To Complete This Form
To complete this form, follow these steps:

1. Fill in the required fields with accurate and complete information.
2. Review each field for any specific guidelines or constraints.
3. Double-check your email, delivery address, and payment details before submitting, because mistakes can delay your first box.

## Field-by-Field Explanation

* **First Name** (1, text, required):
	+ Enter your legal first name exactly as it appears on the card or account you will pay with.
* **Last Name** (2, text, required):
	+ Enter your legal last name as it appears on the payment card or account.
* **Email** (3, email, required):
	+ We send your confirmation, tracking numbers, and renewal receipts here, so use an address you check regularly.
* **Phone Number** (4, text, optional):
	+ Optional. Provide it only if a courier may need to reach you about a delivery.
* **Payment Method** (5, select_one, required):
	+ Choose how you will pay for each renewal, such as credit card or PayPal.
* **Subscription Plan** (6, select_one, required):
	+ Pick how often you want a box. You can upgrade, downgrade, or cancel later.
* **Delivery Address** (7, text, required):
	+ Street address where every box should be shipped.
* **Delivery City** (8, text, required):
	+ City for the delivery address.
* **Delivery State** (9, text, required):
	+ State or province for the delivery address.
* **Delivery Postal Code** (10, text, required):
	+ ZIP or postal code for the delivery address.
* **Delivery Country** (11, text, required):
	+ Country where the box will be delivered. Confirm we ship to your country before submitting.
* **Subscription Start Date** (12, date, optional):
	+ The date you want the first box shipped. Leave blank to start on the next billing cycle.
* **Subscription End Date** (13, date, optional):
	+ Leave blank for an ongoing subscription. Enter a date only if you want a fixed-term subscription.
* **Subscription Status** (14, select_one, optional):
	+ Usually left as Active. Choose Inactive only if this application is for a paused or one-time order.
* **Payment Amount** (15, number, optional):
	+ The price is normally set by your chosen plan, so leave blank unless you were quoted a different amount.
* **Payment Date** (17, date, optional):
	+ The date your first payment is charged. Leave blank to use today's date.
* **Total Payments** (18, number, optional):
	+ The number of boxes this application covers. Leave blank for an ongoing subscription.
* **Payment Terms** (19, note, optional):
	+ Review the renewal cadence and cancellation policy shown here before submitting.
* **Notes** (20, note, optional):
	+ Optional. Add delivery instructions or anything else we should know.
* **Billing Name** (21, text, optional):
	+ Name on the card or account used to pay. Leave blank if it matches your name.
* **Billing Address** (22, text, optional):
	+ The address your payment provider has on file. Leave blank if it matches your delivery address.
* **Billing City** (23, text, optional):
	+ City for the billing address. Leave blank if it matches your delivery city.
* **Billing State** (24, text, optional):
	+ State or province for the billing address. Leave blank if it matches your delivery state.
* **Billing Postal Code** (25, text, optional):
	+ ZIP or postal code for the billing address. Leave blank if it matches your delivery postal code.

## Before publishing
- Connect this form to your live payment processor (Stripe, PayPal, or your checkout provider) and run a test payment in sandbox mode before going live. This form collects payment method and billing details, so a broken checkout link means orders fail silently.
- State your renewal cadence and cancellation policy in your store terms and link to them from the Payment Terms note, so customers know what they agree to when the subscription renews automatically.
- Explain in your privacy policy how contact and billing data is used and how long it is kept. If you store card data, follow your payment processor's data-security requirements; do not claim PCI compliance in this form unless you are actually certified.
- Confirm the list of countries you actually ship to and make sure the Delivery Country field matches it, so you do not take orders you cannot fulfill.
- Check your region's consumer-protection rules on recurring billing before enabling automatic renewals.
