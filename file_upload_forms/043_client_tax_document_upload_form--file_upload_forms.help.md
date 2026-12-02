# Client Tax Document Upload Form - Help Guide

## Purpose
The Client Tax Document Upload Form is used by tax preparers and accountants to collect the income documents they need from a client before preparing that client's return. Clients fill in their contact details and filing status, then upload each relevant document type - W-2 forms, 1099 forms, business income records, deduction receipts, mortgage and property tax statements, investment documents, and prior-year returns. It collects the documents and basic identifiers needed to prepare a return for the stated tax year. This form gathers information for preparation only; it does not file taxes, and uploading documents here does not submit anything to the IRS.

## How To Complete This Form
To send your documents, follow these steps:
1. Enter your legal name, the tax year, and your email and phone so the preparer can reach you.
2. Select your **Filing Status**.
3. Under **Required Tax Documents**, upload every document type that applies to you - W-2s, 1099s, business income records, deduction receipts, mortgage and property tax statements, investment statements, and education expenses.
4. Add a prior-year return if you have one and any other relevant documents.
5. Use **Additional Notes or Comments** to flag unusual circumstances, then submit.

## Field-by-Field Explanation
* **Client Information** (`client_info_header`, note, optional): Section header - enter your contact details below.
* **Client Name** (`client_name`, text, required): Your legal name as it appears on your tax return.
* **Tax Year** (`tax_year`, number, required): The tax year the documents relate to.
* **Email Address** (`client_email`, email, required): For sending your completed return and updates.
* **Phone Number** (`client_phone`, text, required): In case the preparer has questions.
* **Filing Status** (`tax_filing_status`, select_one, required): Single, married filing jointly or separately, head of household, or qualifying widow(er).
* **Required Tax Documents** (`documents_header`, note, optional): Section header - upload each applicable document below.
* **W2 Forms** (`w2_forms`, text, optional): All W-2s if you were employed.
* **1099 Forms** (`1099_forms`, text, optional): Self-employment, interest, and dividend 1099s.
* **Business Income Documents** (`business_income_documents`, text, optional): Profit and loss statements, invoices, and similar records.
* **Deduction Receipts and Documentation** (`deduction_receipts`, text, optional): Medical, charitable, and business expense records.
* **Mortgage Interest Statements** (`mortgage_statements`, text, optional): Form 1098 or your lender statement.
* **Property Tax Statements** (`property_tax_documents`, text, optional): Real estate or personal property tax records.
* **Investment Documents** (`investment_documents`, text, optional): 1099-B, 1099-DIV, and brokerage statements.
* **Education Expense Documents** (`education_expenses`, text, optional): Form 1098-T or tuition receipts.
* **Prior Year Tax Return** (`prior_year_return`, text, optional): Your previous-year return for reference.
* **Other Documents** (`other_documents`, text, optional): Any other relevant tax documents.
* **Additional Notes or Comments** (`additional_notes`, text, optional): Explain any unusual circumstances.

## Tips
* Upload every document that applies - missing documents can delay preparation.
* Make sure uploaded files are legible; blurry scans often have to be requested again.
* If a document type does not apply to you (e.g., no mortgage), you can leave it blank.

## Before publishing
This form collects highly sensitive data - W-2s and tax statements contain Social Security numbers and financial details. Before publishing, ensure submissions are encrypted in transit and at rest, access is restricted to the preparer team, and you have a clear retention and secure-deletion policy. Tell clients exactly who can see their documents and how long they are kept. Do not imply that submitting this form files a tax return with the IRS or any tax authority, and do not present the form as providing tax advice - preparation is done separately by the preparer after the documents arrive. Confirm you will not use the client's data for marketing without consent, and that you meet any obligations you have under data-protection rules in your jurisdiction.
