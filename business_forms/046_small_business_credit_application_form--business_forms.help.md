# Small Business Credit Application - Help Guide

## Purpose
This form collects the information a lender needs for an initial review of a small business credit request. It is used by small business owners or authorized officers applying for a line of credit, term loan, or business card. The form gathers business identity, ownership, banking, and revenue details so the lender can assess eligibility before requesting full documentation.

## How To Complete This Form
1. Enter the business legal name, address, city, state, ZIP, and business structure.
2. Provide owner contact, employment status, and business revenue, plus bank name and account type.
3. Indicate whether you authorize a credit check and submit. Only the last four digits of your SSN are requested at this stage; the lender will use a secure channel if more is needed.

## Field-by-Field Explanation
* **Business Name** (`business_name`, text, required): Registered legal name.
* **Street Address** (`street_address`, text, required): Primary business address.
* **City** (`city`, text, required): Business city.
* **State or Territory** (`state`, text, required): Two-letter abbreviation.
* **ZIP Code** (`zip_code`, text, required): Postal code.
* **Business Structure** (`business_type`, select_one, required): Sole Proprietorship, LLC, Partnership, Corporation, or Nonprofit.
* **Business Description** (`business_description`, text, optional): What the business does.
* **Owner Full Name** (`owner_name`, text, required): Primary applicant.
* **Owner Address** (`owner_address`, text, required): Residential or mailing address.
* **Owner Phone Number** (`owner_phone_number`, text, required): Contact number.
* **Owner Email** (`owner_email`, email, required): For updates and verification.
* **Owner Date of Birth** (`owner_dob`, date, optional): For identity verification if required.
* **Last 4 Digits of SSN** (`owner_ssn_last4`, text, optional): Initial screening only — full SSN collected securely later if needed.
* **Bank Name** (`bank_name`, text, required): Where funds are held.
* **Bank Routing Number** (`bank_routing_number`, text, optional): Nine digits, requested securely if required.
* **Number of Employees** (`business_employees`, number, required): Current headcount.
* **Years in Business** (`years_in_business`, number, required): Time operating.
* **Years in Industry** (`business_years_in_industry`, number, optional): Broader industry experience.
* **Bank Account Type** (`bank_account_type`, select_one, required): Business Checking, Business Savings, or Other.
* **Authorize Credit Check?** (`owner_credit_authorized`, select_one, required): Explicit consent for a credit inquiry.
* **Owner Employment Status** (`owner_employment_status`, select_one, required): Employment situation.
* **Annual Business Revenue (USD)** (`owner_income`, number, required): Gross revenue for the last twelve months.

## Before Publishing
This form touches sensitive financial and identity data. Do not collect full SSNs or full routing numbers through an unsecured form — this version asks only for the last four of the SSN and makes the routing number optional so your lender can collect them through a secure channel. Make clear that submitting the form is not a credit approval and that all offers are subject to underwriting. Store submissions encrypted, limit access to authorized underwriters, and publish your privacy notice and adverse-action disclosure where applicants will see them before submitting.
