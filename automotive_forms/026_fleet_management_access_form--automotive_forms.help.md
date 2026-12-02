# Fleet Management Access Request Form - Help Guide

## Purpose
This form lets employees and authorized drivers request access to company fleet vehicles. Fleet managers use it to verify driver credentials, assign the right vehicles and access level, and record when access begins and ends. It collects personal identification, license status, vehicle preferences, and the business reason for access.

## How To Complete This Form
1. Enter your full name, work email, and phone number so the fleet manager can contact you.
2. Indicate whether you hold a valid driver license and select the type of vehicle you need.
3. If you are requesting a specific vehicle, enter its make and model; otherwise leave that field blank.
4. Choose your requested access level and the start and end dates for access.
5. Confirm the vehicle condition acknowledgement, describe your reason for access, and add any additional notes before submitting.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Your legal first name.
* **Last Name** (`last_name`, text, required): Your legal last name.
* **Email Address** (`email`, email, required): Your work email for fleet communications.
* **Phone Number** (`phone`, text, optional): Best number to reach you about this request.
* **Date of Birth** (`date_of_birth`, date, optional): Used only for identity verification where required by fleet policy; leave blank if not required.
* **Valid Driver License** (`driver_license_status`, select_one, required): Whether you hold a valid license for the requested vehicle class.
* **Requested Vehicle Type** (`requested_vehicle_type`, select_one, required): Sedan, SUV, Van, Truck, Electric Vehicle, or Other.
* **Vehicle Make and Model** (`vehicle_details`, text, optional): Specific vehicle requested, if any.
* **Access Start Date** (`access_start_date`, date, required): First day you need vehicle access.
* **Access End Date** (`access_end_date`, date, required): Last day of requested access.
* **Requested Access Level** (`access_level`, select_one, required): View Only, Standard Driver, or Fleet Manager.
* **Vehicle Condition Acknowledgement** (`vehicle_status_ack`, select_one, required): Confirm you will report damage or maintenance needs promptly.
* **Reason for Access** (`reason_for_access`, text, required): Business purpose for the request.
* **Additional Notes** (`additional_notes`, text, optional): Anything else the fleet manager should know.

## Tips
* Double-check your email and phone number — incorrect contact details delay approval.
* Request dates should align with your assignment or travel period; open-ended access should have a documented review date.
* Keep vehicle details short and specific (e.g., "2022 Ford Transit" rather than a paragraph).

## Before publishing
Tailor access levels to your organization's actual roles and permissions — do not publish levels that imply system access you have not configured. Verify driver licenses through your official process; this form records the driver's attestation but does not itself verify the license. Limit access to fleet records to authorized managers and protect personal data (date of birth, contact details) under your privacy policy. Filing this request does not guarantee approval or imply compliance with DOT, insurance, or safety regulations — route approvals through your fleet and safety review before granting vehicle use.
