# Cultural Event Vendor Check-Out Form — Help Guide

## Purpose
Event organizers use this form to close out a vendor's account at the end of a cultural festival, market, or fair. It records the vendor's contact details, the final balance owed after booth fees and commissions, and how and when that balance will be paid. Staff complete one form per vendor during teardown so the finance team can reconcile payments before the event books are closed.

## How To Complete This Form
1. Enter the **Vendor Name** exactly as it appears on the signed vendor agreement.
2. Provide the **Vendor Email** for the invoice and receipt, and a **Vendor Phone** for payment follow-up.
3. Enter the **Event Name** and the **Event Date** (the last day the vendor operated).
4. Select the agreed **Payment Terms** — when the balance is due (at check-out, Net 15, Net 30, or Net 60).
5. Check every accepted **Payment Method** (cash, certified check, bank draft, credit card, PayPal).
6. Enter the final **Amount Due** after booth fees, sales commissions, and credits.
7. Record the current **Payment Status** so unpaid balances are visible at a glance.
8. Add the vendor's mailing **Address**, then use **Notes** for damages, disputed charges, equipment returns, or anything agreed verbally at check-out.

## Field-by-Field Explanation

* **Vendor Name** (`vendor_name`, text, required): Legal or trading name of the vendor business.
* **Vendor Email** (`contact_email`, email, optional): Where the invoice and receipt are sent.
* **Vendor Phone** (`contact_phone`, text, optional): Daytime number for payment questions.
* **Event Name** (`event_name`, text, required): The cultural event this check-out is part of.
* **Event Date** (`event_date`, date, required): Final day of the vendor's participation.
* **Payment Terms** (`payment_terms`, select_one, optional): Due-at-check-out or net-15/30/60 terms from the agreement.
* **Payment Method** (`payment_method`, select_multiple, optional): All payment channels the vendor may use.
* **Amount Due** (`amount_due`, number, required): Final balance in your local currency; enter 0 if fully settled on-site.
* **Payment Status** (`payment_status`, select_one, optional): Not Paid, Partially Paid, or Paid In Full as of now.
* **Vendor Address** (`vendor_address`, text, optional): Mailing address for receipts and next season's invite.
* **Notes** (`notes`, text, optional): Damages, disputes, returned equipment, or verbal agreements worth recording.

## Before Publishing
This form records that money is owed — it does not process payment and must never collect card numbers or bank account details; settle those through your payment processor directly. Confirm the Amount Due against the signed agreement and any commission report before publishing each entry, since this figure drives the invoice. Decide who may edit Payment Status after submission, and set a retention period for vendor financial records consistent with your organization's accounting policy.
