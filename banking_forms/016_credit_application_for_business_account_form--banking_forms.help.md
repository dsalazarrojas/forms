# Business Account Credit Application Form - Help Guide

## Purpose
This form lets businesses apply for a credit account with your institution by providing legal identity, account preferences, and contact details. Applicants specify their business structure, requested credit limit, and payment terms, and authorize your review. Your team uses it to evaluate eligibility and follow up with the applicant.

## How To Complete This Form
1. Enter your business legal name, entity type, tax ID, and primary business address.
2. Select the account type you are applying for, enter the requested credit limit, and choose your preferred payment terms.
3. Provide the primary contact's name, email, and phone, indicate whether you are a new or existing customer, and confirm the authorization acknowledgement before submitting.

## Field-by-Field Explanation
* **Business Legal Name** (`business_name`, text, required): Registered name of the business exactly as it appears on legal documents.
* **Business Entity Type** (`business_entity_type`, select_one, required): Sole Proprietorship, Partnership, LLC, Corporation, Nonprofit, or Other.
* **Tax ID Number** (`tax_id_number`, text, required): EIN or business tax ID; handled as confidential.
* **Business Address** (`business_address`, text, required): Primary street address of the business.
* **Requested Account Type** (`account_type`, select_one, required): Business Checking, Business Savings, Business Credit Line, or Other.
* **Requested Credit Limit** (`requested_credit_limit`, number, required): Dollar amount you are requesting.
* **Preferred Payment Terms** (`payment_term_preference`, select_one, optional): Net 15, Net 30, Net 60, or Custom.
* **Annual Revenue** (`annual_revenue`, number, optional): Approximate annual revenue to support the review.
* **Primary Contact Name** (`contact_name`, text, required): Person responsible for this application.
* **Contact Email** (`contact_email`, email, required): Where updates about this application will be sent.
* **Contact Phone** (`contact_phone`, text, required): Best number for follow-up.
* **Existing Customer Status** (`account_status`, select_one, required): Whether you already hold an account with us.
* **Additional Notes** (`additional_notes`, text, optional): Any context that helps the review.
* **Authorization Acknowledgement** (`authorization_ack`, select_one, required): Confirm accuracy and authorize the institution to review the application.

## Tips
* Enter the business legal name exactly as registered — mismatches slow verification.
* Request a credit limit that reflects actual need; inflated requests may require additional documentation.
* Keep tax ID handling consistent with your security policy — this form should be served over an encrypted connection.

## Before publishing
This form collects sensitive business and tax information — serve it only over HTTPS, restrict access to authorized reviewers, and state your data retention and privacy policy clearly. Do not imply that submission guarantees approval, a specific credit limit, interest rate, or account terms; all credit decisions require your institution's review under applicable banking regulations. Have your legal and compliance team confirm required disclosures (such as fair lending and adverse-action notices) for your jurisdiction before publishing. Payment terms offered here are requests, not binding commitments.
