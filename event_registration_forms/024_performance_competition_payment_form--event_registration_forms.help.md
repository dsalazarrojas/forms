# Performance Competition Entry Fee Form - Help Guide

## Purpose

Competitors use this form to submit and record their entry fee for the performance competition. It tells the treasurer who is paying, which division and age group determine the amount due, and how payment was or will be made so every entry can be matched to its money before event day. The form never collects card numbers - payments happen through our secure payment link, bank transfer, or at the door.

## How To Complete This Form

1. Enter the **Performer or Group Name** exactly as it appears on your competition registration, plus a contact **Email Address** for the receipt.
2. Choose your **Competition Division**, **Performance Category**, and **Age Group** - these set your fee tier.
3. Enter the **Entry Fee Amount Due** from the published fee schedule, including any discounts you're claiming.
4. Select **How Are You Paying?** If it's a bank transfer that's already sent, paste the **Payment Reference Number** from your banking app.
5. If someone other than the performer is paying - a parent, studio owner, or coach - fill in **Paid By**.
6. Add your **Billing Address** for the receipt, note anything relevant under **Notes for the Treasurer**, and submit.

## Field-by-Field Explanation

* **Performer or Group Name** (`participant_name`, `text`, required): Matched against your competition entry so fees land on the right act.
* **Email Address** (`email_address`, `email`, required): Receives your receipt and any questions from the treasurer.
* **Phone Number** (`phone_number`, `text`, optional): Only used if there's a problem matching your payment.
* **Competition Division** (`competition_division`, `select_one`, required): Solo through large group; sets the fee tier.
* **Performance Category** (`performance_category`, `select_one`, required): Dance, vocal, instrumental, theater/spoken word, or other.
* **Age Group** (`age_group`, `select_one`, required): Based on the oldest performer as of competition day.
* **Entry Fee Amount Due** (`entry_fee_amount`, `number`, required): Your calculated total from the published fee schedule, including claimed discounts.
* **How Are You Paying?** (`payment_method_used`, `select_one`, required): Card via payment link, bank transfer, or pay-at-the-door.
* **Payment Reference Number** (`payment_reference`, `text`, conditionally required): Required for bank transfers so we can find your money; blank otherwise.
* **Paid By (If Not the Performer)** (`paid_by`, `text`, optional): Who is actually submitting the fee on the performer's behalf.
* **Billing Address** (`billing_address`, `text`, required): Used solely to issue your receipt.
* **Notes for the Treasurer** (`notes_for_treasurer`, `text`, optional): Anything unusual about your payment, like families splitting one group fee.

## Tips

- Submit this form even if you're paying at the door - it reserves your accounting record and speeds up check-in.
- Group entries pay once as a group, not per performer; check the fee schedule before entering an amount.
- Keep your receipt email; you'll need it for any refund requests.

## Before Publishing

- Link the current fee schedule and payment-deadline date directly next to the fee field; amounts entered here are self-reported and must be verifiable against published numbers.
- Never collect card numbers on this form - route card payments exclusively through your payment processor's link and say so near the "How Are You Paying?" question.
- Publish your refund and withdrawal policy before launch; competitors will ask, and the receipt email should reference it.
- Decide how partial or mismatched payments are handled and how quickly payers are notified, since the form intentionally allows pay-at-the-door submissions.
- For minors' entries, make sure the Paid By field captures guardian details rather than asking children for payment information.
