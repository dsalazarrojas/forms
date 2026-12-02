# Rental Agreement Declaration - Help Guide

## Purpose
This declaration captures the key terms of a residential or commercial rental so tenant and landlord can confirm them in one record. It is used by tenants, landlords, or property managers at the start or renewal of a lease to declare the property, parties, rent, and lease dates before filing. The form creates a concise summary that matches the signed lease without replacing it.

## How To Complete This Form
Enter the property address and a short description, then fill in the tenant and landlord contact details exactly as they appear on the lease. Record the monthly rent, payment frequency, lease start and end dates, duration, and how rent will be paid. Review everything, check the declaration box to confirm accuracy, and add the declaration date and any extra notes about deposits or utilities.

## Field-by-Field Explanation
* **Rental Property Address** (`property_address`, text, required): Street address including unit number and city.
* **Property Description** (`property_description`, text, optional): E.g., "2-bedroom, unfurnished, 85 sqm."
* **Tenant Full Name** (`tenant_name`, text, required): Primary tenant's legal name.
* **Tenant Phone Number** (`tenant_phone`, text, required): Best contact number.
* **Tenant Email** (`tenant_email`, email, optional): For sending confirmations.
* **Landlord Full Name** (`landlord_name`, text, required): Owner or company name on the lease.
* **Landlord Phone Number** (`landlord_phone`, text, required): Best contact number.
* **Landlord Email** (`landlord_email`, email, optional): Agent or owner email.
* **Monthly Rent Amount** (`rent_amount`, number, required): Numeric amount only; omit currency symbols.
* **Rent Payment Frequency** (`rent_frequency`, select_one, required): Weekly, Monthly, Quarterly, or Annually.
* **Lease Start Date** (`lease_start_date`, date, required): Tenancy start.
* **Lease End Date** (`lease_end_date`, date, required): Initial term end.
* **Lease Duration** (`lease_duration`, select_one, optional): Quick reference for common terms.
* **Payment Method** (`payment_method`, select_one, required): Bank Transfer, Cash, Cheque, or Direct Debit.
* **I Confirm the Agreement Terms Are True and Complete** (`agreement_terms_ack`, select_one, required): Declare that the information matches the signed lease.
* **Declaration Date** (`declaration_date`, date, required): Today's date or signing date.
* **Additional Notes** (`additional_notes`, text, optional): Deposits, utilities included, or special conditions.

## Before Publishing
This form is an administrative summary and not a substitute for a legally executed lease. Have a qualified person review your lease template for local tenancy-law requirements (notice periods, deposit handling, and required disclosures) before you collect declarations, and avoid language that implies legal approval of the terms. Store completed declarations securely, limit access to authorized staff, and ensure tenants understand this is a declaration of what was agreed, not the agreement itself.
