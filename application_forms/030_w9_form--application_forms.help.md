# W-9 Information Request Form - Help Guide

## Purpose

This form collects basic vendor or payee information so a business can prepare tax reporting paperwork. It is used by payers to request a payee's legal name, address, and tax classification ahead of issuing payments that may be reportable. It pre-collects the details needed for an official IRS Form W-9, but it is not the IRS form itself.

## How To Complete This Form

1. Enter your legal name and, if applicable, your business name and tax classification exactly as they appear on your tax return.
2. Add your mailing address and email, then indicate which type of tax ID you will provide through the secure method we specify — do not type the full Social Security or employer ID number directly into this web form.
3. Check the certification, sign with your full legal name, and date the submission.

## Field-by-Field Explanation

* **Legal Name** (`legal_name`, text, required): Name on your federal tax return.
* **Business Name** (`business_name`, text, optional): DBA or disregarded-entity name if different.
* **Federal Tax Classification** (`tax_classification`, select_one, required): Choose the category you file under.
* **Street Address** (`address`, text, required): Where tax documents should be mailed.
* **City** (`city`, text, required): City for the mailing address.
* **State** (`state`, text, required): Two-letter abbreviation.
* **ZIP Code** (`zip_code`, text, required): Five-digit code for the mailing address.
* **Email Address** (`email`, email, optional): For confirmation only.
* **Type of Tax ID Provided** (`tin_type`, select_one, required): Tells us what to expect via the secure channel. Do not enter the number here.
* **Certification** (`certification`, select_one, required): Attests the information is correct to the best of your knowledge.
* **Signature** (`signature`, text, required): Typed full legal name as acknowledgment for this request.
* **Signature Date** (`signature_date`, date, required): Date of signing.

## Before Publishing

This is an information request that helps prepare an official IRS Form W-9; it is not the IRS form and does not by itself satisfy backup-withholding or information-reporting obligations. Direct payees to the current IRS Form W-9, its instructions, and your tax advisor for the authoritative requirements, and do not describe this web form as IRS-approved or compliant. Do not have users type full Social Security numbers, EINs, or ITINs into this browser form — collect the actual number only through an encrypted portal, secure upload, or paper process and store it encrypted with access limited to finance and tax staff. A typed name here is a workflow acknowledgment, not a legally qualified electronic signature under penalty of perjury unless your policy and applicable law make it so. Publish your data-retention and destruction schedule and obtain consent before storing taxpayer information.

## Tips

* Verify your legal name and address against your most recent tax return before submitting to avoid mismatched reporting.
* If you are unsure about tax classification, leave the form and consult your tax advisor rather than guessing.
* Expect a follow-up with instructions for securely providing the actual tax ID number; do not email it in plain text.
