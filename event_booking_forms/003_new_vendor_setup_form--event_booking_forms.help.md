# New Event Vendor Setup Application - Help Guide

## Purpose
This application is for businesses, artisans, and food vendors who want booth space at one of our events. It collects your business name, a contact email, the booth setup you need, the event and dates you are applying for, and how you intend to pay the booth fee. Event organizers use these details to check space availability, assign booths, and issue payment instructions. Submitting it starts the review process — it does not reserve a booth on its own.

## How To Complete This Form
1. Read the vendor terms and conditions linked at the top of the form.
2. Enter your business name, contact email, booth requirements, and the event and date(s) you want.
3. Choose the payment arrangement that works for you.
4. Accept the terms, type your full name as your signature, and submit.

## Field-by-Field Explanation
* **Business Name** (`vendor_info`, `text`, required):
	+ The legal or trading name of the business or organization that will hold the booth.
* **Contact Email Address** (`contact_info`, `email`, required):
	+ Approval decisions, booth numbers, and payment instructions are sent to this address, so use one that is checked regularly.
* **Booth Requirements** (`booth_info`, `text`, required):
	+ Approximate footprint (for example 10x10 ft), number of tables and chairs, and any electrical or corner-space needs. Be specific — assignments depend on it.
* **Event Name and Date(s)** (`event_info`, `text`, required):
	+ The event you are applying for and every date you want to vend. Multi-day events: list all days you need space.
* **Preferred Payment Arrangement** (`payment_terms`, `select_one`, required):
	+ Pay in full at approval, deposit with balance due before the event, or net-30 invoicing for organizations.
* **Vendor Terms and Conditions** (`terms_and_conditions`, `note`):
	+ A reminder to read the current terms before agreeing. They cover setup/teardown windows, liability, cancellation deadlines, and prohibited items.
* **Do you accept the vendor terms and conditions?** (`agreement`, `select_one`, required):
	+ Select "I agree" to proceed. Applications without acceptance cannot be approved.
* **Authorized Signature (Type Full Name)** (`vendor_agreement`, `text`, required):
	+ Typing your full name acts as your electronic signature confirming your details are accurate.

## Before Publishing
- Link the actual, current vendor terms and conditions document where applicants can read it before they reach the agreement question — an agreement checkbox without readable terms is unenforceable and confusing.
- Confirm the payment options listed match what your finance process actually supports (for example, only offer net-30 invoicing if you genuinely invoice).
- This form does not collect insurance certificates, health permits, or seller's permits. Food and beverage vendors typically need separate documentation — state those requirements on the event page and collect them through your own upload process.
- Review booth availability before approving applications; submission does not guarantee space, so say so in your confirmation email.
- Note for reviewers: the typed-name signature records intent but is weaker than a signed PDF; if your events require stronger signatures, attach your standard contract for countersignature.

## Tips
* Apply early — popular events fill booth rows weeks in advance.
* Keep your booth requirements realistic; oversized requests may be split across approval cycles.
* If your plans change after submitting, reply to your confirmation email rather than submitting a second application.
