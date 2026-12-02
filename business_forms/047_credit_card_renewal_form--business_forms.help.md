# Credit Card Renewal Request Form - Help Guide

## Purpose
This form requests renewal or reissue of a credit card already on file with a business or service provider. It is used by cardholders whose card is expiring, lost, damaged, or needs information updated, and by the team that verifies identity and processes the renewal. The form collects the cardholder identity, card type, expiration, last four digits for verification, and the billing address needed to confirm the account.

## How To Complete This Form
1. Enter your full name as it appears on the card and your contact email.
2. Select the card type and the current expiration month and year if known. Enter only the last four digits of the card, not the full number.
3. Choose the reason for renewal and confirm your billing address details before submitting.

## Field-by-Field Explanation
* **Renewal Request Information** (`form_header`, note, optional): Guidance noting not to enter full card numbers in this form.
* **Cardholder Full Name** (`customer_name`, text, required): Name as printed on the card.
* **Contact Email** (`customer_email`, email, required): Address for renewal confirmation and secure follow-up.
* **Card Type** (`card_type`, select_one, required): Brand of the card being renewed.
* **Current Expiration Month** (`exp_month`, select_one, optional): Two-digit month from the current card.
* **Current Expiration Year** (`exp_year`, number, optional): Four-digit year from the current card.
* **Last Four Digits on Card** (`last_four`, text, optional): Verification aid only. Leave blank if you prefer to verify by phone.
* **Reason for Renewal** (`renewal_reason`, select_one, required): Why renewal is needed, such as expiring soon or lost.
* **Reference Instruction** (`card_number`, note, optional): Reminder not to enter full card numbers here.
* **Billing ZIP or Postal Code** (`billing_zip`, text, required): Postal code for the billing address.
* **Billing City** (`billing_city`, text, required): City for the billing address.
* **Billing State or Province** (`billing_state`, text, optional): State or region where applicable.
* **Billing Country** (`billing_country`, text, required): Country for the billing address.
* **Billing Address Line 1** (`billing_address_1`, text, required): Street address.
* **Billing Address Line 2** (`billing_address_2`, text, optional): Apartment or suite.

## Before Publishing
This form touches payment-card data and must not be used to collect full card numbers, CVV/CVC codes, or other sensitive authentication data in plain form storage, email, or spreadsheets. Storing such data triggers strict PCI DSS obligations and should only be handled by a certified payments processor with tokenization and encryption. The original draft fields for CVV and full card number have been intentionally removed and replaced with last-four-digits and a warning note. Before publishing, confirm that submissions are encrypted in transit and at rest, limit access to authorized staff, set a short retention period, and route any actual card updates through your secure payment system rather than this form. Do not claim PCI compliance or secure handling unless you have verified it with your processor and security team. If you must collect card updates, link out to the processor-hosted page instead of expanding this form.

## Tips
* Never enter your full card number or CVV in the form or in email. If asked to share full details, request a secure, processor-hosted link instead.
* Double-check billing address spelling to avoid identity-verification failures.
* If the card was lost or stolen, mention that in the reason and contact your issuer directly as well as submitting this request.
