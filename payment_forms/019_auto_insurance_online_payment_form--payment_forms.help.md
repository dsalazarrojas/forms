# Auto Insurance Online Payment Form - Help Guide

## Purpose

This form lets auto insurance policyholders submit a payment request online for premiums, renewals, late fees, or reinstatements. It collects the policyholder's identity, policy number, contact for receipts, and payment authorization so the agency can verify the policy and process the payment through a secure gateway. It is for customers who already hold a policy with the agency.

## How To Complete This Form

1. Enter your full name as it appears on the policy, your policy number, and your email and phone.
2. Enter the payment amount and choose the payment type and method.
3. Provide the name on the card or bank account, the last four digits if paying by card, and the billing ZIP.
4. Confirm authorization, choose whether you want a receipt, and submit — you will receive confirmation by email once the payment is processed.

## Field-by-Field Explanation

* **Policyholder Name** (`policyholder_name`, text, required): Must match the named insured on the declarations page.
* **Policy Number** (`policy_number`, text, required): Your policy identifier — copy it exactly to avoid delay.
* **Email for Receipt** (`email`, email, required): Where the confirmation and receipt will be sent.
* **Phone Number** (`phone`, text, required): For payment issues only.
* **Payment Amount** (`payment_amount`, number, required): USD amount you intend to pay.
* **Payment Type** (`payment_item`, select_one, required): Reason for this payment.
* **Payment Method** (`payment_method`, select_one, required): Card, PayPal, or ACH bank transfer.
* **Name on Card or Account** (`name_on_card`, text, required): Cardholder or bank account holder name.
* **Card Last Four Digits (If Paying by Card)** (`card_last_four`, text, optional): Last four only — never enter the full number, CVV, or expiration here.
* **Billing ZIP Code** (`billing_zip`, text, required): Billing address ZIP for verification.
* **I Authorize This Payment** (`authorize_payment`, select_one, required): Explicit permission to process the charge.
* **Send Me an Email Receipt** (`send_receipt`, select_one, required): Whether you want a copy of the confirmation.

## Tips

* Have your declarations page or ID card in front of you so the policy number is exact.
* If the name or amount does not match what is on file, the agency may contact you before processing.

## Before Publishing

This form collects payment intent — it does not itself charge a card or move money until your payment gateway or accounting team processes it, so describe it as a request that requires verification and confirmation. Never collect full card numbers, expiration dates, CVV codes, or bank account and routing numbers in this form; only the last four digits if needed and otherwise hand off to a PCI-compliant hosted payment page. Confirm that the authorization language matches your agency's merchant agreement and that receipt timing is accurate. Limit access to submissions to staff who need it for payment processing, encrypt storage, and retain records per your financial and insurance data retention policy. Do not imply that submitting the form guarantees coverage, prevents cancellation, or changes policy terms — coverage questions must be directed to a licensed representative.
