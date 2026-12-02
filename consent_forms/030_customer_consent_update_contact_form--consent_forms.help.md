# Customer Marketing Consent and Contact Update Form - Help Guide

## Purpose
This form is completed by sales or support staff whenever a customer's marketing consent status changes or their contact details need correcting. It records what the customer agreed to, their current phone and email, and which team member owns the follow-up. Accurate entries here are what stop the business from contacting people who have opted out.

## How To Complete This Form
1. Enter or verify the customer's first name, last name, email address, and phone number.
2. Set the Marketing Consent Status to match the customer's most recent decision.
3. Name the team member who will handle follow-up, and select the tools they may use if consent was granted.
4. Add brief notes on what changed and where the consent evidence lives.

## Field-by-Field Explanation
* **Customer First Name** (`first_name`, text): The customer's first name as they spell it.
* **Customer Last Name** (`last_name`, text): The customer's last or family name.
* **Email Address** (`email`, email): Their current email, corrected here if out of date.
* **Marketing Consent Status** (`consent`, select_one): Yes (agreed to be contacted), No (declined), or Pending (no answer yet).
* **Phone Number** (`phone`, text): Best contact number, with country code if needed.
* **Update Notes** (`notes`, text): Optional summary of what changed and when consent was captured.
* **Assigned Team Member** (`assigned_to`, text): The person accountable for the next contact attempt.
* **Assigned Follow-Up Tools** (`assigned_tool`, select_multiple): ChatJimmy for live chat, Emailer for campaigns, PhoneBot for automated calls.
* **Consent Record Reminder** (`output_file`, note): A prompt to reference where proof of consent is stored — call recording ID, signed PDF, or confirmation email.

## Before publishing
- Restrict this form to trained staff, and keep an audit trail of who changed each consent record and when.
- Consent records feed your obligations under anti-spam and telemarketing rules such as TCPA, CASL, and GDPR, but filling in this form does not by itself make your outreach compliant. Confirm you hold verifiable opt-in evidence before adding anyone to a campaign.
- Update the Assigned Follow-Up Tools list so it matches the software your team actually uses today.
- Keep sensitive information (payment details, health information) out of the Update Notes field; store only what is needed to justify the consent status.
