# Supplier Contract Renewal Form - Help Guide

## Purpose

This form is used by procurement and administrative staff to request the renewal of an existing supplier contract. It captures the supplier's details, the current contract dates, the desired renewal period, and the business reason for renewing, so the procurement team can review and prepare the updated agreement. The form collects the information needed to start the renewal review; it does not by itself extend or change any legal agreement.

## How To Complete This Form

1. Enter the supplier's legal **Supplier Name** and any internal **Supplier ID or Code**.
2. Provide the **Supplier Contact Person**, plus their email and phone so procurement can reach them.
3. Reference the **Current Contract Number** and the current start and end dates.
4. Specify the **Renewal Term (months)** and the requested **Renewal Start Date** (and end date, if known).
5. Enter the **Contract Value** over the renewal term, if it is known.
6. Explain the **Reason for Renewal**, noting any changes to scope, pricing, or terms.
7. Add any **Additional Notes** for the procurement team.

## Field-by-Field Explanation

- **Supplier Name** (`supplier_name`, text, required): The full legal name of the supplier.
- **Supplier ID or Code** (`supplier_id`, text, optional): The supplier's internal identifier, if assigned.
- **Supplier Contact Person** (`contact_person`, text, required): The person coordinating the renewal on the supplier's side.
- **Supplier Email** (`supplier_email`, email, optional): Email for the supplier contact.
- **Supplier Phone** (`supplier_phone`, text, optional): Phone number for the supplier contact.
- **Current Contract Number** (`contract_number`, text, optional): The reference number of the existing contract.
- **Current Contract Start Date** (`contract_start_date`, date, optional): When the existing contract began.
- **Current Contract End Date** (`contract_end_date`, date, required): When the existing contract expires.
- **Renewal Term (months)** (`renewal_term`, number, required): The length of the renewal period in months.
- **Requested Renewal Start Date** (`renewal_start_date`, date, required): When the renewed contract should start.
- **Requested Renewal End Date** (`renewal_end_date`, date, optional): When the renewed contract should end, if known.
- **Contract Value** (`contract_value`, number, optional): Estimated value over the renewal term, in your local currency.
- **Reason for Renewal** (`renewal_reason`, text, required): The business justification, including scope or pricing changes.
- **Additional Notes** (`additional_notes`, text, optional): Anything else the procurement team should consider.

## Before Publishing

- This form does not create a binding renewal on its own. State clearly that a request is only the first step and that the actual renewal takes effect when a signed agreement is in place.
- Check the original contract for any auto-renewal, notice, or termination clauses so the requested dates are consistent with them.
- Have the draft renewal reviewed by legal or contracts before it is signed; do not rely on this form as legal advice or a substitute for a reviewed agreement.
- Confirm with the supplier whether pricing, terms, or scope are being renegotiated, and capture that in the Reason for Renewal.
- Treat supplier contact details and contract value as company-confidential data, and restrict access to the responses accordingly.
