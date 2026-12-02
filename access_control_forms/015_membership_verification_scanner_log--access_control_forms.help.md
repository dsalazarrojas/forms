# Membership Verification Scanner Log — Help Guide

## Purpose
The Membership Verification Scanner Log records each time a membership card, barcode, or app is scanned at check-in so front-desk and operations staff have a consistent audit trail. It is used by staff at gyms, clubs, pools, coworking spaces, and other membership facilities. The form captures when and where the scan happened, who was scanned, the device used, the verification result, and any follow-up action.

## How to Complete This Form
1. Enter the scan date, time, facility name, and scanner or device ID.
2. Record the member's full name and membership ID.
3. Select the verification result shown by the scanner.
4. If you took action (renewal, referral, or denial), select it and add the staff member's name and any notes.

## Field-by-Field Explanation
- **Scan Date** (`scan_date`, date, required): Calendar date of the scan.
- **Scan Time** (`scan_time`, time, required): Clock time the scan was performed.
- **Member Full Name** (`member_name`, text, required): Name as printed on the card or shown in the app.
- **Membership ID** (`member_id`, text, required): Card number, barcode, or digital ID. Use text so leading zeros and letters are preserved.
- **Scanner or Device ID** (`scanner_id`, text, optional): Which scanner, tablet, or kiosk was used — helps trace device issues.
- **Facility or Location** (`facility_name`, text, required): Location where the scan occurred (e.g., "Downtown Fitness — Front Desk").
- **Verification Result** (`scan_result`, select_one, required): Choose Verified, Expired, Not Found, or Requires Staff Review.
- **Staff Member on Duty** (`staff_name`, text, optional): Who handled the check-in.
- **Action Taken** (`action_taken`, select_one, optional): What happened next — entry allowed, renewal offered, referred to desk, or access denied.
- **Notes** (`notes`, text, optional): Scanner errors, damaged card, photo mismatch, or other observations.

## Tips
- Log every scan result, not just failures — a complete log makes audits and dispute resolution much easier.
- Keep the Membership ID as scanned; do not retype it from memory if a barcode is available.
- Use "Requires Staff Review" whenever you override the scanner — never force a "Verified" to bypass an expiration or mismatch.

## Before publishing
Set the facility names and scanner IDs to match your actual locations and devices — delete the generic examples if they do not apply. Decide who may view and export this log (front desk, managers, auditors) and restrict access accordingly; membership IDs and scan histories are personal data. Keep retention short and consistent with your privacy notice. This log is an operational record, not proof of eligibility or compliance with any membership regulation — do not use it as the sole basis for billing, bans, or legal decisions without reviewing the membership agreement and source system.
