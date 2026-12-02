# Vendor Onboarding Approval Request Form - Help Guide

## Purpose
This form initiates the internal review and approval process for bringing on a new vendor. It is completed by the employee or department sponsoring the vendor and collects the vendor's business identity, contact information, service description, and the business justification so approvers can evaluate risk, need, and compliance before any contract or purchase is issued.

## How To Complete This Form
1. Enter the vendor's legal name, DBA if applicable, category, and a concise description of the goods or services they will provide.
2. Provide the vendor representative's name, email, and phone, along with the vendor's full street address, city, state or province, ZIP, and country.
3. Enter your own name and requesting department so approvers know the internal sponsor.
4. Use Business Justification to explain why this vendor is needed, what alternatives were considered, and any expected contract value or term, then submit for review.

## Field-by-Field Explanation

* **Vendor Legal Name** (`vendor_legal_name`, text, required): Official registered business name for due diligence and contracting.
* **Doing Business As (DBA)** (`vendor_dba`, text, optional): Trade name if it differs from the legal name.
* **Vendor Category** (`vendor_category`, select_one, required): The type of goods or services provided.
* **Description of Goods or Services** (`vendor_description`, text, required): What the vendor will deliver and how it will be used internally.
* **Vendor Representative Name** (`vendor_representative`, text, required): Primary business contact at the vendor.
* **Representative Email** (`representative_email`, email, required): Business email for verification and contracting correspondence.
* **Representative Phone** (`representative_phone`, text, optional): Business phone for follow-up.
* **Vendor Street Address** (`vendor_address`, text, required): Primary business address for records and compliance checks.
* **City** (`vendor_city`, text, required): City component of the address.
* **State or Province** (`vendor_state`, text, optional): Region component; required for domestic vendors where applicable.
* **ZIP or Postal Code** (`vendor_zip`, text, optional): Postal code.
* **Country** (`vendor_country`, select_one, required): Country of operation for tax and compliance routing.
* **Requested By** (`requested_by`, text, required): Internal sponsor accountable for the request.
* **Requesting Department** (`department`, text, required): Department that will manage the vendor relationship and budget.
* **Business Justification** (`approval_notes`, text, optional): Need, alternatives, risk notes, and expected spend or term for approvers.

## Tips
* Verify the vendor's legal name against their business registration before submitting; mismatches are a common reason approvals are returned.
* Do not attach tax IDs, banking details, or other sensitive financial information to this request — those are collected through your secure vendor-setup process after approval.
* Check whether an approved vendor already exists for the same category before requesting a new onboarding.

## Before publishing
Configure the approval routing that this form feeds into — for example, procurement, finance, legal, and information-security reviews — and make clear that submitting the form is a request, not an approval or a commitment to purchase. This template does not itself perform due diligence, sanctions screening, or tax-compliance checks; your published process should describe what reviews actually occur and who is responsible for each. Limit visibility of vendor and requester information to approvers and retain records according to your procurement policy. If you handle vendor onboarding across jurisdictions, have counsel confirm tax, data-protection, and contracting requirements for each country you operate in.
