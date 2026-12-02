# Telecom Field Inspection Checklist - Help Guide

## Purpose
This form records a structured site inspection of telecom equipment, from antennas and cabling to cabinets, power, and grounding. Field technicians use it to capture the condition of a site, flag any issues found, and hand that information to the maintenance or engineering team that will follow up. It collects the site location, the inspector and date, an overall equipment condition rating, a checklist of flagged issues with descriptions and priority, and the inspector's signature confirming the walkthrough.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Site Name** and **Site Type**, and fill in the **Site Address** so the record can be located later.
2. Add any **Access and Location Notes** that will help the next person reach the site.
3. Set the **Inspection Date** and enter your **Inspector Name**, plus your **Inspector ID or Team** if your organization tracks that.
4. Add the **Site Contact Number** and **Site Contact Email** only if an on-site contact was present.
5. Rate the overall **Equipment Condition** after your walkthrough.
6. In **Issue Flags**, select every issue you found, then use **Issue Descriptions** to explain each one in enough detail to act on it.
7. Assign an **Issue Priority** and update the **Issue Status** if you know how the issue will be handled.
8. Fill in the **Issue Reporter** and **Issue Reported Date** if someone other than you is tracking the report.
9. Record the **Site Status** and list **Photo References** for any photos you took, mapped to the issues above.
10. Add any remaining observations to **Notes**, then sign the **Inspector Signature** to confirm the inspection is complete and accurate.

## Field-by-Field Explanation
* **Site Name** (`site_name`, `text`, required: true): Name of the site as listed on your work order, so the record maps to the right asset.
* **Site Type** (`site_type`, `select_one`, required: true): The structure or facility inspected, such as a cell tower or rooftop site.
* **Site Address** (`site_address`, `text`, required: true): Full address or grid reference of the site.
* **Access and Location Notes** (`location_details`, `text`, required: false): Directions, access restrictions, or hazards the next person needs to reach the site.
* **Inspection Date** (`inspection_date`, `date`, required: true): The day the inspection was performed.
* **Inspector Name** (`inspector_name`, `text`, required: true): Who carried out the inspection.
* **Inspector ID or Team** (`inspector_details`, `text`, required: false): Employee ID, certification, or crew name for the record.
* **Site Contact Number** (`contact_number`, `text`, required: false): Phone number of the on-site contact, if any.
* **Site Contact Email** (`email`, `email`, required: false): Email of the site owner or facility contact, if provided.
* **Equipment Condition** (`equipment_condition`, `select_one`, required: true): Overall condition of the inspected equipment after the walkthrough.
* **Issue Flags** (`issue_flags`, `select_multiple`, required: true): The types of issues found, from antenna or cabling damage to grounding, corrosion, or unauthorized access.
* **Issue Descriptions** (`issue_descriptions`, `text`, required: false): Enough detail on each flagged issue for someone to act on it without re-visiting the site.
* **Issue Priority** (`issue_priority`, `select_one`, required: false): How urgently each flagged issue needs follow-up.
* **Issue Status** (`issue_status`, `select_one`, required: false): Whether the issue is still open, has been reported, or is already resolved.
* **Issue Reporter** (`issue_reporter`, `text`, required: false): Who reported the issues, if not the inspector.
* **Issue Reported Date** (`issue_reported_date`, `date`, required: false): When the issues were reported for follow-up.
* **Site Status** (`site_status`, `select_one`, required: false): Whether the site is Active, Inactive, or Pending at the time of inspection.
* **Photo References** (`photos`, `text`, required: false): File names or links for photos, mapped to the issues they document.
* **Notes** (`notes`, `note`, required: false): Additional observations, follow-up actions, or context.
* **Inspector Signature** (`inspector_signature`, `text`, required: true): Your signature confirming the inspection was completed and the findings are accurate.

## Before Publishing
- This form records an internal inspection; it is not a regulatory certification or a substitute for a formal audit where one is required by a license, lease, or utility agreement. If the site falls under specific compliance obligations (for example, tower safety or RF-exposure rules), confirm that this checklist is reviewed by whoever owns that obligation before it is used as an official record.
- Require the **Inspector Signature** field and make the **Site Name**, **Site Address**, **Inspection Date**, and **Issue Flags** fields mandatory in your publishing settings, so a submitted record always identifies the site, the date, and the findings.
- Safety-topic caution: this form must not imply that a "no issues" submission means the site is safe or compliant. Advise inspectors that a completed checklist reflects only the items observed on the day of the walkthrough.
- If you add the form to a public page, avoid collecting email addresses or contact numbers that are not needed for follow-up; keep the required set to what the maintenance team actually uses.
