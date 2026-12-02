# Fitness Membership Freeze Form - Help Guide

## Purpose

This form lets a gym or fitness center member request a temporary pause of their membership, capturing the freeze start and end dates, the reason for the request, and the member's signature confirming the terms. It is filled out by the member at the front desk or online, and the fitness center uses the details to pause billing, update the member record, and keep a written record of the agreement. The information collected is also used by front desk staff to track whether each request is approved, denied, or still pending.

## How To Complete This Form

1. Enter your membership details and choose the freeze dates you are requesting.
2. Select the reason for the freeze and add any supporting detail in the "Freeze Details" field.
3. Review the "Billing During Freeze" selection against your membership agreement before confirming.
4. Sign and date the form to confirm the request.

## Field-by-Field Explanation

* **Member Full Name** (`member_name`, `text`, required): Enter your full name as it appears on your membership.
* **Member ID** (`member_id`, `text`, required): Enter the membership ID number printed on your membership card or in your account.
* **Member Email** (`member_email`, `email`, required): Enter the email address on file so the fitness center can confirm the freeze in writing.
* **Member Phone** (`member_phone`, `text`, optional): Enter a phone number if you would like to be reached by phone.
* **Freeze Start Date** (`freeze_start_date`, `date`, required): Select the date the membership freeze should begin.
* **Freeze End Date** (`freeze_end_date`, `date`, required): Select the date the membership should resume. Check your membership agreement for the maximum freeze length.
* **Reason for Freeze** (`freeze_reason`, `select_one`, required): Select the reason that best describes why you need to pause your membership.
* **Freeze Details** (`freeze_details`, `text`, optional): Provide any additional detail about your freeze request, for example your expected return date.
* **Billing During Freeze** (`billing_during_freeze`, `select_one`, optional): Select whether you want billing paused for the freeze period. Review your agreement for the policy that applies.
* **Member Signature** (`member_signature`, `note`, required): Sign to confirm that the freeze dates and terms above are correct. A typed signature may not be legally binding.
* **Signature Date** (`signature_date`, `date`, required): Select the date you are submitting this request.
* **Staff Member Handling Request** (`staff_name`, `text`, optional): For front desk staff: enter the name of the staff member processing the request.
* **Freeze Status** (`freeze_status`, `select_one`, optional): For staff: record the outcome of the request as pending, approved, or denied.
* **Staff Comments** (`staff_comments`, `text`, optional): For staff: add any notes about the approval, billing changes, or follow-up needed.

## Tips

1. Submit the request before the freeze start date you are asking for so staff have time to process it.
2. Keep a copy of your submission for your records.
3. If you marked "Unsure" for billing, contact the front desk to confirm what happens to your payments.

## Before publishing

Before publishing this form, confirm that the freeze policy it describes (maximum freeze length, whether freezes are approved or automatic, and what happens to billing during a freeze) matches your actual membership agreement and club rules. If your facility is subject to local health-club or contract regulations, review the form's wording with whoever maintains your agreements. This form records the member's request and confirmation, but it is not a contract amendment by itself; your published policy should state what happens after a freeze ends, such as dues restart, promotional rates, or expiration of prepaid time. Make sure the form clearly directs members to review their agreement, since the form cannot list every policy.
