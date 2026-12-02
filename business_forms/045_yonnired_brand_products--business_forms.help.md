# YonniRed Brand Product Order Form - Help Guide

## Purpose

Use this form to place an order for YonniRed brand products. It is for customers ordering directly through the brand form who need to specify items, totals, and contact details for payment and fulfillment. The form captures order type, pricing, and the best way to reach you so the seller can confirm and ship the order.

## How To Complete This Form

1. Select the order type and enter unit and estimated total prices as listed in the catalog.
2. Choose the price tier that matches your cart total and confirm whether the order is ready to submit.
3. Enter your phone number and email for order confirmation and updates.
4. Add any special instructions and, if paying by CashApp or transfer, include the handle and confirmation details in the payment instructions field.
5. Select the best time for the seller to contact you and submit the form.

## Field-by-Field Explanation

* **Order Type** (`shop_on_form`, select_one, optional): How you are ordering — Single Item, Bundle or Set, or Custom Order.
* **Estimated Total Price** (`total_price`, number, optional): Estimated total for the current cart.
* **Order Instructions** (`customer_contact`, note, optional): Special instructions or notes for the seller.
* **Order Total Tier** (`shop_total`, select_one, optional): Price tier — Under $25, $25-$50, $50-$100, $100-$250, or Over $250.
* **Customer Phone** (`customer_phone`, text, required): Phone number for order updates.
* **Order Ready to Submit** (`shop_complete`, select_one, optional): Whether the cart is ready to check out — Ready or Still Shopping.
* **Unit Price** (`shop_price`, number, optional): Price per item or bundle as listed.
* **Customer Email** (`customer_email`, email, required): Email for confirmation and receipt.
* **Payment Instructions** (`shop_send`, note, optional): CashApp or transfer handle and any payment confirmation notes.
* **Preferred Contact Time** (`send_time`, time, optional): Best time for the seller to reach you.

## Before Publishing

Replace the example price tiers and order types with the actual catalog options and current prices, and add a product or variant selector if you sell more than a few SKUs. If you collect payment through CashApp, Venmo, or a similar service, add clear payment instructions and a disclaimer that orders are fulfilled after payment is confirmed. Verify that contact details are used only for order fulfillment and in line with your privacy notice.

## Tips

* Double-check totals before submitting so the seller can confirm payment quickly.
* Include size, color, or quantity details in the order instructions if variants are not listed separately.
