# Property Lease Termination Form - Help Guide

## Purpose
This form formalizes a request to end a tenancy and creates a shared record for landlord and tenant. It is used when a fixed-term lease is expiring, an early termination is requested, or both parties agree to close the agreement. It captures the dates, reasons, and financial details needed to coordinate move-out, inspections, and deposit settlement.

## How To Complete This Form
Enter the property address and the legal names of landlord and tenant exactly as they appear in the lease. Choose the reason for termination and enter the requested termination and move-out dates, plus notice given. Add rent owed, deposit amount, inspection timing, and how keys will be returned, then provide your preferred contact method for follow-up.

## Field-by-Field Explanation
* **Property Address** (`property_address`, text, required): Rental unit address.
* **Landlord or Management Company** (`landlord_name`, text, required): Landlord of record.
* **Tenant Name** (`tenant_name`, text, required): Primary tenant.
* **Original Lease Start Date** (`lease_start_date`, date, optional): When tenancy began.
* **Requested Termination Date** (`termination_date`, date, required): Proposed end date.
* **Reason for Termination** (`reason_for_termination`, select_one, required): End of term, early termination, mutual agreement, breach, or sale.
* **Notice Period Given** (`notice_period`, number, optional): Days of notice.
* **Move-Out Date** (`move_out_date`, date, optional): Vacate and key-return date.
* **Rent or Fees Owed** (`rent_owed`, number, optional): Outstanding balance or 0.
* **Security Deposit Amount** (`security_deposit`, number, optional): Deposit on file.
* **Final Inspection Date** (`last_property_inspection`, date, optional): Walk-through date.
* **Key Return Status** (`key_return_status`, text, optional): How keys will be returned.
* **Property Condition Notes** (`property_condition`, text, optional): Damage or cleaning notes.
* **Preferred Contact Method** (`contact_preference`, select_one, optional): Phone, email, or letter.
* **Contact Phone** (`contact_phone`, text, optional): Phone contact.
* **Contact Email** (`contact_email`, email, required): Email contact.
* **Additional Notes** (`additional_notes`, text, optional): Forwarding address or other info.

## Before publishing
This form records a termination request — it does not by itself end a lease, waive notice requirements, or determine deposit handling. Rights and obligations depend on the signed lease and local landlord-tenant law, so have the request reviewed against those terms and require written confirmation from both parties before acting. Do not imply that selecting a reason or submitting the form guarantees approval. Customize reasons and deadlines to match your lease template and jurisdiction, protect financial data, and retain records per your policy. Deposit deductions and property damage determinations must follow a documented inspection, not this form alone.

## Tips
* Attach the relevant lease excerpt or reference the lease date if the agreement has been amended.
* Confirm the notice period in your lease before entering it — insufficient notice may delay the requested date.
