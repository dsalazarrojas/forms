# Signup Form With Image Slider - Help Guide

## Purpose
This signup form creates a new user account on a site that uses an image slider on the landing page for visual context, not for data collection. It is completed by first-time visitors who want to register, and it collects only the essentials needed to create and secure an account. The slider itself is a design element and does not change what you need to enter.

## How to Complete This Form
1. Enter your full name, email address, and a password you will remember, then confirm the password.
2. Optionally add a phone number for account recovery.
3. Choose what type of account you are creating and how you heard about us.
4. Select any interests you want to follow and set your email preferences.
5. Read the Terms and Privacy Policy linked near the checkbox and confirm your agreement before submitting.

## Field-by-Field Explanation
* **Full Name** (`full_name`, required): Display name for your account.
* **Email Address** (`email_address`, required): Used as your login and for verification.
* **Password** (`password`, required): Your account password.
* **Confirm Password** (`confirm_password`, required): Must match the password above.
* **Phone Number** (`phone_number`, optional): For recovery if you lose access.
* **I Am Signing Up As** (`account_type`, required): Category that helps tailor your experience.
* **How Did You Hear About Us?** (`how_heard`, optional): Source of referral.
* **Interests** (`interests`, optional): Topics to personalize your feed; change anytime in settings.
* **Terms Agreement** (`terms_agreement`, required): Acknowledges you have read the Terms and Privacy Policy.
* **Email Updates** (`marketing_opt_in`, optional): Marketing opt-in; defaults to no if left blank.

## Before Publishing
The image slider is decorative; do not treat slider slides as form steps that collect data. Before publishing, replace the placeholder account-type and interest options with your actual segments, link the Terms and Privacy Policy where the agreement appears, and enable a proper password-strength check and email verification on the backend — this form does not itself verify identity. Store passwords only as salted hashes and never log them. If you add social sign-on, update the help text to explain that alternative. Keep marketing consent as a clear opt-in and respect unsubscribe requests.
