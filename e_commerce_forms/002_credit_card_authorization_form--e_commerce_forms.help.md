# Credit Card Authorization Form - Help Guide

## Purpose

This form is used by a business to obtain written authorization from a cardholder before charging a credit card. It collects the cardholder's contact and billing information, the card details needed to run the charge, the authorized amount, and an explicit statement that the cardholder approves the payment. It is a consent and record-keeping tool, not a substitute for a PCI-compliant payment gateway.

## How To Complete This Form

1. Enter the cardholder's full name and a working email address where the receipt should be sent.
2. Select the card network, then enter the card number, expiration date, and security code.
3. Fill in the billing address exactly as it is registered to the card so the charge is not declined.
4. Enter the exact amount to be authorized and a short description of the transaction.
5. Read the authorization statement and select "I authorize" to confirm you approve the charge.

## Field-by-Field Explanation

* **Customer Name** (required): Enter the cardholder's full name exactly as it appears on the credit card.
* **Customer Email** (required): Provide the email address where the authorization confirmation and receipt should be sent.
* **Phone Number** (optional): Enter a phone number where you can be reached if the transaction needs to be confirmed.
* **Card Type** (required): Select the network of the card you are using for this payment (Visa, Mastercard, American Express, or Discover).
* **Card Number** (required): Enter the full card number as digits only, with no spaces or dashes.
* **Expiration Date** (required): Select the month and year the card expires.
* **Security Code (CVV)** (required): Enter the 3-digit security code on the back of the card (4 digits for American Express).
* **Billing Address** (required): Enter the street address that is registered to this credit card.
* **Billing City** (required): Enter the city of the billing address registered to this card.
* **Billing State** (required): Enter the state or province of the billing address registered to this card.
* **Billing ZIP Code** (required): Enter the postal or ZIP code of the billing address registered to this card.
* **Billing Country** (required): Enter the country of the billing address registered to this card.
* **Authorization Amount** (required): Enter the total amount you authorize to be charged to this card.
* **Transaction Description** (optional): Briefly describe what this charge is for, such as an order number or invoice reference.
* **Cardholder Authorization** (required): Select "I authorize" to confirm that you are the cardholder and you approve this charge.
* **Additional Notes** (optional): Add any other information the team should know about this authorization request.

## Before publishing

This form collects full credit card numbers and security codes, which are sensitive data with strict handling rules. Before publishing, confirm with your payment or compliance team whether your business is permitted to collect card details through a form at all, and whether you have the PCI DSS controls in place to store or transmit them. Never store CVV numbers after a transaction, and make sure the form does not imply that submitting it guarantees PCI compliance or a successful charge. If you only need to take payments, consider routing customers to a PCI-compliant payment gateway instead of collecting card data directly. Keep the authorization amount field required so no charge can exceed what the cardholder approved, and retain submitted forms for as long as your refund or dispute policy requires.
