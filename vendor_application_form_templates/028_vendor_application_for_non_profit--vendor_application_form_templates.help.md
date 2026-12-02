# Vendor Application For Non Profit - Help Guide

## Purpose

This form lets a non-profit organization apply to become an approved vendor or supplier for a partner organization. It collects the non-profit's legal and contact details, the goods or services it provides, pricing and payment terms, tax and certification information, and business references. The reviewing organization uses the responses to evaluate eligibility, verify the non-profit's registration and credentials, and decide whether to add it to its vendor list.

## How To Complete This Form

1. Confirm your organization is a registered non-profit and identify your primary contact.
2. Enter your organization's legal name, address, phone, and email.
3. Describe the services or goods you offer, your pricing, and your payment terms.
4. Provide your tax identification number, certification details, and any business references.
5. Review your answers, sign, and date the form before submitting.

## Field-by-Field Explanation

- **Is Your Organization a Registered Non-Profit?** (`non_profit_info`, select_one, required): Select Yes if your organization is a registered non-profit. Select No if it is not registered.
- **Primary Contact Person** (`contact_info`, text, required): Enter the name and title of the person managing this application.
- **Services Offered** (`services_offered`, select_one, required): Select whether your business supplies goods, provides services, or both.
- **Do You Offer Goods?** (`goods_offered`, select_one, optional): Select Yes if your business sells physical goods.
- **Pricing Information** (`pricing_info`, text, required): Describe your pricing structure, rates, or quoting process so the reviewer understands your costs.
- **Payment Terms** (`payment_terms`, text, optional): State your standard payment terms, such as net 30 or milestone-based billing.
- **Shipping Methods** (`shipping_info`, select_one, optional): Select which shipping methods you support, such as ground or air.
- **Tax Identification Number** (`tax_info`, text, required): Enter your business tax identification number.
- **Agreement Terms** (`agreement_terms`, text, optional): Add any additional terms or conditions you propose.
- **Do You Hold Relevant Certifications?** (`certification_info`, select_one, optional): Select Yes if your business holds certifications relevant to this work, No if not, or Not Applicable if none apply.
- **Certification Number** (`certification_number`, text, optional): Enter your certification or license number.
- **Vendor's Signature** (`vendor_signature`, text, required): Type your full name to confirm the details in this application are accurate.
- **Date** (`date`, date, required): Enter the date you are submitting this application.
- **Time** (`time`, time, optional): Enter the time you are submitting this application, if your process requires it.
- **Non Profit Name** (`non_profit_name`, text, required): Enter the legal name of your non-profit organization.
- **Non Profit Address** (`non_profit_address`, text, required): Enter your organization's street, city, state, and zip code.
- **Non Profit Contact Person** (`non_profit_contact`, text, optional): Enter the name of your organization's main contact.
- **Non Profit Phone** (`non_profit_phone`, text, required): Enter the phone number for your organization.
- **Non Profit Email** (`non_profit_email`, email, required): Enter the email address for your organization.
- **Non Profit Website** (`non_profit_website`, text, optional): Enter your organization's website, if it has one.
- **Non Profit Fax** (`non_profit_fax`, text, optional): Enter a fax number if the organization uses one.
- **Non Profit License** (`non_profit_license`, text, optional): Enter the organization's registration or license number.
- **Vendor Reference Name** (`vendor_reference`, text, optional): Enter the name of a business reference who can vouch for your work.
- **Vendor Reference Details** (`vendor_reference_info`, text, optional): Describe your relationship with this reference.
- **Vendor Reference Contact Person** (`vendor_reference_contact`, text, optional): Enter the reference's primary contact person.
- **Vendor Reference Phone** (`vendor_reference_phone`, text, optional): Enter the reference's phone number.
- **Vendor Reference Email** (`vendor_reference_email`, text, optional): Enter the reference's email address.
- **Vendor Reference Website** (`vendor_reference_website`, text, optional): Enter the reference's website, if available.
- **Vendor Reference Fax** (`vendor_reference_fax`, text, optional): Enter the reference's fax number, if used.
- **Vendor Reference License** (`vendor_reference_license`, text, optional): Enter the reference's business license or registration number.
- **Vendor Reference Agreement** (`vendor_reference_agreement`, text, optional): Confirm the reference agreed to be contacted about this application.

## Before publishing

- **Confirm what you require from non-profits**: Decide which fields are mandatory before the form goes live — for example, whether proof of 501(c)(3) or local registration is required or just requested. The form currently makes the registration confirmation, contact, pricing, tax ID, signature, and date required; adjust the required flags to match your actual review process.
- **Keep tax and certification fields accurate**: The tax identification field expects a business tax ID. If your process also needs to verify a non-profit status document or specific certification, note that separately rather than asking for it in the tax field.
- **Guard the sensitive business data**: This form collects tax identification numbers, license numbers, and reference contact details. Limit who can view submissions and store them securely.
- **Make the agreement clear**: The terms-of-agreement note is informational. If you need a binding acknowledgment, add an explicit consent question (such as "I agree to the vendor terms and conditions") and block submission when the vendor does not agree.
- **Confirm the reference policy**: If you plan to contact references, tell applicants in advance and make sure the reference fields are clearly optional or required as your process dictates.
- **This is a template, not a legal contract**: Have a reviewer confirm the form's eligibility and terms align with your procurement or partnership policies before use.

Note: This help guide is based on the provided YAML fields, and explanations are provided for every field to make the user understand the purpose and usage of each field.
