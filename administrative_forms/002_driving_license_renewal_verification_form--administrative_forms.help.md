# Driving License Renewal Verification Form - Help Guide

## Purpose
This form is used by drivers to verify their identity and license details when requesting a renewal. It is completed by the license holder and collects identification, license number and dates, and contact information so the issuing authority can confirm eligibility and process the renewal.

## How To Complete This Form
Enter your legal name and license number, select your current license status and the issue and expiration dates as shown on your card, and add your date of birth if requested. Provide your current address and contact details, enter vehicle class if applicable, and confirm the accuracy declaration before submitting.

## Field-by-Field Explanation

* **Applicant Full Name** (`applicant_name`, text, required): Legal name as on your license.
* **License Number** (`license_number`, text, required): Number printed on your license.
* **Current License Status** (`license_status`, select_one, required): Active, Expired, Suspended, or Cancelled.
* **License Issue Date** (`license_issue_date`, date, optional): Date current license was issued.
* **License Expiration Date** (`license_expiration_date`, date, required): Expiration date on the card.
* **Date of Birth** (`date_of_birth`, date, optional): For identity verification.
* **Current Address** (`address`, text, required): Residential address for renewal mail.
* **Email Address** (`email`, email, optional): Email for renewal updates.
* **Phone Number** (`phone`, text, optional): Phone for follow-up.
* **Vehicle Class** (`vehicle_class`, text, optional): Class or category on your license.
* **Accuracy Declaration** (`declaration`, select_one, required): Confirm information is true and accurate.

## Before publishing
This form collects information to support a renewal request; it does not itself renew a license, extend driving privileges, or verify legal status — final eligibility is determined by the issuing motor-vehicle authority under applicable law. Customize field requirements to match your jurisdiction's actual renewal rules and do not request sensitive identifiers beyond what that authority requires (avoid collecting full SSN, photos of the license, or payment data here). Verify that license-status options reflect the statuses your office actually processes, store personal data securely, and direct applicants to the official renewal channel for submission and fees.
