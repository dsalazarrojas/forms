# Rental Agreement Access Form - Help Guide

## Purpose
Landlords, property managers, and tenants use this form to record the key terms of a residential rental agreement in one place. It collects both parties' contact details, the property and lease dates, the rent and payment terms, and a record of the signed agreement. The completed form gives both sides a shared reference for the agreement and supports follow-up like issuing the lease document and managing move-in and move-out.

## How To Complete This Form
1. Fill in the tenant's and landlord's contact details and the property address.
2. Enter the agreement, move-in, and move-out dates along with the lease term.
3. Record the rent amount, rent frequency, payment method, and any security deposit.
4. Answer the included-features questions (utilities, parking, pets) and note move-in or move-out requirements.
5. Both tenant and landlord type their names as electronic signatures before submitting.

## Field-by-Field Explanation
* **Tenant Full Name** (`tenant_full_name`, text, required): The tenant's full legal name.
* **Tenant Email** (`tenant_email`, email, required): Where agreement correspondence is sent.
* **Tenant Phone** (`tenant_phone`, text, required): A phone number for the tenant.
* **Tenant Address** (`tenant_address`, text, required): The tenant's current mailing address.
* **Property Address** (`property_address`, text, required): The full address of the rented property.
* **Property Type** (`property_type`, select, required): Whether it is an apartment, house, duplex, or condo.
* **Agreement Date** (`agreement_date`, date, required): The date the agreement is signed.
* **Move-In Date** (`move_in_date`, date, required): When the tenant takes possession.
* **Move-Out Date** (`move_out_date`, date, optional): When the lease ends, if fixed-term.
* **Lease Term** (`lease_term_months`, number, optional): Lease length in months.
* **Monthly Rent Amount** (`rent_amount`, number, required): The rent amount per month.
* **Rent Frequency** (`rent_frequency`, select, required): Whether rent is weekly, bi-weekly, or monthly.
* **Payment Method** (`payment_method`, select, required): How rent is paid.
* **Security Deposit** (`security_deposit_amount`, number, optional): Deposit required at move-in.
* **Landlord Full Name** (`landlord_full_name`, text, required): The landlord or property manager.
* **Landlord Email** (`landlord_email`, email, required): Contact email for the landlord.
* **Landlord Phone** (`landlord_phone`, text, optional): Contact phone for the landlord.
* **Utilities Included** (`utilities_included`, select, required): Whether utilities are included in rent.
* **Parking Included** (`parking_included`, select, optional): Whether parking is included.
* **Pets Allowed** (`pets_allowed`, select, optional): Whether pets are permitted.
* **Move-In Requirements** (`move_in_requirements`, text, optional): Conditions to meet before moving in.
* **Move-Out Requirements** (`move_out_requirements`, text, optional): Conditions to meet when moving out.
* **Tenant Signature** (`tenant_signature`, text, required): Tenant's typed name as their signature.
* **Landlord Signature** (`landlord_signature`, text, required): Landlord's typed name as their signature.

## Tips
- Verify dates and rent amounts against the actual lease before submitting.
- Both parties should review the completed form before signing.
- Keep a copy of the submitted form for your records and reference in the lease.

## Before publishing
- This form records agreement terms but is not a legal document on its own; make clear it is a record-keeping tool, not a replacement for a professionally reviewed lease.
- Do not imply that submitting this form makes the agreement legally binding or compliant with local landlord-tenant law; advise both parties to have the final lease reviewed by a qualified person.
- If you collect payment details or financial amounts, store them securely and limit who can view the responses.
