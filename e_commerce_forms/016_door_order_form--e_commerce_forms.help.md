# Custom Door Order Form - Help Guide

## Purpose
This form places an order for doors through our online store, whether you need a single interior door or several exterior entry doors. Homeowners, contractors, and property managers use it to specify the exact door type, material, size, glass, and hardware they want in one submission. It collects your contact and delivery details, the door specification, and how you would like to receive and pay for the order. Once you submit, our team confirms measurements, pricing, and lead time before anything is charged.

## How To Complete This Form

1. Enter the **Full Name** the order should be invoiced under.
2. Enter your **Email Address** — your confirmation and quote go here.
3. Enter a **Phone Number** we can call about delivery scheduling.
4. Enter the full **Delivery Address**, including street, city, state, and ZIP.
5. If you have ordered from us before, add your **Customer ID** so we can link this order to your account (optional).
6. Choose the **Door Type** that matches what you need, such as an exterior entry door or sliding patio door.
7. Pick the **Door Material** — solid wood, fiberglass, steel, and so on.
8. Describe any **Finish or Color Preference** (optional), like "primed white" or "walnut stain".
9. Measure and enter the **Door Width** and **Door Height** in inches. Measure the existing door slab itself, not the frame opening.
10. Enter the **Quantity** of doors with this exact specification.
11. Select a **Glass Insert Option**, from no glass to decorative panels.
12. Choose a **Hardware Package**, or "None" if you only need the door slab.
13. Pick your **Preferred Delivery Date**. Custom sizes take longer — see Before Publishing below.
14. Choose **Delivery or Pickup**, including whether you want an installation quote.
15. Select your **Payment Method**. Nothing is charged until your quote is confirmed.
16. If you already have a quote, enter the **Quoted Order Total**; otherwise leave it blank.
17. Use **Special Instructions** for details like swing direction (left- or right-hand) or gate codes.

## Field-by-Field Explanation

* **Full Name** (`name`, text, required): The customer name printed on the invoice and delivery paperwork.
* **Email Address** (`email`, email, required): Used for your order confirmation, quote, and any measurement questions.
* **Phone Number** (`phone_number`, text, required): The fastest way for our delivery team to reach you on the day.
* **Delivery Address** (`address`, text, required): Where the doors should be delivered. For job sites, include any access notes in Special Instructions.
* **Customer ID (optional)** (`customer_id`, number, optional): Your existing account number, if you have one. New customers can skip this.
* **Door Type** (`door_type`, select one, required): The style of door — interior panel, exterior entry, French, sliding patio, or storm.
* **Door Material** (`material`, select one, required): What the slab is made of. Steel and fiberglass suit exterior exposure; wood is common for interiors.
* **Finish or Color Preference** (`finish_color`, text, optional): Factory finish or site-finish guidance, e.g. "primed for paint".
* **Door Width (inches)** (`width_inches`, number, required): Width of the door slab you are replacing or matching.
* **Door Height (inches)** (`height_inches`, number, required): Height of the door slab; 80 inches is standard.
* **Quantity** (`quantity`, number, required): How many identical doors you want at these dimensions.
* **Glass Insert Option** (`glass_option`, select one, required): Whether the door includes clear, frosted, or decorative glass.
* **Hardware Package** (`hardware_package`, select one, required): From slab-only up to a full kit with handleset, deadbolt, and hinges.
* **Preferred Delivery Date** (`preferred_delivery_date`, date, required): Your target date. We confirm actual timing after checking stock and lead time.
* **Delivery or Pickup** (`fulfillment_option`, select one, required): Home delivery, store pickup, or delivery plus an installation quote.
* **Payment Method** (`payment_method`, select one, required): How you intend to pay after quote confirmation.
* **Quoted Order Total (USD)** (`quoted_order_total`, number, optional): Fill in only if a written quote has already been issued to you.
* **Special Instructions** (`notes`, text, optional): Swing direction, trim details, site access, or anything else our team should know.

## Before Publishing This Form

Before you make this form live on your storefront, work through this checklist:

- **Confirm pricing flow**: the form deliberately does not charge anyone. Decide who quotes the order and how quickly, and say so on your confirmation page — customers submitting custom dimensions expect a price before payment.
- **State your lead times**: custom-width or non-standard-height doors usually add weeks to fulfillment. Publish realistic ranges per door type so the Preferred Delivery Date field sets honest expectations.
- **Set a measurement policy**: decide whether you reschedule deliveries when submitted dimensions don't match the delivered product, and whether you offer re-measure help. Custom-sized doors are typically non-returnable — say so explicitly wherever returns are described.
- **Check installation coverage**: if you offer the "Home Delivery With Installation Quote" option, confirm which ZIP codes installers actually cover before enabling it.
- **Review hardware inventory**: keep the Hardware Package options in sync with what your suppliers stock; a deadbolt option you can't fulfill generates support load fast.
- **Privacy notice**: the form collects contact details and addresses. Link your privacy policy near the submit button and delete or anonymize old orders on the schedule your policy promises.
