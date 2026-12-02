# Email List Subscription Management Form - Help Guide

## Purpose
This form lets subscribers manage their email preferences in one place: joining our lists, leaving them, choosing topics, and setting how often they hear from us. It is used by anyone who receives (or wants to receive) our emails, and it collects the email address, preferred lists and categories, delivery frequency, and consent needed to keep our mailing program accurate. Marketing and subscriber-management staff use the submissions to update mailing records and honor unsubscribe requests quickly.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your email address in the "Email Address" field.
2. Re-enter the same address in the "Confirm Email Address" field to avoid typos.
3. Optionally, provide your full name so we can personalize your messages.
4. Choose whether you want to subscribe or unsubscribe in the "What Would You Like to Do?" field.
5. Select every list you want to manage in the "Which Email Lists?" field.
6. Optionally, pick content categories you are most interested in.
7. Choose how often you would like to hear from us, if you have a preference.
8. Provide a phone number only if you also want text updates.
9. Confirm your consent by selecting "Yes" in the final question.

## Field-by-Field Explanation

* **Email Address** (email_address, `email`, required): The address affected by this request. Make sure it is the same account you used when you originally subscribed.
* **Confirm Email Address** (confirm_email, `email`, required): Type your address again exactly as you did above. This prevents delivery failures from typos.
* **Full Name** (full_name, `text`, optional): Your name as you would like it to appear on emails. Not required, but helpful for personalization.
* **What Would You Like to Do?** (subscription_action, `select_one`, required): Select "Subscribe to email lists" to join our lists, or "Unsubscribe from email lists" to be removed from the lists you pick.
* **Which Email Lists?** (news_lists, `select_multiple`, required): Choose every list you want to add or remove. Select "Research and Insights" if you want to hear about our studies and reports.
* **Content Categories of Interest** (content_categories, `select_multiple`, optional): Topic areas you care about most. This helps us tailor which messages you receive.
* **How Often Would You Like to Hear From Us?** (frequency, `select_one`, optional): Pick a cadence that suits you. Leave blank if you are happy with the default frequency.
* **Phone Number** (phone_number, `text`, optional): Only needed if you also want text message updates. We do not use it for other purposes.
* **I Agree to Receive Email Communications** (consent, `select_one`, required): Your permission to send you email based on this request. Select "Yes" to continue, or "No" if you do not want to receive anything.

## Tips
* Use the same email address you subscribed with so your list membership can be matched.
* Double-check both email fields match before submitting.
* If you unsubscribe, it may take up to a few business days for our email system to fully process the removal.
* Keep this form for subscription changes only; do not enter sensitive personal data such as payment details.

## Before publishing
* Check your email service provider's settings to confirm unsubscribe requests submitted through this form are actually honored and recorded, and note the expected processing time for users.
* Review your privacy policy to describe how subscriber addresses, list choices, and preferences are stored, and link to it from this form.
* Email consent is a legal requirement under regulations such as GDPR and CAN-SPAM. Keep a record of each submission showing the consent answer so you can prove permission was given.
* If you offer a text-message option, confirm that your phone-number collection complies with SMS consent rules and that your provider supports it.
