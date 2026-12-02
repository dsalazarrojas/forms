# Healthcare Facility Access Declaration - Help Guide

## Purpose

This form records a brief declaration from anyone entering a healthcare facility — patient, visitor, contractor, or staff — confirming who they are, where they need to go, and that they meet the facility's current access and health-screening requirements. It is used at reception or pre-registration to manage safe entry and trace visits if needed.

## How To Complete This Form

Enter your name and contact details exactly as on your identification so staff can verify you at the door. Select your role and the area you need to access, provide the visit date, and answer the health screening declaration honestly according to the signs posted at entry. Type your full name in the final consent field to confirm the declaration.

## Field-by-Field Explanation

- **Full Name** (`declarant_name`, text, required): Your legal name for the entry log.
- **Your Role** (`declarant_role`, select_one, required): Helps staff apply the correct access rules for patients versus visitors and contractors.
- **Phone Number** (`contact_phone`, text, required): Day-of-visit contact in case staff need to reach you.
- **Email Address** (`contact_email`, email, optional): For visit confirmation or contact tracing follow-up if required.
- **Facility or Area to Be Accessed** (`facility_area`, text, required): Specific ward, clinic, or building so access can be granted only where needed.
- **Date of Access** (`access_date`, date, required): Calendar date of the planned entry.
- **Patient Being Visited** (`patient_visited`, text, optional): If you are a visitor, the name of the patient. Patients leave this blank.
- **Health Screening Declaration** (`health_declaration`, select_one, required): Your attestation regarding symptoms and exposure per current facility policy.
- **Accessibility or Support Needs** (`access_needs`, text, optional): Mobility, interpreter, or other support so staff can prepare.
- **Emergency Contact** (`emergency_contact`, text, optional): Someone to call if you need assistance while on site.
- **Declaration and Consent** (`declaration_confirm`, text, required): Typed signature confirming the information is accurate and you will follow facility rules.

## Before Publishing

This form handles health-related attestations and must not promise medical clearance or compliance with any specific regulation such as HIPAA, ADA, or local infection-control codes. Before publishing, replace the generic health-screening options with your facility's current policy, add your privacy notice explaining how entry logs are stored and how long they are retained, restrict access to authorized staff, and have your compliance team review the wording. Do not collect more medical detail than necessary for access decisions, and provide an alternative (such as assisted paper entry) for visitors who cannot complete the digital form.
