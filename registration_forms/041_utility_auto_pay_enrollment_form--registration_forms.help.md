# Utility Auto-Pay Enrollment Form - Help Guide

## Purpose

This form enrolls a utility customer in automatic payments so the monthly bill is charged to a chosen bank account or card on the due date. It is used by the billing office to verify the service address, confirm the payment method, and record authorization to charge the account.

## How To Complete This Form

Enter the account holder name exactly as on the bill and the full service address. Provide the utility account number, phone, and email for confirmations. Select the provider type, payment method, and frequency, and choose the first billing cycle for auto-pay. Review fees and terms, then type your full name as the authorization signature.

## Field-by-Field Explanation

* **Account Holder Name** (`account_holder_name`, text, required): Name on the utility account.
* **Service Address** (`service_address`, text, required): Street address receiving service.
* **City** (`city`, text, required): City for that address.
* **State** (`state`, text, required): State for that address.
* **ZIP Code** (`zip`, text, required): Postal code.
* **Utility Account Number** (`utility_account_number`, text, required): Number from the bill.
* **Phone Number** (`customer_phone`, text, required): For payment notifications.
* **Email Address** (`customer_email`, email, required): For receipts and confirmations.
* **Utility Provider** (`service_provider`, select_one, required): Type of service to enroll.
* **Payment Method** (`payment_method`, select_one, required): Bank ACH, debit, or credit.
* **Payment Frequency** (`payment_frequency`, select_one, required): Billing interval.
* **Auto-Pay Start Date** (`auto_pay_start_date`, date, required): First cycle to charge automatically.
* **Fee Acknowledgement** (`bank_transfer_fee_ack`, select_one, required): Confirmation about any applicable fees.
* **Authorization Signature** (`authorization`, text, required): Typed full name authorizing charges.
* **Terms and Conditions** (`terms_acknowledged`, select_one, required): Agreement to auto-pay terms.

## Tips

* Double-check the account number digit by digit; a single error routes payment to the wrong account.
* Ensure the bank account or card has sufficient funds or credit at the start date to avoid returned-payment fees.
* Keep a copy of the confirmation email as proof of enrollment and note how to cancel before the next due date.

## Before Publishing

Replace generic provider and fee descriptions with your utility's actual fee schedule, notification timing, and cancellation window, and link the full auto-pay terms. State how payment information will be stored (for example tokenized by the processor), who has access, and how long authorization records are kept. This form records a request to enroll — it does not itself process a payment, guarantee funds transfer, or satisfy regulatory financial-advice requirements; ensure your payment processor and disclosures handle those separately.
