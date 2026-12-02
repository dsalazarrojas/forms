# Corporate Formation Order Form - Help Guide

## Purpose
This form lets customers order a corporate formation service, capturing the company details, legal structure, officer appointments, and payment information in one place. Sales and filing staff use it to turn a customer's request into an actionable filing order and to track when it was submitted and paid. It collects the company's name and registered address, the formation and company type, the officers to appoint, contact details, and the payment method and amount.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter the company name and registered address exactly as they should appear on official documents, including city, state, and ZIP code.
2.  Select the formation type and company type so the filing team knows what is being set up.
3.  Select the officer positions to appoint at formation, if the structure requires them.
4.  Enter the order date and the customer's contact email and phone number.
5.  Select the payment method and enter the order amount, plus the payment date and time if the payment was already received.
6.  Add any special requests in "Comments," then mark the order submitted and record who submitted it and when.
7.  Set the payment status once the payment has been confirmed or denied.

## Field-by-Field Explanation

* **Company Name** (`company_name`, text, required): The company name as it must appear on formation documents. Spell it exactly as the customer wants it filed.
* **Registered Address** (`address`, text, required): The street address the company uses for official records.
* **City** (`city`, text, required): City of the registered address.
* **State** (`state`, text, required): State where the company will be formed or registered.
* **ZIP Code** (`zip_code`, text, required): ZIP or postal code of the registered address.
* **Formation Type** (`formation_type`, select_one, required): Whether this order forms a new corporation, registers an existing one, or sets up a non-profit.
* **Company Type** (`company_type`, select_one, required): The legal structure to create: Corporation, LLC, or Sole Proprietorship.
* **Officers to Appoint** (`officers`, select_multiple, optional): Every officer position the company will appoint, such as President, Secretary, or Treasurer. Skip if no officers are being appointed.
* **Order Date** (`order_date`, date, required): The date the order was placed.
* **Contact Email** (`email`, email, required): A valid email for order updates and correspondence.
* **Phone Number** (`phone`, text, optional): A phone number to reach the company about the order.
* **Payment Method** (`payment_method`, select_one, required): How the formation fee will be paid: Credit Card, Bank Account, or Check or Money Order.
* **Order Amount** (`amount`, number, required): The total amount charged for the formation order.
* **Payment Date** (`payment_date`, date, optional): The date the payment was received.
* **Payment Time** (`payment_time`, time, optional): The time the payment was received.
* **Comments** (`comments`, note, optional): Notes or special requests, such as expedited filing or a specific state office.
* **Order Submitted** (`submitted`, select_one, required): Select Yes once the order is submitted for processing; leave at No if it is still being prepared.
* **Submitted Date** (`submitted_date`, date, optional): The date the order was submitted.
* **Submitted By** (`submitted_by`, text, optional): The name of the staff member who submitted the order.
* **Payment Status** (`payment_status`, select_one, optional): Current payment status: Pending, Confirmed, or Denied. Update it as payment is processed.

## Before publishing
This form collects payment details and company identity data, so confirm that your order workflow handles card and bank information securely and that your payment provider or processing policy meets the security standards that apply to you (such as PCI DSS requirements). Forming a company is a legal process with state-specific rules, so make sure your filing team verifies the formation and company type selections against the state where the company registers, and have counsel review any services you market with this form. This form records an order for a formation service — it does not provide legal or tax advice, does not guarantee filing approval, and should not be described to customers as creating a legally recognized entity on its own. Review the officer-position options with your filing team so they match the titles your state actually uses.
