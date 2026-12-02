# Vehicle Repair Billing Form - Help Guide

## Purpose
This form bills a customer for vehicle repair work and records what was done, what it cost, and how it will be paid. It is used by auto repair shops, service advisors, or fleet maintenance teams invoicing a customer after service. The form captures customer contact, vehicle identity, repair description, itemized costs, payment method, and customer acknowledgment.

## How To Complete This Form
1. Enter the customer name, email, phone, and a clear vehicle description including year, make, model, and plate.
2. Describe the repair performed and enter labor cost, parts cost, and total cost as numbers, then select the payment method and billing date.
3. Review all amounts for accuracy and have the customer type their full name as an acknowledgment before submitting.

## Field-by-Field Explanation
- **Customer Name** (`customer_name`, text, required): Person authorizing or paying for the repair. Use the full legal name.
- **Customer Email** (`customer_email`, email, required): Where the invoice and receipt will be sent.
- **Customer Phone** (`customer_phone`, text, optional): Contact number for billing or pickup follow-up.
- **Vehicle Description** (`vehicle_description`, text, required): Year, make, model, and plate — enough to identify the vehicle.
- **Repair Description** (`repair_description`, text, required): Work performed, e.g., brake pad replacement and fluid flush.
- **Labor Cost** (`labor_cost`, number, required): Labor charge as a number, e.g., 150.00.
- **Parts Cost** (`parts_cost`, number, required): Total parts charge as a number, e.g., 85.50.
- **Total Cost** (`total_cost`, number, required): Combined amount due. Verify it matches labor plus parts plus any tax or fees you itemize outside this total.
- **Payment Method** (`payment_method`, select_one, required): How payment will be made — cash, credit card, debit card, bank transfer, or insurance claim.
- **Billing Date** (`billing_date`, date, required): Date the bill was issued.
- **Customer Signature (Type Full Name)** (`customer_signature`, text, required): Typed name acknowledging the charges.

## Tips
- Enter costs as numbers without currency symbols so totals calculate consistently.
- Attach or reference the detailed work order and parts list outside this billing summary.
- Send the invoice and receipt to the email on file and keep a copy until payment clears.

## Before publishing
This billing summary is not itself a tax invoice or proof of payment — ensure your invoicing system applies correct pricing, tax, and any regulatory disclosures for your jurisdiction. Never collect full card numbers, bank account numbers, or CVV codes in this form; use a PCI-compliant payment processor. A typed name is an acknowledgment, not a legally binding electronic signature unless your system provides compliant e-signature controls, and pricing language should be reviewed to avoid implying guarantees or warranties beyond your actual terms.
