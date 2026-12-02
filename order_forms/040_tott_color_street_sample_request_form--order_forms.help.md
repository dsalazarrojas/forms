# Tott Color Street Sample Request Form - Help Guide

## Purpose
The Tott Color Street Sample Request Form lets customers and interior design professionals order physical color swatches from the Tott Color Street product line before committing to a full purchase. It collects the requester's contact and shipping details, the color they want to evaluate, and how many samples they need. The information is used only to prepare and ship the sample order.

## How To Complete This Form

1. Enter the full name of the person requesting the samples.
2. Provide a valid email address so we can send your order confirmation and tracking updates.
3. Add your shipping address (street, city, state, and ZIP code) where the swatches should be mailed.
4. Select the sample color you want to receive and enter how many swatches you need.
5. If you need expedited delivery, choose an order type and an optional desired delivery date.
6. Review your details and submit the form.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, `text`, required): The name of the person the samples are being shipped to.
* **Email** (`email`, `email`, required): The address where order confirmation and shipping updates are sent.
* **Phone** (`phone`, `text`, optional): A contact number in case we need to clarify your shipping address.
* **Shipping Address** (`address`, `text`, required): The full mailing address for the samples. Include street, city, state, and ZIP code.
* **Sample Color** (`sample_color`, `select_one`, required): The color swatch you want to receive. Choose one:
	+ Crimson Red
	+ Ocean Blue
	+ Emerald Green
	+ Sunset Orange
	+ Amethyst Purple
* **Number of Samples** (`quantity`, `number`, required): How many swatches of the selected color you need. Orders over 10 may be subject to a small shipping fee.
* **Order Type** (`order_type`, `select_one`, optional): How quickly the samples should arrive. Choose one:
	+ Standard Order
	+ Bulk Order
	+ Priority Rush
* **Desired Delivery Date** (`delivery_date`, `date`, optional): The date by which you would like to receive the samples. We will do our best to meet it.
* **Additional Notes** (`notes`, `text`, optional): Any extra details, such as a project deadline or preferred contact time.

## Tips

* Double-check your shipping address before submitting; an incorrect address will delay your samples.
* Screens are not perfectly color-accurate, so review the physical swatch in natural light once it arrives.
* Submit one form per color request to keep order records clean.

## Before publishing

- Confirm the color and quantity options in this form match the swatches you actually stock before enabling it.
- State your sample shipping policy (free vs. paid, and the threshold for paid orders) in your help or FAQ so the "small shipping fee" note in this form is not a surprise.
- If a bulk or trade pricing tier exists, update the Order Type options and link to your price sheet.
- This form does not place an order for full-size product; it only requests samples, so keep its language distinct from your checkout flow.
