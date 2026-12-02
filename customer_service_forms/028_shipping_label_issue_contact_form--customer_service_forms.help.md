# Shipping Label Issue Report - Help Guide

## Purpose

This form is how you report a problem with a shipping label you generated through us — labels that won't print, show a wrong address, fail to scan, or were billed incorrectly. It's used by customers with a stuck or mislabeled shipment who need the label fixed, reissued, or refunded. It collects your order number, what went wrong, which carrier was involved, and how to reach you.

## How To Complete This Form

1. Pick the option that best describes your label problem.
2. Give us your name and email (phone optional).
3. Enter the order or shipment number from your confirmation email.
4. Describe what happened, including whether any package is being held up.
5. Tell us the carrier, when you noticed it, and how urgent it is.
6. Submit once — we'll reply by email with the fix or a reprint.

## Field-by-Field Explanation

* **What's wrong with your label?** (`contact_form`, select_one, required): Routes your report to the right specialist — printing problems, address errors, scan failures, billing questions, and voided labels each have different fixes.
* **Your name** (`contact_person`, text, required): Who we reply to.
* **Email address** (`email_address`, email, required): Where the corrected or reissued label is sent.
* **Phone number (optional)** (`phone_number`, text, optional): For issues a specialist needs to walk through live.
* **Order or shipment number** (`shipping_order_id`, text, required): Pulls up your exact label; without it we may need an extra round of emails to find your order.
* **Describe what happened** (`issue_description`, text, required): What you saw versus what you expected, and whether a package is currently stuck.
* **Which carrier were you using?** (`attachments`, select_one, optional): Reprint and void procedures differ by carrier, so this speeds up the fix.
* **When did you first notice the problem?** (`attachment_files`, date, optional): Helps us match the issue to the right label version.
* **How urgent is this?** (`issue_priority`, select_one, optional): High means a package can't ship today; Medium means delayed but not today; Low covers billing questions and non-urgent fixes.

## Before Publishing

- State your actual reprint/refund policy for unused and misprinted labels before launch — don't let the form imply refunds are automatic if they're reviewed case by case.
- This form can't accept file uploads: if customers commonly need to send photos of bad labels, add an upload channel (or an email address for photos) to the confirmation message.
- Only promise response times in your autoresponder that match real staffing; urgent reports should route to whoever can actually act same-day.
- Never ask for payment card details here — refunds should be issued to the original payment method on file, not collected through this form.
