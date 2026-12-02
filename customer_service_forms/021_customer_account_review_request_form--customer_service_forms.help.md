# Customer Account Review Request - Help Guide

## Purpose

This form is how a customer asks the company to take a second look at something on their account — a charge they don't recognize, an unexpected fee, a service problem, or a record that needs correcting. It's used by account holders (or an authorized contact) who have already tried self-service options or want a documented review on file. It collects your account identifier, what you'd like reviewed, and how to reach you with the outcome.

## How To Complete This Form

1. Give us your name, email, and the account or member number so we can find your file.
2. Pick the category that best matches your issue.
3. Describe what happened, when it happened, and what outcome you're hoping for.
4. Add the amount in question if this is about a charge, plus any reference numbers.
5. Submit once — every request gets a review and a response.

## Field-by-Field Explanation

* **Your full name** (`customer_account_review_request_form`, text, required): The name on the account. If you're submitting for someone else, put their account name here and explain in the comments.
* **Email address** (`customer_service_email`, email, required): Where findings and follow-up questions go.
* **Phone number (optional)** (`customer_service_phone`, text, optional): For issues a specialist needs to walk through by phone.
* **Account or member number** (`customer_service_form`, text, required): Locates your file. Never enter passwords, PINs, or full card numbers — we'll verify identity through secure channels if needed.
* **What kind of issue are you asking us to review?** (`service_quality_form`, select_one, required): Routes billing questions, fee disputes, service problems, contract terms, and record corrections to the right team.
* **What would you like us to review?** (`customer_service_form_request`, text, required): The heart of the request: what happened, when, and the resolution you're seeking.
* **When did the issue occur?** (`form_request`, date, optional): Helps us pull the right statements and logs; an estimate is fine.
* **Amount in question (if this is about a charge)** (`service_form_comments`, number, optional): Digits only, e.g. 49.99. Skip it for non-billing reviews.
* **Anything else we should know?** (`additional_comments`, text, optional): Ticket numbers, prior conversations, or context that would save the specialist time.
* **Review-process note** (`communication_form`, note, display only): Requests are handled in order received; no need to resubmit.

## Before Publishing

- Decide and state your identity-verification step before specialists discuss account details — this form alone should never be treated as proof of identity.
- Keep the no-passwords/no-card-numbers rule visible (the field hint carries it too), and make sure staff reject any submission that includes them rather than storing it.
- Only promise a response timeline in the display note if staffing supports it; adjust the wording to match real turnaround.
- Account data collected here may include financial information: link your privacy notice from the form page and set a retention period before launch.
