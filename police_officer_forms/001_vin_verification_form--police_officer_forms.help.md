# VIN Verification Form - Help Guide

## Purpose
This form lets a police officer record and verify the identifying details of a vehicle, including its VIN, make, model, year, color, and license plate. It is used during traffic stops or vehicle checks to confirm that the VIN on the vehicle matches its registration and to document the result of that verification. The form also captures the officer's identity and any notes or contact details needed to complete the record.

## How To Complete This Form
1. Enter your name and badge number as the officer performing the verification.
2. Record the vehicle's VIN, make, model, year, color, and license plate exactly as they appear on the vehicle.
3. Select "yes" if the VIN on the vehicle matches the VIN in the registration or records.
4. Describe the verification result and any discrepancies in the details field.
5. Select the vehicle's record status, add any additional notes, and provide contact details if needed.
6. Review the record for accuracy before submitting.

## Field-by-Field Explanation
* **Officer Name and Badge Number** (`officer_name`, text, required): Enter your full name and badge number, for example "Officer John Doe, Badge 123".
* **Vehicle Identification Number (VIN)** (`vin`, text, required): Enter the 17-character VIN exactly as it appears on the vehicle.
* **Vehicle Make** (`vehicle_make`, text, required): Enter the make of the vehicle, for example Toyota, Ford, or Honda.
* **Vehicle Model** (`vehicle_model`, text, required): Enter the model of the vehicle, for example Camry, F-150, or Civic.
* **Vehicle Year** (`vehicle_year`, number, required): Enter the year the vehicle was manufactured.
* **Vehicle Color** (`vehicle_color`, text, required): Enter the color of the vehicle as it appears on its registration.
* **License Plate Number** (`license_plate`, text, required): Enter the license plate number exactly as it appears on the vehicle.
* **Does the VIN Match the Vehicle?** (`vin_check`, select one, required): Select "yes" if the VIN on the vehicle matches the VIN on the registration or records.
* **Verification Result Details** (`vin_check_result`, text, optional): Enter the outcome of the VIN verification, including any discrepancies found.
* **Vehicle Record Status** (`vehicle_status`, select one, required): Select whether the vehicle's record is active or inactive.
* **Additional Notes** (`notes`, text, optional): Add any other observations or notes about the vehicle or the verification.
* **Contact Email** (`email`, email, optional): Enter an email address for the person responsible for this verification, if needed.
* **Contact Phone** (`phone`, text, optional): Enter a phone number for the person responsible for this verification, if needed.

## Before Publishing
This form documents an officer's verification for internal record-keeping. It is not an official vehicle certification and should not be presented as a legally binding document, so confirm any findings against the department's authorized registration and VIN databases before relying on them. Verify the officer's identity and authority before sharing the form, and collect only the contact details needed for the record. Be consistent with your department's retention and records-management policies when storing completed forms.
