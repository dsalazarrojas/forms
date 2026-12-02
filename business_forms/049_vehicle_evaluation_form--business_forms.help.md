# Vehicle Trade-In Appraisal Form - Help Guide

## Purpose
This form is used by a dealership's appraisal desk to evaluate a vehicle a customer wants to trade in or sell. The current owner provides the vehicle's identity (make, model, year, VIN), its condition and equipment, and their contact details, so an appraiser can price it before the in-person inspection. It collects ownership and purchase history alongside the mechanical basics, which speeds up the trade-in paperwork if you proceed. Submitting the form gets you a preliminary appraisal — the final offer is confirmed after the physical inspection.

## How To Complete This Form

1. Identify the vehicle: make and model, model year, body style, VIN, and current odometer reading.
2. Describe how it is equipped: transmission, drive type, fuel type, engine size, color, features, and safety equipment.
3. Add history and condition: when and where you bought it, warranty remaining, and honest notes about dents, warning lights, or repairs.
4. Tell us who you are: name as it appears on the title, plus email (required) and phone so we can send your appraisal.

## Field-by-Field Explanation

* **Vehicle Type** (`vehicle_type`, select_one): Body style — sedan, SUV, truck, coupe, hatchback, van, or other.
* **Engine Size** (`engine_size`, number): Displacement in liters, e.g. 2.5; leave blank if unknown.
* **Transmission** (`transmission`, select_one): Manual, automatic, or CVT.
* **Drive Type** (`drive_type`, select_one): Front wheel, rear wheel, or all wheel drive.
* **Fuel Type** (`fuel_type`, select_one): Gasoline, diesel, hybrid, or electric.
* **Mileage** (`mileage`, number, required): Current odometer reading in miles.
* **Asking Price** (`price`, number, optional): Your target value in US dollars, if you have one.
* **Model Year** (`year`, number, required): The year on the registration, e.g. 2019.
* **Overall Condition** (`vehicle_condition`, select_one): New or used, per your own assessment.
* **Make and Model** (`make_model`, text, required): For example, Toyota Camry or Ford F-150.
* **Vehicle Highlights** (`description`, select_multiple): Selling points such as low mileage or low maintenance.
* **Features** (`features`, select_multiple): Comfort and technology equipment like navigation, sunroof, heated seats.
* **Exterior Color** (`color`, select_one): Main exterior color.
* **Safety Features** (`safety_features`, select_multiple): Airbags, ABS, stability control, backup camera, blind spot monitoring.
* **Warranty Coverage Remaining** (`warranty`, select_one): Time left on manufacturer or extended warranty, or None.
* **Condition Notes** (`notes`, note): Damage, warning lights, mechanical issues, recent repairs.
* **Email Address** (`email`, email, required): Where the completed appraisal is sent.
* **Phone Number** (`phone`, text): For questions while we prepare the appraisal.
* **Address** (`address`, text): Your mailing address, used for trade-in paperwork if you proceed.
* **Vehicle Photo Links** (`vehicle_image`, text): Links to photos of exterior, interior, and odometer.
* **Date Purchased** (`date_purchased`, date): Purchase date from your title or bill of sale.
* **Purchased From** (`purchased_at`, text): The dealership or person you bought it from.
* **Current Owner Name** (`owner`, text, required): The name on the vehicle title.
* **VIN** (`vehicle_number`, text): The 17-character Vehicle Identification Number.
* **Additional Comments** (`comments`, text): Anything else about the vehicle's history or your trade-in plans.

## Before publishing
- State clearly that the appraisal produced from this form is preliminary and non-binding until a physical inspection and title verification are completed; do not present submitted values as a certified valuation.
- Confirm which fields feed your pricing tool so required fields match what appraisers actually need, and remove any that do not.
- Review privacy handling for VINs, titles, and owner addresses before publishing, and say how long appraisal records are kept.

## Tips
* Pull the VIN from the driver-side door jamb or dashboard so the appraisal matches the exact vehicle.
* Be upfront about warning lights or accident history — surprises found at inspection only delay the offer.
* Photos of the odometer and both sides of the vehicle usually shorten the appraisal turnaround.
