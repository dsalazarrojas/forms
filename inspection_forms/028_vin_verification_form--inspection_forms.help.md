# Vehicle VIN Verification Form - Help Guide

## Purpose
This form records and verifies the Vehicle Identification Number (VIN) of a vehicle brought in for inspection. It is used by inspectors and inspection staff to capture the VIN, its source, the vehicle's type and year, and the outcome of the verification check. The information collected keeps vehicle identification accurate and consistent across inspections.

## How To Complete This Form
1. Fill out the Vehicle Information field with any identifying details about the vehicle being inspected.
2. Enter the VIN number in the VIN Number field.
3. Select the VIN Source, Vehicle Type, and VIN Type from the corresponding drop-down menus.
4. Confirm the VIN Length and enter the Vehicle Year and Make if applicable.
5. Record the VIN Check Result and any inspector notes, then submit.

## Field-by-Field Explanation
* **Vehicle Information** (`vehicle_information`, `text`, required: false): Optional. Add any identifying details about the vehicle (e.g., model, color, plate number).
* **VIN Number** (`vin_entry`, `text`, required: true): Enter the 17-digit (or 12-digit) Vehicle Identification Number exactly as it appears on the vehicle or its registration.
* **VIN Source** (`vin_check`, `select_one`, required: true): Select where the VIN was read from:
	+ Registration document
	+ Vehicle placard
	+ Previous inspection record
* **Verification Result Notes** (`results`, `note`, required: false): Optional. Record the outcome of the VIN verification for this vehicle.
* **Inspector Notes** (`notes`, `text`, required: false): Optional. Add any notes about the vehicle or the inspection.
* **Vehicle Type** (`vehicle_type`, `select_one`, required: true): Select the type of vehicle being inspected:
	+ Car
	+ Truck
	+ Motorcycle
* **VIN Type** (`vin_type`, `select_one`, required: true): Select the format of the VIN based on the vehicle's documentation:
	+ 17-digit VIN
	+ 17-digit VIN with Check
	+ 17-digit VIN without Check
	+ 12-digit VIN
	+ 12-digit VIN with Check
	+ 12-digit VIN without Check
* **VIN Length** (`vin_length`, `select_one`, required: true): Confirm whether the VIN is 17 or 12 characters long:
	+ 17 characters
	+ 12 characters
* **Vehicle Year** (`vehicle_year`, `number`, required: false): Optional. Enter the vehicle's model year.
* **Make** (`make`, `text`, required: false): Optional. Enter the vehicle's make (e.g., Ford, Toyota).
* **VIN Check Result** (`vin_check_result`, `select_one`, required: true): Record whether the VIN passed the verification check:
	+ Valid
	+ Invalid

## Tips
* Ensure that the VIN is copied accurately and completely — a single mistyped character can produce a false result.
* Verify the VIN type and length according to the vehicle's documentation.
* Add any additional notes about the vehicle being inspected.

## Before Publishing

Before you publish this form, review the following:

* **Official scope**: Completing this form records an internal verification and is not the same as an official state, DMV, or government VIN inspection. Do not present the Valid/Invalid result as a legal or government-approved finding unless your organization is authorized to issue one.
* **Character accuracy**: VINs exclude the letters I, O, and Q and are usually 17 characters for vehicles after 1981. Consider adding a character-length check on the **VIN Number** field to catch entry errors before submission.
* **Confidentiality**: A VIN, together with vehicle details, can identify an owner. Keep completed inspection records in a secure location and restrict who can view the stored data.
* **Consistency**: The **VIN Type** and **VIN Length** fields must agree with the characters entered in **VIN Number**; make sure staff know to reconcile them before recording a result.
