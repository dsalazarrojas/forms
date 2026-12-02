# Motorcycle License Application

## Purpose
This form gathers the personal, license, insurance, and vehicle information needed to apply for a motorcycle credential. It is used by first-time and renewing applicants and by the licensing agency staff who verify eligibility and schedule tests. Each submission represents one person's application for a motorcycle license class, so information must be accurate and match supporting documents.

## How to Complete This Form
Enter your legal name, birth date, address, and contact details exactly as on your ID. Provide existing license numbers only if you have them, select the motorcycle class and vehicle types you plan to ride, and fill in insurance and registration fields as they currently stand — leave dates blank where not yet applicable. Review everything against your documents before submitting and follow the confirmation page for testing or documentation next steps.

## Field-by-Field Explanation

* **First Name** (`basic_info`, text, required): Legal first name.
* **Last Name** (`last_name`, text, required): Legal last name.
* **Date of Birth** (`date_of_birth`, date, required): YYYY-MM-DD; must meet age eligibility.
* **Street Address / City / State / ZIP Code** (`address`, `city`, `state`, `zip_code`, required): Residential address for correspondence. State is California, New York, Texas, or Other.
* **Phone Number** (`phone_number`, text, required): Best contact number.
* **Email Address** (`email`, email, required): For application updates.
* **Existing Driver License Number (If Any)** (`rider_license_number`, text, optional): Current driver license; leave blank if none.
* **Motorcycle License Class Requested** (`motorcycle_license_type`, select one, required): Class M1, Class M2, or Endorsement Add-On.
* **Vehicle Type(s) You Plan to Ride** (`vehicle_class`, select multiple, optional): Standard Motorcycle, Scooter, Moped, Three-Wheeled Motorcycle.
* **Existing Motorcycle License Number / Issue / Expiration** (`motorcycle_license_number`, `motorcycle_license_issue_date`, `motorcycle_license_expiration_date`, optional): Only if renewing or transferring; otherwise blank.
* **Current Motorcycle License Status (If Any)** (`motorcycle_license_status`, select one, optional): First Time Applicant, Active, Expired, or Suspended/Revoked.
* **Motorcycle Insurance Status** (`insurance_policy_status`, select one, optional): Insured, Will Insure Before Riding, or Not Yet Applicable.
* **Insurance Policy Start / Expiration Date** (`insurance_policy_issue_date`, `insurance_policy_expiration_date`, date, optional): Only if currently insured.
* **Vehicle Registration Date and Status** (`vehicle_registration_date`, date, optional; `vehicle_registration_status`, select one, optional): Registered, Not Yet Registered, or Pending.
* **Planned License Renewal or Test Date** (`vehicle_license_renewal_date`, date, optional): Scheduled test date if known.
* **Where Are You in the Licensing Process?** (`vehicle_license_renewal_status`, select one, optional): Ready to Schedule, Scheduled, Awaiting Results, or Renewal.
* **Prior Cancellation Date and Status** (`vehicle_license_cancellation_date`, date, optional; `vehicle_license_cancellation_status`, select one, optional): Not Applicable, Cancellation in Progress, or Cancellation Complete.

## Before Publishing

Replace state options and license class names with those of the issuing jurisdiction — do not leave the three-state example if you operate elsewhere. Link to the official license manual, fee schedule, and testing requirements, and add a clear disclaimer that submitting this form does not guarantee approval and that all eligibility is determined by the licensing authority. Do not claim legal validity or reciprocity this form cannot provide; have counsel review the disclosure and ensure personal data is encrypted, access-controlled, and retained only as required by law. Clarify whether insurance or registration is required at application or only before riding on public roads in your jurisdiction.
