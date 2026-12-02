# Plumbing Service Billing Record - Help Guide

## Purpose
This form records the work a plumbing business performed for a client and the money charged and collected for it. It captures the client's contact and service address, the service type and description, and the job dates, alongside the total charges, payment method, amount received, and any balance due. It also tracks which technician was assigned and the job status so the office can follow up on outstanding amounts.

## How To Complete This Form
1. Enter the client's name and, if available, their email and phone number.
2. Give the address where the work was done and the date and time of the service.
3. Select the service type and describe the work performed, including parts or materials used.
4. Enter the total charges, the payment method, and the amount received, plus any balance still due.
5. Add the assigned technician, job status, and relevant dates, then any extra notes.

## Field-by-Field Explanation
* **Client Name** (`client_name`, `text`, required): Full name of the client.
* **Client Email** (`client_email`, `email`, optional): Email address to send the invoice and receipt to.
* **Client Phone** (`client_phone`, `text`, optional): Best phone number to reach the client about this job.
* **Service Address** (`service_address`, `text`, required): Street address where the service was performed.
* **City** (`service_city`, `text`, required): City where the service was performed.
* **State** (`service_state`, `text`, required): State where the service was performed.
* **ZIP Code** (`service_zip`, `text`, required): ZIP or postal code of the service address.
* **Service Date** (`service_date`, `date`, required): Date the service was performed.
* **Service Time** (`service_time`, `time`, optional): Time of day the service was performed, if known.
* **Service Type** (`service_type`, `select_one`, required): The category that best describes the work performed.
* **Other Service Details** (`service_type_other`, `text`, optional): A description of the work when Service Type is Other.
* **Work Performed** (`service_description`, `text`, required): The work performed, including any parts or materials used.
* **Total Charges (USD)** (`total_charges`, `number`, required): Total amount billed for the job before any payments.
* **Payment Method** (`payment_method`, `select_one`, required): How the client paid for this service.
* **Payment Received (USD)** (`payment_amount`, `number`, required): Amount received from the client so far.
* **Balance Due (USD)** (`balance_due`, `number`, optional): Remaining amount owed by the client, if any.
* **Assigned Technician** (`assigned_technician`, `text`, optional): The technician assigned to this job.
* **Job Status** (`job_status`, `select_one`, optional): Current status of the job.
* **Due Date** (`due_date`, `date`, optional): Date the job or invoice is due, if applicable.
* **Completed Date** (`completed_date`, `date`, optional): Date the work was completed.
* **Notes** (`notes`, `text`, optional): Any notes about the job or billing not captured above.

## Before publishing
- This form is a billing record, not a substitute for a proper invoicing or accounting system. It does not calculate taxes, generate legally valid invoices, or manage payment processing, so confirm how charges, tax, and receipts are handled elsewhere.
- Enter all amounts in a single currency and keep the labels consistent so the recorded figures cannot be misread. Check whether balance-due figures are calculated automatically or must be entered by hand.
- Confirm the payment methods listed match what your business actually accepts, and decide who is allowed to record cash and card payments so amounts are not altered after the fact.
- This form collects client names, addresses, and contact details. Store and dispose of that personal data according to any privacy obligations that apply to your business, and only share it with those who need it for billing.
- Keep a backup of completed records; a billing history is only as trustworthy as the access controls and backups around it.
