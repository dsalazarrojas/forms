# PayPal Payment Page Setup — Help Guide

## Purpose

This is a setup form for business owners configuring a PayPal-backed payment page, not a checkout page customers fill in. You enter the PayPal business account that receives money, describe what the payment is for, set the amount and currency, and customize how the pay button and post-payment messages read. The saved settings are then wired into your site's checkout so buyers land on a branded, unambiguous payment page. It suits freelancers, small shops, and service businesses collecting one-off or invoice payments through PayPal.

## How To Complete This Form

1. Give the payment page a clear title and an optional one-line description for buyers.
2. Enter your PayPal business name and the email of the account receiving funds — these must match PayPal exactly.
3. State what the payment is for (product, service, or invoice reference) and the amount to charge.
4. Pick the currency your PayPal account accepts.
5. Customize the pay button label and color if you want brand styling beyond PayPal defaults.
6. Add an invoice or reference number so payments reconcile with your books.
7. Set a notification email, a thank-you return URL, and success/failure messages.

## Field-by-Field Explanation

* **Payment Page Title** (`form_title`, text, optional): The headline buyers see first.
* **PayPal Business Name** (`business_name`, text, required): Your registered business name on PayPal; mismatches confuse payers and delay trust.
* **PayPal Business Email** (`business_email`, email, required): The receiving account's address. A typo here sends money nowhere — triple-check it.
* **Business Phone Number** (`business_phone`, text, optional): Displayed for payer questions.
* **What Is This Payment For?** (`description`, text, required): One recognizable line, e.g. "March retainer" or "Order #2210".
* **Amount to Charge** (`price`, number, required): Numbers only, no symbols — 149.99, not $149.99.
* **Currency** (`currency`, select_one, required): USD, EUR, GBP, JPY, or CAD — whichever your account can accept.
* **Checkout Page Description** (`form_description`, text, optional): Payment terms, delivery timeline, or context under the title.
* **Pay Button Label** (`form_submit_button_label`, text, optional): Custom text on the pay button; defaults to "Pay Now".
* **Button Color** (`button_color`, text, optional): Hex code like #0070BA; blank keeps PayPal's default gold.
* **Invoice or Reference Number** (`custom`, text, optional): Passes straight through to PayPal transaction records for reconciliation.
* **Notification Email** (`email_to`, email, optional): Extra alert address for completed payments.
* **Return URL After Payment** (`form_submit_url`, text, optional): Where buyers land after paying — ideally your own thank-you page.
* **Success Message** (`form_success_message`, text, optional): Confirms completion and next steps (receipt by email, shipping timeline).
* **Failure Message** (`form_failure_message`, text, optional): Tells buyers what to do if payment fails or is cancelled.

## Tips

* Test the finished page with PayPal's sandbox mode and a real $1 charge before going live.
* Keep the amount and "what it's for" consistent with any invoice you sent — mismatched references create support tickets.
* If you change your receiving email on PayPal later, update this form the same day.

## Before publishing

* This form only collects settings — it does not process money by itself. Wire it into your PayPal integration (or a platform that consumes these settings) before advertising the payment page as live.
* Never collect card numbers directly through forms like this; card data must only ever pass through PayPal's hosted flow to stay out of PCI scope.
* Confirm your PayPal business account is verified and able to accept the chosen currency — an unverified account is the most common cause of failed test payments.
* This setup involves no tax calculation: amounts charged are exactly what you enter, so include any applicable tax in the amount yourself and state that on the page.
