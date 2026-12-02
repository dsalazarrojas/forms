# Corporation Fee Payment Authorization Form - Help Guide

## Purpose

This form records a person's authorization for the corporation to pay fees to a vendor on their behalf, such as virtual office services or invoices from a small or new vendor. It is completed by the account holder or manager requesting the payment and reviewed by the corporation's billing team before any money moves. It captures the vendor's name and type, the exact fee, the maximum amount authorized, the effective date and time, and the business reason for the payment.

## How To Complete This Form

1. Read the **Fee Authorization Request** note - it summarizes what you are authorizing.
2. Select the **Vendor Type** that best describes who will be paid.
3. Enter the **Fee Amount** - the exact fee on the vendor's invoice.
4. Answer **Credit Build-Out Included?** - select Yes only if a credit build-out arrangement is part of this authorization.
5. Enter the **Maximum Authorized Amount** - the total ceiling the corporation may pay under this authorization.
6. Enter the **Authorization Date** and **Authorization Time** when the authorization takes effect.
7. Explain in **Reason for Authorization** why these fees should be paid.
8. Enter the **Vendor Name** exactly as it appears on the invoice.

## Field-by-Field Explanation

* **Fee Authorization Request** (`corporation_fees_authorization_form`, note): A summary of what completing this form authorizes.
* **Vendor Type** (`vendor_type`, select_one, required): Category of the vendor being authorized - Virtual Office or Small new vendor.
* **Fee Amount** (`fee_amount`, number, required): The exact fee to be paid to the vendor, in dollars (numbers only).
* **Credit Build-Out Included?** (`credit_build_out`, select_one, required): Yes only if this authorization includes a credit build-out arrangement with the vendor.
* **Maximum Authorized Amount** (`authorization_amount`, number, required): The highest total amount the corporation may pay under this authorization, in dollars.
* **Authorization Date** (`authorization_date`, date, required): The date this authorization takes effect.
* **Authorization Time** (`authorization_time`, time, required): The time of day this authorization takes effect.
* **Reason for Authorization** (`authorization_reason`, text, required): Brief explanation of why the corporation should pay these fees (for example, monthly virtual office service).
* **Vendor Name** (`vendor_name`, text, required): Full legal or trading name of the vendor receiving payment.

## Before Publishing

* Confirm the fee amount and maximum authorized amount match the vendor's invoice and your company's spending limits before submitting - billing will reject authorizations that exceed your approval level.
* Never include credit card numbers, bank account details, or passwords on this form; payments are processed through the corporation's billing system, not this form.
* Keep a copy of the submitted authorization with your accounting records so recurring charges can be reconciled against it.
* This form is an internal payment authorization only. It is not a contract with the vendor and does not replace any signed service agreement or procurement approval your company requires.
