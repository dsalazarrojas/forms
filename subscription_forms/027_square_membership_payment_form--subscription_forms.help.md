# Square Membership Payment Form - Help Guide
## Purpose
Members use this form to pay their membership fee and are then redirected to Square's secure checkout to complete the payment. The membership team uses the information to link the payment to the correct member and membership plan. It collects the member's name, contact details, membership ID and plan, the amount to pay, and their preferred payment method, but it does not collect card numbers, expiry dates, or CVV codes.

## How To Complete This Form
To complete this form, follow these steps:

1. Fill in the required fields with accurate and complete information.
2. Review each field for any specific guidelines or constraints.
3. Submit the form, then finish the payment on Square's checkout page. Your payment is not complete until that last step succeeds.

## Field-by-Field Explanation

* **Introduction** (1, note, optional):
	+ A short note explaining how payment is handled.
* **Full Name** (2, text, required):
	+ Enter your name as it appears on your membership or ID so we can link the payment to the right member.
* **Email** (3, email, required):
	+ Where we send your payment receipt and membership updates.
* **Phone Number** (4, text, optional):
	+ Optional. Used only if our team needs to confirm the payment.
* **Membership ID** (5, text, optional):
	+ Your member number, if you have one. Leave blank if you are signing up for the first time.
* **Membership Plan** (6, select_one, optional):
	+ Choose the plan you are paying for, if you have not already selected one.
* **Payment Amount** (7, number, required):
	+ The amount you are paying, in the currency of your payment.
* **Preferred Payment Method** (8, select_one, optional):
	+ Optional. Tells us how you plan to pay; the actual payment happens on Square's checkout page.
* **I agree to the membership terms and, if this is a recurring plan, the recurring payment terms.** (9, select_one, required):
	+ Read the terms on our membership page before agreeing.
* **Additional Comments** (10, text, optional):
	+ Optional. Anything else our membership team should know about this payment.

## Before publishing
- Never collect or store full card numbers, expiration dates, or CVV codes in this form or in the spreadsheet it feeds. Card entry must happen on Square's PCI-compliant hosted checkout; this form only captures identity, the amount, and a link to the payment. Do not claim that this form is PCI compliant — it is not a payment form in that sense.
- If the membership plan renews automatically, state the amount, billing frequency, and how members can cancel in your published membership terms, and link those terms from this form.
- Reconcile each submission to the corresponding Square payment (for example, by receipt email or transaction ID) so a member who submits the form but does not finish checkout can be followed up with.
- Store contact details according to your privacy policy and do not add members to marketing lists unless they opted in separately.
