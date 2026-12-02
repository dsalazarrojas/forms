# LipSense Order Form - Help Guide

## Purpose

This form lets customers order LipSense and related beauty products from an independent distributor. It is used by shoppers to specify shades, gloss and remover add-ons, shipping information, and payment preference. It collects everything needed to confirm availability, calculate a total, and ship the order.

## How To Complete This Form

1. Enter your name, email, phone, and shipping address so the order can be confirmed and shipped.
2. List the LipSense colors and quantities you want, select any gloss or remover add-ons, and choose your payment method.
3. Add a discount code or order notes if needed, then submit and wait for a confirmation with the final total and shipping details.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, text, required): Name for the order and shipping label.
* **Email Address** (`customer_email`, email, required): For order confirmation and tracking.
* **Phone Number** (`customer_phone`, phone, required): For quick questions about shades or delivery.
* **Shipping Address** (`shipping_address`, text, required): Complete address including apartment or suite if applicable.
* **Preferred Delivery Date** (`preferred_delivery_date`, date, optional): Only if you need arrival by a specific date. Availability still governs timing.
* **LipSense Colors Ordered** (`lipsense_colors`, text, required): Shade names and quantities, e.g., "Bella x1, Napa x1."
* **Gloss and Remover Add-Ons** (`gloss_and_remover`, select_multiple, optional): Check what to add. Choose None if ordering color only.
* **Payment Method** (`payment_method`, select_one, required): Selected method will be confirmed with instructions after review.
* **Discount Code** (`discount_code`, text, optional): Enter exactly as provided. It will be verified before the total is finalized.
* **Order Notes** (`order_notes`, text, optional): Allergies, shade questions, gift wrap requests, or alternate payment details.

## Before Publishing

Update shade and gloss options to match what you actually have in stock and publish current pricing, shipping costs, and return policies alongside this form — submitting the form is a request, not a guaranteed shipment. Do not collect full card numbers or bank credentials in form fields; use a proper payment processor and link to it after confirmation. Do not promise allergy safety or cosmetic outcomes; recommend customers check ingredient lists and patch-test if sensitive. Keep order data private and confirm the final total including shipping and any discount before charging.

## Tips

* Copy shade names exactly as shown in the catalog to avoid fulfillment errors.
* If a shade is time-sensitive for an event, note the date in Order Notes and wait for written confirmation that it can be met.
* Double-check your shipping address before submitting — redirected beauty shipments can be costly to reroute.
