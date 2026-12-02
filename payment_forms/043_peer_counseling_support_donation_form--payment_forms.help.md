# Peer Counseling Support Donation Form - Help Guide

## Purpose
This form collects donations that fund peer counseling and mental-health support services for program participants. It is for anyone — individuals, families, or organizations — who wants to make a one-time or recurring gift to the program. The form captures your contact details, the amount you wish to give, how often you want to donate, and how you plan to pay, so the program can acknowledge your gift and process it correctly.

## How To Complete This Form

To complete this form, follow these steps:

1. Fill in the required fields (indicated by the * symbol) and any optional fields as needed.
2. Enter the exact donation amount and select your preferred payment method.
3. If you choose **Recurring** as your donation frequency, pick the interval at which the donation should repeat.
4. Review each field to ensure the information is correct, then confirm submission.

## Field-by-Field Explanation

* **Donor Name** (`donor_name`, `text`, required: true): Enter the full name of the person making this donation.
* **Additional Donor Details** (`additional_donor_details`, `text`, required: false): Optional. Add anything else about you or the organization you represent, such as a company name or a tribute in someone's memory.
* **Donation Amount** (`donation_amount`, `number`, required: true): Enter the amount you would like to donate in your local currency.
* **Donation Frequency** (`donation_frequency`, `select_one`, required: true): Choose whether this is a one-time gift or a recurring donation:
	+ One-time
	+ Recurring
* **Recurring Donation Interval** (`recurring_frequency`, `select_one`, required: false): If you selected **Recurring**, choose how often the donation should repeat:
	+ Daily
	+ Weekly
	+ Monthly
* **Donation Date** (`donation_date`, `date`, required: true): Enter the date your first donation will be made.
* **Donor Email** (`donor_email`, `email`, required: true): We will send your donation receipt to this email address.
* **Donor Phone** (`donor_phone`, `text`, required: false): Optional. Provide a phone number if we may reach you by phone.
* **Payment Method** (`payment_method`, `select_one`, required: true): Select how you would like to make your payment:
	+ Card
	+ PayPal
	+ Bank
* **Payment Details** (`payment_details`, `note`, required: false): Optional. Add a reference number or special instructions for your payment.
* **Comments** (`form_comments`, `note`, required: false): Optional. Share any questions or notes about your donation.
* **Submission Confirmation** (`form_submit`, `select_one`, required: true): Confirm you are ready to submit this donation form:
	+ 'Yes'
	+ 'No'

Please fill out this form accurately and thoroughly so the program can acknowledge your gift and support peer counseling services.

## Before Publishing

Before you publish this form, review the following:

* **Privacy and confidentiality**: The program supports people in sensitive situations, so add a clear privacy notice explaining how donor contact details are stored, who can see them, and how long they are kept. Do not imply that donations fund clinical care unless the program actually provides licensed counseling.
* **Payment processing**: This form collects payment method and reference details but is not itself a payment gateway. Confirm that your card, PayPal, or bank workflow is set up to handle the transactions and that any card data is collected on a PCI-compliant page.
* **Receipting**: Donation receipts are emailed to the address entered in **Donor Email**, so verify that field is sent to the correct distribution list before going live.
* **Recurring donations**: If you offer recurring donations, make sure your payment provider supports the schedule you advertise (Daily, Weekly, or Monthly) and that donors can cancel it.
