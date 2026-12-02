# Credit Card Statement Inquiry Form - Help Guide

## Purpose
This form lets cardholders ask questions about a specific transaction on their statement, dispute a charge, or request a copy of a statement. It is used by customers and handled by billing or support staff to route the inquiry to the right team. Each submission captures who you are, which transaction you mean, and how you want to be contacted.

## How To Complete This Form
Enter your name and the last four digits of the account, then identify the transaction by date, amount, and the description shown on the statement. Choose the inquiry type and, if disputing, explain why. Select how often you want statements and how you prefer to be contacted, then provide the corresponding email or phone and any extra context.

## Field-by-Field Explanation
* **Customer Full Name** (`customer_name`, text, required): As printed on the card.
* **Account Number (Last 4 Digits)** (`account_last_four`, text, required): Only the last 4 digits — never the full card number.
* **Transaction Date** (`transaction_date`, date, required): Date from the statement.
* **Transaction Amount** (`transaction_amount`, number, required): Exact amount without currency symbol.
* **Statement Description** (`statement_description`, text, required): Copy the merchant/description field verbatim.
* **Inquiry Type** (`inquiry_type`, select_one, required): Dispute a Charge, Request Transaction Details, Statement Copy Request, or Other Inquiry.
* **Reason for Dispute** (`dispute_reason`, text, optional): One to two sentences on the issue (e.g., "Charged twice for same purchase on 05/02").
* **Preferred Statement Frequency** (`statement_frequency`, select_one, optional): Monthly, Bimonthly, Quarterly, or Paperless Only.
* **Preferred Contact Method** (`preferred_contact_method`, select_one, required): Email, Phone, or Mail.
* **Email Address** (`contact_email`, email, optional): Required if you chose Email.
* **Phone Number** (`contact_phone`, text, optional): Required if you chose Phone.
* **Additional Message** (`additional_message`, text, optional): Reference numbers or supporting details.

## Before Publishing
This form handles sensitive financial information. Do not ask for or store full card numbers, CVVs, PINs, or expiration dates, and ensure submissions are encrypted and access-limited to authorized billing staff only. Include your dispute-window policy and a note that submitting this form does not guarantee a charge reversal — disputes are reviewed under your cardholder agreement and applicable law. Confirm with compliance before changing retention or routing rules.
