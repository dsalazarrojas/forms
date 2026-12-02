# Policy Renewal Communication Form - Help Guide

## Purpose

This form lets insurance agents and renewal specialists log every customer conversation about an upcoming policy renewal in one place. By recording the policy number, the way the customer was reached, the renewal outcome, and any follow-up needed, the office keeps a reliable record of who was contacted and what was agreed. The form collects policy identifiers, contact channel, the renewal decision, premium changes, and scheduled next steps. It is an internal tracking tool, not a document that changes or creates a policy.

## How To Complete This Form

1. Have the policy number and the current term dates handy before you start.
2. Identify the policy type and enter the policy owner's name.
3. Record how you reached the customer and any email or phone number used.
4. Note the outcome of the conversation and whether the premium changed.
5. If a payment is due or more follow-up is needed, enter those dates.
6. Add your name as the handling agent and any notes for the next person.

## Field-by-Field Explanation

* **Policy Number** (`policy_number`, Text, Required): The unique identifier on the renewal notice - needed so the record chains the right policy.
* **Policyholder Name** (`policy_owner`, Text, Required): The person whose name the policy is held under.
* **Policy Type** (`policy_type`, Select One, Required): The line of business, such as home, auto, health, or commercial.
* **Policy Effective Date** (`effective_date`, Date, Required): The start day of the current term, used to judge the renewal timeline.
* **Renewal Date** (`renewal_date`, Date, Required): The day the renewal becomes effective.
* **Communication Channel** (`communication_channel`, Select One, Required): How the renewal was shared - by email, phone, text, mail, or in person.
* **Customer Email** (`contact_email`, Email, Optional): The address used in this exchange, if you contacted by email.
* **Customer Phone** (`contact_phone`, Text, Optional): The phone number used, if you contacted by phone or text.
* **Renewal Outcome** (`renewal_outcome`, Select One, Required): The policyholder's decision: confirmed, declined, still pending, or cancellation requested.
* **Premium Change** (`premium_change`, Select One, Required): Whether the upcoming term is unchanged, increased, or decreased; pick "Not yet determined" if a quote is outstanding.
* **Payment Due Date** (`next_payment_date`, Date, Optional): When the payment for the renewal is due, if one applies.
* **Follow-Up Needed** (`follow_up_required`, Select One, Required): "Yes" if another contact is still required before the renewal deadline.
* **Follow-Up Date** (`follow_up_date`, Date, Optional): The scheduled day of that follow-up.
* **Agent Name** (`assigned_agent`, Text, Required): The person who handled the renewal, so others know who owns the conversation.
* **Renewal Notes** (`renewal_notes`, Text, Optional): Key details of the conversation, including anything the customer asked to revisit.

## Before Publishing

This form records conversations but does not confirm, cancel, or create coverage - make sure the page hosting the form also says it is not a substitute for a binding policy document. Do not imply that submitting this log meets any regulatory or insurer obligation for written renewal notices; check with your compliance team whether certain policy types require written confirmation. Do not collect or store payment card numbers here; a payment due date is enough for tracking. Because the form touches financial and personal contact data, restrict who can view completed renewal records and state how long you keep them. When a customer is marked "renewal declined" or "requests cancellation," make sure that decision is passed to the responsible billing or underwriting team.