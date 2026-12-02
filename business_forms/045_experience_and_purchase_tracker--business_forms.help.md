# Customer Experience and Purchase Tracker - Help Guide

## Purpose
This tracker captures a single customer interaction to connect service quality with purchasing outcomes. It is used by sales associates, managers, and customer-success staff who want to log what happened, whether a purchase was completed, and how the customer felt about it. Over time, these records help a team spot patterns in service, staffing, and merchandising without relying on memory.

## How To Complete This Form
1. Enter the customer's name and the date and time of the visit or contact.
2. Describe the experience in one or two sentences and note where it happened.
3. Record whether a purchase was made, what was bought, and the amount if known.
4. Add who assisted the customer and any direct feedback or follow-up notes before saving.

## Field-by-Field Explanation
* **Customer Name** (`customer_info`, text, required): Full name of the customer for this record. Use an initial if privacy requires it, but be consistent.
* **Visit Date** (`experience_date`, date, required): Calendar date when the interaction took place.
* **Purchase Amount** (`purchase_amount`, number, optional): Total spent in this visit. Leave blank if no purchase was made or the amount is unknown.
* **Items or Services Purchased** (`purchase_details`, text, optional): Description of what was bought. Be specific enough that someone reading later understands the transaction.
* **Experience Summary** (`customer_experience`, text, required): Concise summary of the interaction quality, for example friendly and fast or waited 15 minutes for help.
* **Purchase Completed?** (`purchase_type`, select_one, optional): Whether a purchase happened. Use Browse only when the customer looked but did not buy.
* **Assisted By** (`sales_person`, text, optional): Staff member who served the customer.
* **Customer Feedback** (`customer_feedback`, text, optional): What the customer said about the visit, quoted or paraphrased in their own terms.
* **Internal Notes** (`notes`, note, optional): Private follow-up, such as needs callback or discount promised, not shown to the customer.
* **Visit Time** (`experience_time`, time, optional): Approximate time of the interaction.
* **Location or Channel** (`experience_location`, text, optional): Where it occurred, such as Downtown Store, Online Checkout, or Phone Support.

## Before Publishing
These records may contain personal information about customers and staff performance. Limit who can view and export them, avoid collecting sensitive identifiers you do not need, and confirm your retention period before going live. The purchase fields are for internal tracking only and do not prove revenue, refunds, or compliance with any sales policy. Tailor the Assisted By field to match how you identify staff and remove the Purchase Amount field if your team should not log financial values in this tool.

## Tips
* Write the experience summary the same day so details stay accurate.
* If no purchase occurred, leave amount blank rather than entering zero, so later reports do not undercount average order value.
* Use Location or Channel consistently so you can filter by store versus online.
