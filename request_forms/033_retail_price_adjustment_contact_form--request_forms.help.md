# Retail Price Adjustment Contact Form - Help Guide

## Purpose

This form lets a retailer submit a request to change the selling price of a product on the platform. It captures who is requesting the change, which product is affected, the current and requested prices, and the reason, so the marketplace team can review and apply the adjustment. Submit this form when you need to correct a pricing error, reflect a new supplier cost, or run a temporary promotional price.

## How To Complete This Form

1. Enter the retailer or business name exactly as it appears on your account so we can find your listings.
2. Give the name and email of the person handling the request — that is where we send updates.
3. Identify the product by its listing name or SKU, and enter the current price exactly as displayed.
4. Enter the new price you want, and choose whether the change is a percentage or a fixed amount.
5. Set a desired effective date if the change is time-sensitive, otherwise leave it blank.
6. Explain the reason for the adjustment and describe any supporting documents you will provide.
7. Review the current and requested prices before submitting — most delays come from mismatched price figures.

## Field-by-Field Explanation

* **Retailer or Business Name** (`retailer_name`, `text`, required): Company name as it appears on your account.
* **Contact Person Name** (`contact_name`, `text`, required): Name of the person submitting the request.
* **Contact Email** (`contact_email`, `email`, required): Email address for updates about the request.
* **Contact Phone** (`contact_phone`, `text`, optional): Phone number in case we need to clarify the request.
* **Product Name or SKU** (`product_name`, `text`, required): The exact product listing you want adjusted.
* **Current Price** (`current_price`, `number`, required): The price currently displayed on the listing.
* **Requested New Price** (`requested_price`, `number`, required): The price you want the listing changed to.
* **Price Change Type** (`price_change_type`, `select_one`, required): Whether the change is a percentage or a fixed amount. This tells our team how to validate the new price against your contract.
* **Desired Effective Date** (`effective_date`, `date`, optional): When the new price should go live. Leave blank for as-soon-as-possible.
* **Reason for Adjustment** (`reason_for_change`, `text`, required): Your justification, such as a pricing error, new supplier cost, or promotion.
* **Supporting Documents** (`supporting_documents`, `text`, optional): Describe any documents you will provide, such as invoices or signed price agreements. Upload or attach them when our team follows up.
* **Additional Notes** (`additional_notes`, `text`, optional): Anything else we should know about the request.

## Tips

* Double-check the current price against the live listing before submitting.
* Be specific about the product (SKU beats a generic name) to avoid the request being applied to the wrong listing.
* Include a reason even if it seems obvious — it helps us approve the change faster.

## Before publishing

* Decide whether the price change needs your approval workflow (e.g., a manager sign-off) before the request is submitted, and add that step to your process if so.
* If your listings are covered by price agreements, minimum-advertised-price (MAP) rules, or supplier contracts, confirm the requested price complies with those terms before submitting — the platform may reject changes that violate them.
* Share a short note with retailers letting them know how long price adjustment requests typically take to review, so they know what to expect.
* If you accept supporting documents, publish guidance on what file types and sizes you accept; this form collects a description only, so your team will need to request the actual files.
