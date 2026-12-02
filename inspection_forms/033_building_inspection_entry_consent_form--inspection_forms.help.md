# Building Inspection Entry Consent Form - Help Guide

## Purpose
This form records authorization from a property owner or landlord for an inspector to enter a property and perform a scheduled building inspection. It captures the property and tenant details, the inspection type and purpose, inspector information, scheduling, access arrangements, and the owner's consent for entry and photo documentation. The completed form makes the scope and conditions of the inspection clear to everyone involved.

## How To Complete This Form
To complete this form, please follow these steps:

1. Enter the property owner or landlord's name, address, and contact details.
2. Provide the tenant's information, if a tenant occupies the property.
3. Select the type of inspection and describe its purpose.
4. Enter the inspector's name and contact details.
5. Schedule the inspection by selecting a date and time, and a preferred time window if relevant.
6. Choose how the inspector will access the property and whether the owner or tenant must be present.
7. Note any restricted areas, pets, security systems, or hazards.
8. Confirm your authorization for the inspection, photo/video documentation, and report distribution.
9. Acknowledge the liability statement and provide any additional information.

## Field-by-Field Explanation
- **Building Inspection Entry Consent** (`consent_header`, note): The title and introduction to the form.
- **Property owner or landlord name** (`property_owner_name`, text, required): The name of the person granting access to the property.
- **Property address** (`property_address`, text, required): The full address of the property to be inspected.
- **Unit number or apartment (if applicable)** (`property_unit`, text, optional): The unit or apartment number for multi-unit buildings.
- **Email address** (`owner_email`, email, required): The owner or landlord's email for inspection correspondence.
- **Phone number** (`owner_phone`, text, required): The owner or landlord's phone number.
- **Tenant Information (if applicable)** (`tenant_info`, note): Details about a tenant if one occupies the property.
- **Tenant name** (`tenant_name`, text, optional): The name of the tenant, if applicable.
- **Tenant contact information** (`tenant_contact`, email, optional): The tenant's email address, if applicable.
- **Tenant phone number** (`tenant_phone`, text, optional): The tenant's phone number, if applicable.
- **Inspection Details** (`inspection_details`, note): What type of inspection is being performed and why.
- **Type of inspection** (`inspection_type`, select_one, required): The kind of inspection that will take place.
  * Routine maintenance inspection
  * Annual inspection
  * Pre-lease inspection
  * Move-out inspection
  * Safety inspection
  * Pest control inspection
  * Damage assessment
  * Insurance required
  * Code compliance
  * Other
- **Purpose of inspection** (`inspection_purpose`, text, required): Why this inspection is being conducted.
- **Inspector Information** (`inspector_info`, note): Details about the person or company performing the inspection.
- **Inspector or inspection company name** (`inspector_name`, text, required): The name of the inspector or company performing the inspection.
- **Inspector email** (`inspector_email`, email, required): The inspector's email address.
- **Inspector phone number** (`inspector_phone`, text, required): The inspector's phone number.
- **Inspection company (if applicable)** (`inspection_company`, text, optional): The inspection company, if different from the inspector.
- **Inspector license or credentials** (`inspector_credentials`, text, optional): The inspector's license number or credentials, if applicable.
- **Inspection Scheduling** (`scheduling`, note): When the inspection is requested to take place.
- **Requested inspection date** (`requested_date`, date, required): The date the inspection is requested.
- **Requested inspection time** (`requested_time`, time, required): The time the inspection is requested.
- **Preferred time window** (`time_window`, select_one, optional): The time of day that works best.
  * Early morning (6am-9am)
  * Late morning (9am-12pm)
  * Afternoon (12pm-5pm)
  * Evening (5pm-8pm)
  * Flexible
- **Estimated inspection duration** (`estimated_duration`, select_one, optional): How long the inspection is expected to take.
  * Under 30 minutes
  * 30 minutes - 1 hour
  * 1-2 hours
  * 2-3 hours
  * Over 3 hours
  * Unknown
- **Access Arrangements** (`access_arrangements`, note): How the inspector will get into the property.
- **How will inspector access the property?** (`key_access`, select_one, required): The arrangement for the inspector to gain entry.
  * Key provided
  * Property owner will be present
  * Lockbox code
  * Electronic lock access
  * Other arrangement
- **Property owner/tenant presence required** (`required_presence`, select_one, required): Whether the owner or tenant needs to be present.
  * Yes, owner/tenant must be present
  * Not required
  * Preferred but not required
  * Tenants must not be present
- **Restricted areas or access limitations** (`access_restrictions`, text, optional): Off-limits areas, locked rooms, or access limitations.
- **Pets present on property** (`pet_information`, select_one, optional): Whether pets are on the property and how they will be handled.
  * Yes - Pets present
  * Yes - Pets will be secured
  * No pets
- **Security and Safety** (`security_info`, note): Security systems and hazards the inspector should know about.
- **Security system present** (`security_system`, select_one, optional): Whether a security system is present and how it will be handled.
  * Yes - Code will be provided
  * Yes - Owner will disarm
  * No security system
- **Hazardous materials or special hazards** (`hazardous_materials`, select_one, optional): Known hazards, such as mold or asbestos.
  * None known
  * Possible mold
  * Known mold
  * Asbestos suspected
  * Other hazards
  * Unknown
- **Inspector liability insurance** (`liability_coverage`, select_one, optional): Whether the inspector has liability insurance coverage.
  * Yes, proof provided
  * Yes, on file
  * No
  * Unknown
- **Consent and Authorization** (`consent_authorization`, note): Confirm your authorization for the inspection and related documentation.
- **I authorize the inspection to proceed** (`inspection_authorization`, select_one, required): Whether you authorize the inspection.
  * Yes, authorized
  * Yes, with conditions
  * No, not authorized
- **Photo/video documentation authorization** (`photography_consent`, select_one, required): Whether photos or video may be taken during the inspection.
  * Yes, authorized
  * No, photography prohibited
  * Yes, specific areas only
- **Report distribution consent** (`report_distribution`, select_one, optional): Who is authorized to receive the inspection report.
  * Authorized to share with stated parties
  * Report for owner/landlord only
  * Report for multiple parties
- **I acknowledge property access and assume responsibility** (`liability_acknowledgment`, select_one, required): Confirmation of the property access acknowledgment.
  * Yes, acknowledged
  * No
- **Additional information or special requests** (`additional_info`, text, optional): Any other information or special requests.

## Tips
- Complete every required field so the inspector has everything they need before arriving.
- Be specific about restricted areas, hazards, and access arrangements — this helps the inspection run safely and smoothly.
- Only the property owner or landlord with the authority to grant access should complete and sign this form.
- Keep a copy of the completed consent form for your records.

## Before Publishing
This form grants physical access to a property and collects personal details of owners, tenants, and inspectors, so it should only be used by parties with the authority to grant entry and should not be published as a public web form. Before publishing it, have it reviewed for compliance with local building inspection, landlord-tenant, and property entry laws, since entry requirements and notice periods vary by jurisdiction. Do not imply that the consent form replaces any legally required notice or inspection authorization — confirm what your local rules require. Store the form securely because it may contain security codes, lockbox information, and details about the property's security system, and share those details only with the authorized inspector. Consider whether the hazardous-materials and liability sections need to be confirmed or reviewed by the inspection company before the inspection date.
