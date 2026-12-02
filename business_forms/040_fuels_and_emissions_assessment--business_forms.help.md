# Fuels and Emissions Assessment - Help Guide

## Purpose

This form captures a structured assessment of a single vehicle's fuel use and emissions profile for internal planning and reporting. It is used by fleet managers, operations staff, or sustainability coordinators who need consistent data about vehicle type, fuel, consumption, and emissions standard. The form produces one record per vehicle so assessments can be compared across a fleet.

## How To Complete This Form

1. Enter the company name, your name, the assessment date, and a unique vehicle identifier.
2. Select the vehicle type and primary fuel type from the lists.
3. Add the model year, fuel consumption figure with units, emissions standard, and current mileage if known.
4. Use the notes field for condition observations or follow-up actions.
5. Submit one form per vehicle; do not combine multiple vehicles in a single submission.

## Field-by-Field Explanation

* **Company or Organization Name** (`company_name`, text, required): Owner or operator of the vehicle.
* **Assessor Name** (`assessor_name`, text, required): Person performing the assessment.
* **Assessment Date** (`assessment_date`, date, required): Date of this assessment.
* **Vehicle Identifier** (`vehicle_identifier`, text, required): Plate, VIN suffix, or internal asset code.
* **Vehicle Type** (`vehicle_type`, select_one, required): Category of vehicle.
* **Vehicle Model Year** (`vehicle_year`, number, optional): Four-digit year.
* **Primary Fuel Type** (`fuel_type`, select_one, required): Main fuel used.
* **Average Fuel Consumption** (`fuel_consumption`, text, optional): Consumption figure with units, e.g., "8.5 L/100km".
* **Emissions Rating or Standard** (`emissions_rating`, select_one, optional): Known standard, or Unknown.
* **Current Mileage or Hours** (`mileage`, text, optional): Odometer or engine-hour reading with units.
* **Assessment Notes** (`assessment_notes`, text, optional): Free-text observations or next steps.

## Tips

* Check the manufacturer's plate or registration document for year and fuel type rather than estimating.
* Always include the unit for fuel consumption and mileage so records remain comparable.
* Submit a separate assessment per vehicle to keep fleet data clean.

## Before publishing

* This is an internal data-collection tool, not a certified emissions test or regulatory filing. Do not present results as an official emissions certification or compliance declaration.
* Pair self-reported assessments with instrumented testing or official inspection where your jurisdiction requires it.
* Emissions standards vary by market; confirm the options match the standards relevant to your fleet's location.
* Limit access to completed assessments — vehicle identifiers combined with company data should be handled as business-sensitive information.
