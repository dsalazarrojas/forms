# Stripe Donation Form - Help Guide

## Purpose
Website visitors use this form to start a donation to an organization or cause. It collects the donor's name and email for receipts, the donation amount and currency, whether the gift is one-time or recurring, and whether the donor wants to remain anonymous. The form gathers these donation details before the actual payment is processed by the organization's payment provider, such as Stripe.

## How To Complete This Form
1. Enter your name and the email address where you want your receipt sent.
2. Enter the amount you wish to donate and select the currency and frequency.
3. Choose whether you want to give anonymously, add a message if you like, and submit.

## Field-by-Field Explanation

* **Full Name** (`donor_name`, text, required): Enter the name you want to appear on your donation receipt.
* **Email** (`donor_email`, email, required): Enter the email address where your donation receipt should be sent.
* **Donation Amount** (`donation_amount`, number, required): Enter the amount you wish to donate in your chosen currency.
* **Currency** (`currency`, select_one, required): Select the currency your donation is in. Options are USD, EUR, GBP, MXN, CAD, and Other.
* **Donation Frequency** (`donation_frequency`, select_one, required): Select whether this is a one-time gift or a recurring contribution. Options are One-time, Monthly, and Annual.
* **Donate Anonymously** (`anonymous`, select_one, optional): Select whether you want your name shared publicly as a donor. Options are "No, I am happy to be recognized" and "Yes, keep my donation anonymous".
* **Message or Notes** (`donation_notes`, text, optional): Leave a message or let us know how you would like your gift used.

## Before publishing
- Do not add fields that ask for full card numbers, CVV, or card PINs. This form should collect donation details only; the charge itself is handled by your payment provider (for example, Stripe) directly, which keeps card data out of your form submissions.
- Never collect API keys, tokens, or secrets through this form. Those belong in your backend configuration, not in what donors type in.
- Make sure submissions are connected to your payment workflow so that every completed form results in a charge and a receipt sent to the donor's email.
- Confirm that the currencies you offer match what your payment provider accepts, so donations are not declined or mispriced.
- This form collects donor personal data (name and email), so state in your privacy policy how it is used and how long you keep it.

## Tips
* Double-check the amount and currency before submitting, since these cannot always be changed after the charge is made.
* Keep your email address correct; your receipt and any follow-up messages are sent there.
* Use the Message or Notes field to tell the organization what your gift supports.
