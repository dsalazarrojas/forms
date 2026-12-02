# Writ of Garnishment Request - Help Guide

## Purpose
Use this form to start a request for a writ of garnishment, typically prepared by a law office or court clerk on behalf of a judgment creditor. It collects the parties' names and contact details, the underlying court case number, the type and legal basis of the garnishment, and the amount to collect, so the request can be drafted and filed with the court. This is an intake form, not a court-approved document.

## How To Complete This Form
1. Enter the requesting party's full legal name and contact information.
2. Identify the judgment creditor and the judgment debtor clearly; these are the two parties named on the underlying judgment.
3. Provide the court case number of the judgment this garnishment is based on.
4. Choose the garnishment type and the reason that applies, selecting every reason that fits.
5. Enter the exact amount you want to collect through the garnishment.
6. Include any bankruptcy case details only if a bankruptcy is active.

## Field-by-Field Explanation
* **Requesting Party Full Name** (`requestor_name`, text, required): The person or entity requesting the garnishment.
* **Contact Email** (`email`, email, required): Where correspondence about this request will be sent.
* **Phone Number** (`phone_number`, text, optional): A backup contact line.
* **Mailing Address** (`address`, text, required): The requesting party's full mailing address.
* **Date of Birth** (`date_of_birth`, date, optional): Only if your court's form requires it.
* **Judgment Creditor Name** (`creditor_name`, text, required): The party owed the debt.
* **Judgment Debtor Name** (`debtor_name`, text, required): The party whose wages or assets would be garnished.
* **Court Case Number** (`case_number`, text, required): The case number of the judgment being enforced.
* **Judgment Date** (`court_filing_date`, date, optional): When the underlying order was entered, if known.
* **Garnishment Type** (`garnishment_type`, select_one, required): Wage, bank account, tax refund, or other.
* **Reason for Garnishment** (`reason_for_garnishment`, select_multiple, required): The legal basis; select all that apply.
* **Amount to Collect** (`amount`, number, required): The amount being sought through the garnishment.
* **Bankruptcy Case Details** (`bankruptcy_code`, text, optional): Any active bankruptcy case number or code section.
* **Additional Notes** (`notes`, text, optional): Context for whoever drafts the writ.

## Tips
* Copy names and the case number exactly as they appear on the underlying court order to avoid filing delays.
* Confirm the exact amount owed before submitting; an overstated amount can complicate the filing.
* Gather a copy of the judgment before you start, since several fields rely on it.

## Before publishing
* Garnishment procedures, fees, forms, and service requirements vary by state and court. Verify this intake form matches the requirements of the specific court where it will be filed, and have a licensed attorney review it before it is used.
* This form collects sensitive identifying and financial information. Store and transmit it securely, and follow your office's data retention rules.
* Submitting this form requests a garnishment; it does not create one, and the court must still issue the writ. Make this clear to users and recommend they consult an attorney for legal advice.
