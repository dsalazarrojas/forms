# Customer Contact Form - Help Guide

## Purpose
This form lets customers and prospects send a general inquiry and choose how they want to be contacted back. It is used by anyone visiting your website who needs product information, support, or billing help. It collects name, email, location, inquiry type, and the message itself.

## How To Complete This Form
1. Enter your full name and email, then select the reason you are contacting us so your message is routed correctly.
2. Fill in your phone, company, and location only if relevant to your inquiry, and choose your preferred reply method.
3. Write a clear message with any order numbers or details, then submit — we reply to the email you provided.

## Field-by-Field Explanation
* **Company Name** (`company`, text, optional): Only if you represent a business; leave blank for personal inquiries.
* **Full Name** (`customer_name`, text, required): Your name as you want it used in our reply.
* **Email Address** (`email`, email, required): Our reply will go here — check for typos.
* **Phone Number** (`phone_number`, text, optional): With area code, in case we need to call.
* **Reason for Contacting Us** (`inquiry_type`, select_one, required): General Inquiry, Product Question, Support Request, Billing Question, or Partnership Opportunity.
* **City** (`city`, text, optional): Your city.
* **State or Region** (`state`, text, optional): State, province, or region.
* **ZIP or Postal Code** (`zip_code`, text, optional): Postal code — changed to text so alphanumeric codes (e.g., UK, Canada) work.
* **Country** (`country`, text, optional): Your country.
* **Message** (`message`, text, required): What you need — be specific so we can help without extra back-and-forth.
* **Preferred Reply Method** (`preferred_contact`, select_one, optional): Email, Phone, or Either is Fine.

## Before Publishing
Route messages by inquiry type (support vs. billing vs. partnerships) and set a visible response-time expectation on the published page. Do not ask for payment card numbers, passwords, or government IDs through this form, and store submissions with access limited to the team that answers inquiries. If you operate across regions, disclose how contact data is retained and when it is deleted.
