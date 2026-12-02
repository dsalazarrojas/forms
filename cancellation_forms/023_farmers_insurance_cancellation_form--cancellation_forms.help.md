# Insurance Policy Cancellation Request - Help Guide

## Purpose
This form asks your insurance company to cancel an existing policy and tells them where to send the confirmation. Policyholders use it when they are switching insurers, no longer own the insured property, or simply want coverage to end. It collects the policy number, the named insured's contact details, the reason for cancelling, and the date you want coverage to stop. Submitting it starts the request - it does not complete the cancellation by itself.

## How To Complete This Form
1. Copy the policy number from your declarations page or billing statement.
2. Enter the policyholder name plus a phone number and email for follow-up questions.
3. Add a mailing address only if refund or confirmation mail should go somewhere new.
4. Pick the date you want coverage to end, or leave it blank to cancel as soon as possible.
5. Choose the reason that fits best and add details if you selected Other.

## Field-by-Field Explanation

* **Policy Number** (`policy_number`, text, required): Identifies exactly which policy to cancel.
* **Policyholder Name** (`policyholder_name`, text, required): The named insured on the policy, not necessarily the person filling this out.
* **Contact Phone** (`contact_phone`, text, required): For verification calls if anything is unclear.
* **Contact Email** (`contact_email`, email, required): Where the written cancellation confirmation is sent.
* **Mailing Address** (`mailing_address`, text, optional): Alternate address for refunds or letters; skip if unchanged.
* **Requested Coverage End Date** (`requested_end_date`, date, optional): Your preferred last day of coverage; blank means process immediately.
* **Reason For Cancellation** (`cancellation_reason`, select_one, required): Helps the insurer process the request and any refund correctly.
* **Additional Details** (`additional_details`, text, optional): Context for Other reasons or special situations, such as an estate settlement.

## Tips
* Time the end date carefully - a gap in coverage can leave you uninsured, and some states penalize lapses in mandatory coverage.
* Buy your replacement policy before this cancellation takes effect so you can compare exact effective dates.
* Keep the confirmation email you receive; it is your proof of the request date.

## Before Publishing
* Check your insurer's cancellation requirements first: many carriers require a signed letter or their own form, and an agent-initiated request may be faster than a web form.
* This form is a generic request template and is not affiliated with, issued by, or accepted by any specific insurance carrier.
* Confirm how unearned premium refunds are handled under your policy terms before choosing an end date mid-term.
* If the policy is required by a lender or lease, notify that party separately once the cancellation is confirmed.
