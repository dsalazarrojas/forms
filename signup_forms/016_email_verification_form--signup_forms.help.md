# Email Verification Form - Help Guide

## Purpose
This form verifies that a new user's email address is real and belongs to them before they start using their account. It is filled out by anyone creating an account who needs to confirm their email address, along with optional contact details. The form collects your name, email address (entered twice to catch typos), phone number, and country of residence, then sends a one-time verification link to your inbox.

## How To Complete This Form
1. Enter your first and last name (both optional).
2. Type your email address, then re-enter it in the confirmation box so we know it is correct.
3. Optionally add a phone number and confirm it.
4. Select your country of residence if you want to provide it.
5. Click "Submit," then open the verification link we email you to activate your account.

## Field-by-Field Explanation
* **First name** (text, optional): Enter your first name if you would like it added to your account.
* **Last name** (text, optional): Enter your last name if you would like it added to your account.
* **Email address** (email, required): Enter the email address you want to verify. The verification link will be sent here, so double-check it.
* **Confirm email address** (email, required): Type the same email address again to catch typing mistakes.
* **Phone number** (text, optional): Add your phone number if you want it on file. It is not required to verify your email.
* **Confirm phone number** (text, optional): Re-enter your phone number only if you added one above.
* **Country** (select, optional): Choose your country of residence from the list.
* **Check your inbox** (note): After submitting, watch for the verification email and click the link it contains to finish setting up your account.

## Tips
* Verification links expire after a short time, so click it as soon as the email arrives.
* If you don't see the email, check your spam or promotions folder before requesting a new link.
* Make sure the two email fields match — a mismatched address cannot be verified.

## Before publishing
* Test that the verification email actually sends before going live: confirm the link lands in the inbox (not the spam folder) and that SPF and DKIM records are configured for your sending domain.
* Set a clear link-expiry window and decide what happens if a user submits an email different from the one already on their account.
* Only collect phone number and country if your workflow actually uses them; if you keep them, treat them as personal data and store no more than you need for account setup.
* If your users are in the EU or California, review how this form's data collection fits your published privacy notice before going live.
