# Customer Enquiry Form - Help Guide
## Purpose
This form lets customers submit an enquiry to your business before or after a purchase. It is used by customers who have questions about products, orders, billing, or services and want a written response by email. It collects the customer's contact details, the topic and content of the enquiry, and optional preferences for when they would like to be contacted.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your full name and email address. Your email is required because that is where the reply will be sent.
2. Add your phone number if you want to be reachable by phone.
3. Select the topic that best fits your enquiry in Enquiry Subject.
4. Describe your question or request in the Your Enquiry field.
5. If you want a phone call at a particular time, choose a Preferred Contact Time.
6. Add a Date of Visit only if your enquiry relates to a specific visit or appointment, then submit.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): The name of the person making the enquiry.
* **Email Address** (`email`, email, required): The address we will use to reply to your enquiry.
* **Phone Number** (`phone`, text, optional): A number to reach you by phone if needed.
* **Enquiry Subject** (`enquiry_subject`, select_one, required): The topic that best fits your question; choose "Other" if none apply.
* **Your Enquiry** (`enquiry_description`, text, required): A description of your question or request. Include order numbers or relevant details if you have them.
* **Preferred Contact Time** (`preferred_contact_time`, select_one, optional): A preferred time of day for a phone call, or "No Preference."
* **Date of Visit** (`date_of_visit`, date, optional): The date of a visit or appointment your enquiry refers to, if any.
* **Additional Comments** (`additional_comments`, text, optional): Anything else you want us to know.

## Before publishing
- Tell customers your expected response time in your confirmation email or a message near the form, since the form itself does not promise a turnaround time.
- Add an order number or account field if your enquiries usually involve order tracking; the current form keeps the enquiry general.
- Update the Enquiry Subject options to match the departments that actually handle responses, so each enquiry routes correctly.
- If the form can be seen by the public, confirm it does not collect sensitive data such as card numbers or full identity documents, and review your privacy notice for what happens to the data.
- Remove "Feedback or Complaint" from the subject options if you handle those through a separate channel.
