# Customer Feedback Survey Approval Form - Help Guide

## Purpose
This form collects customer feedback about a recent product, service, or support experience and routes it for internal review and approval. It is used by customers to share what went well and what could improve, and by staff to decide how feedback is handled, whether it needs follow-up, and whether it is shared or acted upon. The feedback is used to improve service quality.

## How To Complete This Form
Customers should enter their full name, email, and the date of the experience, then select a feedback category and overall satisfaction rating and write a specific description in the detailed feedback field. Choose whether staff may follow up and provide a phone number only if you selected phone follow-up. The four approval fields at the end are for staff use only and should be left blank by customers — a reviewer will complete the decision, name, comments, and date after submission.

## Field-by-Field Explanation
* **Customer Full Name** (`customer_full_name`, text, required): Your name as the person providing feedback.
* **Email Address** (`customer_email`, email, required): Confirmation and any follow-up will use this address.
* **Date of Experience** (`feedback_date`, date, required): When the experience occurred. Helps locate order or service records.
* **Feedback Category** (`feedback_category`, select_one, required): Product Quality, Service Experience, Support Interaction, Website or App, or Other.
* **Overall Satisfaction** (`overall_rating`, select_one, required): Very Satisfied through Very Dissatisfied.
* **Detailed Feedback** (`detailed_feedback`, text, required): Specific description of your experience. Include context that helps staff act on it.
* **May We Follow Up** (`follow_up_permission`, select_one, required): Yes by email, Yes by phone, or No, do not contact me.
* **Phone Number** (`phone_number`, text, optional): Provide only if you chose phone follow-up.
* **Approval Decision - For Staff Use** (`approval_decision`, select_one, optional): Staff selects Approved, Approved with Edits, Pending, or Not Approved.
* **Reviewer Name - For Staff Use** (`reviewer_name`, text, optional): Reviewing staff member's name.
* **Reviewer Comments - For Staff Use** (`reviewer_comments`, text, optional): Internal notes on actions or rationale.
* **Review Date - For Staff Use** (`review_date`, date, optional): Date the internal decision was made.

## Tips
* Be specific about what happened and what would have improved the experience — concrete details are more actionable than general comments.
* If you do not want to be contacted, choose No and leave the phone field blank; staff will still review your feedback.
* Customers should not fill in the staff-only approval fields; they are completed after submission and are not a customer status selection.

## Before publishing
Clearly separate customer-facing and staff-only fields in your workflow — the four For Staff Use fields should be editable only by authorized reviewers, not by the original submitter, and approval does not mean the customer's feedback is rejected as invalid but rather how it is processed internally. Store feedback and contact data with limited reviewer access and a defined retention period, and honor the follow-up preference, especially No, do not contact me. Do not present this form as a public testimonial consent or publish feedback without separate permission; link to your privacy notice and explain how reviews are used, how long a review typically takes, and how customers will be notified if follow-up is needed.
