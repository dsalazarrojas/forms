# Business Customer Account Application — Help Guide

## Purpose

This form opens a new business customer account for a company that wants to order from us directly. It is completed by the employee who will manage the account — typically a buyer, office manager, or procurement lead — and collects their identity and contact details, the company's billing information, how the account will be used, and who approved the request internally. After we review the application, sign-in details and invoicing arrangements are confirmed by email.

## How To Complete This Form

1. Enter your own details first — you will be the primary contact on the account.
2. Fill in your company's billing address exactly as it should appear on invoices.
3. Tell us the main thing you will use the account for, and add your approving manager's name and email if your company requires internal sign-off.
4. Accept the terms of service and submit. Watch your inbox for the confirmation email.

## Field-by-Field Explanation

* **First Name** (`first_name`, `text`, **required**): Your first name as it should appear on the account.
* **Last Name** (`last_name`, `text`, **required**): Your last name as it should appear on the account.
* **Company Name** (`company`, `text`, **required**): The legal or trading name of the company the account belongs to.
* **Your Job Title** (`job_title`, `text`, **required**): Your role at the company. This helps us confirm you are authorized to request an account on its behalf.
* **Department** (`department`, `text`, **optional**): The team or department you work in, if your company uses departments.
* **Work Email Address** (`contact_email`, `email`, **required**): Account confirmation and sign-in details are sent to this address, so use one you check regularly.
* **Phone Number** (`phone`, `text`, **required**): A direct line we can call if anything on the application needs verifying.
* **Billing Address** (`address`, `text`, **required**): Street, city, state or province, and postal code — exactly as you want invoices and statements to show it.
* **Primary Use Of This Account** (`account_use`, `select_one`, **required**): What you will mostly use the account for: placing purchase orders, requesting quotes, tracking orders and invoices, downloading statements, or something else.
* **Expected Monthly Order Volume** (`order_volume`, `select_one`, **optional**): A rough band (1–5, 6–20, 21–50, or more than 50 orders per month). An estimate is fine; it helps us set the right service level.
* **Existing Customer Number** (`existing_customer_number`, `text`, **optional**): If your company has ordered from us before, enter the customer number so we can link the new account to your history.
* **Approving Manager Name** (`manager_name`, `text`, **optional**): The manager at your company who signed off on this request, if your company requires internal approval.
* **Approving Manager Email** (`supervisor_email`, `email`, **optional**): We send a copy of the application to this address so your manager has it on record.
* **Product News And Updates** (`marketing_consent`, `select_one`, **optional**): Choose whether you want occasional emails about products, pricing, and service changes. You can unsubscribe at any time.
* **Terms Of Service Acceptance** (`terms_acceptance`, `select_one`, **required**): You must accept the current terms of service and privacy policy before we can open the account. Selecting "I do not agree" stops the application from being processed.
* **Anything Else We Should Know** (`additional_notes`, `text`, **optional**): Anything extra — expected first-order timing, special invoicing needs, or a question for our team.

## Before publishing

* This application does not establish credit terms. If your business offers net-payment terms or trade credit, route applicants to a separate credit application rather than implying this form covers it.
* Link the actual Terms of Service and Privacy Policy documents next to the acceptance field and keep them versioned, so you know which terms each applicant accepted.
* Decide what happens when "Approving Manager Email" is filled in: wire it to a real notification or archiving step before launch, because the help text promises a copy will be sent.
* Confirm how "Existing Customer Number" is matched against your records, and what staff should do when the number does not resolve.
* The form collects business contact data only. If your compliance rules require identity verification (for example, date of birth or government ID), add that deliberately with its own privacy notice instead of assuming this form covers it.
