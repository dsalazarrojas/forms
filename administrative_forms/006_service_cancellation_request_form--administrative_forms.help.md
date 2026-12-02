# Service Cancellation Request - Help Guide

## Purpose
This form lets a customer request cancellation of a specific service, subscription, or account. It is used by customers initiating the request and by administrative or support staff who process cancellations. It collects account identification, which service to cancel, the reason, the requested effective date, and how to confirm the outcome.

## How To Complete This Form
1. Enter the full name on the account and the account or service ID exactly as it appears in your records.
2. Describe the service you want to cancel and select the reason that best fits.
3. Choose the date you want the cancellation to take effect.
4. Provide your email and phone number and choose a preferred contact method for confirmation.
5. Select Yes on the confirmation question to affirm the request is intentional, then submit.

## Field-by-Field Explanation

* **Account Holder Name** (`account_holder_name`, text, required): Full name on the account. Use the legal or billing name so staff can locate the record.
* **Account or Service ID** (`account_number`, text, required): Account number, membership ID, or service identifier. Copy it from your statement or confirmation email.
* **Service to Cancel** (`service_to_cancel`, text, required): Name or description of the specific service or plan. Be specific if you hold multiple services.
* **Reason for Cancellation** (`reason_for_cancellation`, select_one, required): Most relevant reason — no longer needed, cost, switching provider, quality issue, moving, or Other.
* **Additional Details** (`reason_details`, text, optional): Extra context for the cancellation, especially when you chose Other.
* **Requested Cancellation Date** (`cancellation_date`, date, required): Date the cancellation should be effective. Use a future date if you need service through a billing cycle.
* **Contact Email** (`contact_email`, email, required): Where the cancellation confirmation will be sent. Double-check spelling.
* **Contact Phone** (`contact_phone`, text, optional): Phone for follow-up if email is unavailable.
* **Preferred Contact Method** (`preferred_contact_method`, select_one, optional): Email, phone, or either.
* **I confirm I want to cancel the service described above** (`confirm_cancellation`, select_one, required): Must be Yes to process. If you select No, the request will not be treated as a cancellation.
* **Cancellation Acknowledgement** (`acknowledgement`, note): Reminder that submission requests cancellation but does not guarantee immediate termination until staff confirms.

## Tips
* Copy your account or service ID from an invoice or portal to avoid mismatches that delay processing.
* If you are cancelling due to a service issue, add a brief factual note in Additional Details so the team can route feedback correctly.

## Before publishing
Tailor this form to your actual cancellation workflow before publishing: state the required notice period and whether cancellations take effect immediately or at the end of the billing cycle, explain any early-termination fees or refund rules that apply, and clarify how and when confirmation is sent. Do not imply that submission automatically cancels the service or that fees are waived — processing requires staff verification and a separate confirmation step. Store cancellation requests with limited access and retain them only as long as needed for billing and audit purposes.
