# Website Order Delivery Experience Survey — Help Guide

## Purpose
This survey collects feedback from customers who placed an order through our website, covering both halves of the experience: ordering online and receiving the delivery. It captures how easy checkout was, how useful the tracking page was, whether the order arrived on time and intact, and an overall satisfaction score. The e-commerce team uses the answers to improve the storefront and to catch recurring delivery problems.

## How To Complete This Form

1. Enter your order number so we can tie your feedback to a specific purchase.
2. Rate the website ordering flow and the tracking page from your own experience.
3. Tell us when your order arrived and in what condition.
4. Finish with an overall 1–5 satisfaction score; add comments only if you want to.

## Field-by-Field Explanation

* **What is your order number?** (`order_number`, text): Required, so responses connect to real orders.
* **What is your name?** (`customer_name`, text): Optional; helps account matching.
* **What is your email address?** (`email`, email): Only needed if you want a personal reply.
* **How easy was it to place your order on the website?** (`ordering_ease`, select_one): Five-point scale from very easy to very difficult — covers browsing through checkout.
* **How useful was the order-tracking page?** (`tracking_usefulness`, select_one): From very useful to did not use it.
* **On what date did your order arrive?** (`delivery_date`, date): Calendar picker; leave blank if still waiting.
* **Did the order arrive within the estimated delivery window?** (`punctuality`, select_one): On time, slightly late, much later, or still waiting.
* **What condition did the order arrive in?** (`package_condition`, select_one): Intact, packaging-only damage, damaged contents, or missing items.
* **Overall, how satisfied are you with your ordering and delivery experience?** (`overall_satisfaction`, number): Required. 1 (very dissatisfied) to 5 (very satisfied).
* **Anything else you would like us to know?** (`comments`, text): Open feedback on anything covered above.

## Before publishing

- Trigger this survey only after the order shows as delivered — asking before arrival produces "still waiting" noise.
- This survey measures ordering and logistics; do not use it as a product review substitute or vice versa.
- Damage and missing-item reports need an owner: route them to support with a response commitment instead of promising compensation inside the survey.
- Email addresses submitted here are optional personal data — link your privacy policy and state your retention period before launch.
