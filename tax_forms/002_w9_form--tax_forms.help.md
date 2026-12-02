# W-9 Taxpayer Information Form - Help Guide
## Purpose
This form collects the taxpayer information a payer needs to report payments to the IRS, following the same data points as the official IRS Form W-9. It is filled out by an independent contractor, vendor, or payee when a business needs their name, address, tax classification, and taxpayer identification number. The payer uses the collected details to prepare the actual reporting forms.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Legal Name** exactly as it appears on the taxpayer's tax return.
2. Add the **Business Name** if the taxpayer operates under a different registered name.
3. Select the **Tax Classification** that matches how the taxpayer is structured.
4. Provide the **Mailing Address** where tax forms should be sent.
5. Enter the **Taxpayer Identification Number** (SSN, EIN, or ITIN).
6. Add any **Exemption Code** and confirm whether the taxpayer is **Exempt From Backup Withholding**.
7. Read and confirm the **Certification Statement**, then **Sign** and enter the **Date Signed**.

## Field-by-Field Explanation
* **Legal Name** (`legal_name`, `text`, required): The name as it appears on the taxpayer's tax return.
* **Business Name** (`business_name`, `text`, optional): The registered business or entity name, if different.
* **Tax Classification** (`tax_classification`, `select_one`, required): How the taxpayer is structured for tax purposes.
* **Mailing Address** (`mailing_address`, `text`, required): The address where tax forms should be mailed.
* **Taxpayer Identification Number** (`taxpayer_identification_number`, `text`, required): The TIN the payer needs - SSN, EIN, or ITIN.
* **Exemption Code** (`exemption_code`, `text`, optional): The applicable FATCA or payee exemption code, if any.
* **Exempt From Backup Withholding** (`exemption_from_backup_withholding`, `select_one`, optional): Whether the taxpayer is exempt from backup withholding.
* **Certification Statement** (`certification_confirmation`, `select_one`, optional): Confirms the information is accurate.
* **Signature** (`signature`, `text`, required): The taxpayer's signature authorizing the reporting.
* **Date Signed** (`date_signed`, `date`, required): The date the taxpayer signs.

## Tips

* Enter the legal name and TIN exactly as they appear on the taxpayer's tax return - mismatches can cause rejected filings.
* Keep the taxpayer identification number confidential once collected; do not share it beyond the people who process the reporting.
* If you are unsure about exemption codes or backup withholding, refer to the current IRS Form W-9 instructions rather than guessing.

## Before publishing

* This form is a data-collection aid, not a substitute for the official IRS Form W-9. It does not guarantee that the collected information will satisfy IRS requirements - confirm with the current IRS W-9 instructions and, if needed, a tax professional before relying on it for reporting.
* Since it collects taxpayer identification numbers, put this form on a secure collection method and limit who can view the responses.
* The payer is responsible for how the collected information is used for tax reporting; this form does not complete that reporting on its own.
* Check whether your jurisdiction imposes additional retention or notification obligations before storing taxpayer identification numbers.
