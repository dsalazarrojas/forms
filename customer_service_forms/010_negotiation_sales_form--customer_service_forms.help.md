# Sales Negotiation Record - Help Guide

## Purpose
Sales representatives and account managers use this form to log a pricing or contract negotiation while the details are still fresh. It captures who the customer is, which product or service was on the table, the terms agreed so far, and what each side committed to next. Managers reviewing discount requests get the full context in one place, and whoever picks up the deal next has a written trail instead of relying on memory.

## How To Complete This Form
1. Give the negotiation a short, recognizable deal name.
2. Name the exact product, service, or package being discussed.
3. Summarize the terms agreed so far: price, discounts, payment schedule, delivery timeline, and conditions.
4. Enter the close date - the actual date if signed, or the realistic target if talks are still open.
5. Add the customer's name and email so quotes and contracts reach the right person.
6. Phone number and customer concerns are optional, but they help whoever handles the account next.
7. Finish with the negotiation summary: what you offered, what they countered, concessions made, and the next step with its date.

## Field-by-Field Explanation
* **Negotiation or Deal Name** (`negotiation_title`, text, required): A short reference your team will recognize, for example "Acme fleet renewal - Q3".
* **Product or Service Discussed** (`product`, text, required): The specific item or package this negotiation covers.
* **Agreed Terms So Far** (`terms`, text, required): Price, discounts, payment schedule, delivery timeline, and any conditions both sides have accepted.
* **Sale or Expected Close Date** (`sale_date`, date, required): The actual close date, or the realistic target if still negotiating.
* **Customer Name** (`customer_name`, text, required): Full name of the customer or primary contact.
* **Customer Email** (`customer_email`, email, required): Address for the quote, contract, and follow-ups.
* **Customer Phone** (`customer_phone`, text, optional): Best daytime number, including area or country code.
* **Customer Requests and Concerns** (`customer_message`, text, optional): Objections, special requests, or commitments the customer made.
* **Negotiation Summary and Next Steps** (`negotiation_details`, text, required): Offers, counteroffers, concessions, and the agreed next step with its date.

## Before publishing
- Connect the "Agreed Terms So Far" field to your discount-approval workflow: if reps may authorize only up to a certain discount, state that limit in the hint or route larger exceptions to a manager.
- This form records negotiations; it does not replace a signed contract. Publish it alongside - not instead of - your contract or e-signature process.
- Do not collect card numbers, bank details, or tax IDs here; keep payment capture in your billing system.
- If submissions feed a CRM, confirm the field names match your CRM's import mapping before launch.
