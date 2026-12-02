# EFTPOS Terminal Information Update - Help Guide

## Purpose
This form collects or updates information about an EFTPOS payment terminal at a store or branch. It is used by store managers, finance staff, or IT support when registering a new terminal, correcting settlement details, or reporting a status change. The form ensures the payments team has accurate terminal, location, and settlement data to keep card processing running.

## How To Complete This Form
1. Enter the Terminal ID exactly as displayed on the device and the merchant name it is registered to.
2. Provide the responsible contact's name, email, and phone, plus the store or branch where the terminal is located.
3. Enter the settlement account number and type, choose the terminal type and current status, and add any provider or support notes before submitting.

## Field-by-Field Explanation
* **Terminal ID** (`terminal_id`, text, required): Unique device identifier.
* **Merchant or Business Name** (`merchant_name`, text, required): Registered entity for the terminal.
* **Contact Name** (`contact_name`, text, required): Day-to-day owner of the device.
* **Contact Email** (`contact_email`, email, required): For settlement and support notices.
* **Contact Phone** (`contact_phone`, text, required): For callback support.
* **Store or Branch Name** (`branch_name`, text, required): Physical location of the terminal.
* **Branch or Store Code** (`branch_code`, text, optional): Internal location code.
* **Settlement Account Number** (`account_number`, text, required): Destination account for funds.
* **Settlement Account Type** (`account_type`, select_one, required): Business Checking, Business Savings, or Other.
* **Terminal Type** (`terminal_type`, select_one, required): Countertop, Portable/Mobile, Integrated POS, or Other.
* **Terminal Status** (`terminal_status`, select_one, required): Active, Inactive, Faulty/Offline, or Pending Installation.
* **Payment Provider** (`payment_provider`, text, optional): Acquirer or processor.
* **Assigned Support Team** (`support_team`, text, optional): Who handles support for this device.
* **Additional Notes** (`notes`, text, optional): Fault history, move details, or onboarding comments.

## Before Publishing
This form collects sensitive settlement account details — route submissions only to authorized payments or finance staff, do not send them by unsecured email, and mask or redact the full account number in any confirmation message. Verify that settlement changes require a secondary approval and that the terminal ID matches your acquirer's record before updating. Confirm whether this form should trigger a provider notification or an internal reconciliation task.
