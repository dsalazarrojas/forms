# Final Order Payment Form - Help Guide

## Purpose
Customers who have placed an order but still owe a remaining balance use this form to submit their final payment details. It collects the order reference, customer contact information, the outstanding amount and applicable tax, the chosen payment method, and explicit confirmation that the figures are correct. The form is intended for orders where a deposit or partial payment was already made and the remaining balance is now due.

## How To Complete This Form
1. Have your order confirmation or invoice handy so you can enter the correct order ID.
2. Enter the outstanding amount, any applicable tax rate, and the total you expect to be charged.
3. Choose a payment method, review the figures, and confirm your submission.

## Field-by-Field Explanation

* **Order ID** (`order_id`, text, required): Enter the order number or reference for the order you are paying the final balance on.
* **Full Name** (`customer_name`, text, required): Enter the name on the order, as it appears in your order confirmation email.
* **Email** (`email`, email, required): Enter the email address you used when placing the order. Your payment receipt is sent to this address.
* **Phone** (`phone`, text, optional): Provide a phone number in case we need to reach you about this payment.
* **Billing Address** (`billing_address`, text, optional): The street address associated with this payment, if it differs from your shipping address.
* **Amount Due** (`amount_due`, number, required): Enter the outstanding balance on this order before tax.
* **Tax Rate** (`tax_rate`, number, optional): Enter the applicable tax rate as a percentage, for example 8.25.
* **Total Due** (`total_due`, number, required): Enter the final amount to be charged including any tax. This should match the total on your invoice.
* **Payment Method** (`payment_method`, select_one, required): Select how you would like to pay the final balance.
* **Payment Date** (`payment_date`, date, optional): Enter the date the payment was or will be made.
* **Payment Time** (`payment_time`, time, optional): Enter the time the payment was or will be made.
* **Additional Notes** (`notes`, text, optional): Add any details that will help us apply your payment to the right order.
* **Confirm Submission** (`confirm_submission`, select_one, required): Confirm that the amounts above match your order before submitting.

## Before publishing
- This form should not ask for full card numbers, CVV, or PINs. Process card payments through a PCI-compliant payment provider instead, and use this form only to capture order references, amounts, and the chosen method.
- Make sure the "Amount Due", "Tax Rate", and "Total Due" figures reconcile with your order records and invoice system. Incorrect totals lead to payment disputes and manual corrections.
- Verify that the order ID entered here can be matched to a real order in your database before going live, so every payment lands on the correct account.
- Review how submissions reach you and confirm the form is served over HTTPS, since it collects customer contact and billing details.

## Tips
* Double-check that the total you enter matches the amount shown on your invoice before submitting.
* Keep your order confirmation email nearby; you will need the order ID and the email address used when ordering.
