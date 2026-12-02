# Used Vehicle Appraisal And Purchase Evaluation Form - Help Guide

## Purpose
Dealership appraisal and sales staff use this form to document everything worth knowing about a used vehicle arriving at the yard, whether as a trade-in or a purchase for stock. It captures the vehicle's identity (make, model, year, odometer), the inspection verdict and a 1–10 rating, an asking-price band, and notable features. As a buyer emerges, the same record tracks their contact details, standing, and the agreed price, plus a sale status so staff can see at a glance where each vehicle sits. One completed form therefore follows the vehicle from first inspection to sold.

## How To Complete This Form
Fill in the vehicle identity fields (make, model, model year, and odometer are required) during intake, then complete the inspection fields after walking the checklist. Price, purchaser, and sale-status fields can start blank and be updated as the deal develops. Use half-finished records deliberately: an appraisal with no purchaser yet is normal, but update Sale Status the moment a deposit is taken.

## Field-by-Field Explanation

* **Appraisal Summary**
	+ (`vehicle_evaluation`, text, optional): Summarize overall state in two or three sentences: mechanical health, bodywork, and anything a buyer should know up front.
* **Primary Area Needing Attention**
	+ (`vehicle_condition`, select_one, optional): Select the area most needing repair or closer inspection: None - Checks Out Overall, Engine, Transmission, Interior, Body And Paint, or Tires And Brakes.
* **Model Year** *(required)*
	+ (`vehicle_year`, number, required): Enter the four-digit model year from the registration or door-jamb plate.
* **Odometer Reading (km)** *(required)*
	+ (`vehicle_mileage`, number, required): Enter the current odometer reading in kilometers, exactly as shown.
* **Asking Price Range**
	+ (`vehicle_price`, select_one, optional): Select the single band containing your asking price in local currency: Under 50k, 50k-100k, or Over 100k.
* **Exterior Color**
	+ (`vehicle_color`, select_one, optional): Select Red, Blue, Green, Black, White, Silver, or Other for wraps and custom finishes.
* **Fuel Type**
	+ (`vehicle_fuel_type`, select_one, optional): Select Petrol, Diesel, Hybrid, or Electric.
* **Current Owner Name**
	+ (`vehicle_owner`, text, optional): Enter the registered owner's full name as shown on the title or registration.
* **Purchaser Name**
	+ (`vehicle_purchaser_name`, text, optional): Enter the prospective buyer's full name once one exists.
* **Purchaser Email**
	+ (`vehicle_purchaser_email`, email, optional): Enter the buyer's email address for appraisal updates and offers.
* **Purchaser Phone**
	+ (`vehicle_purchaser_phone`, text, optional): Enter the buyer's phone number including country code if applicable.
* **Purchaser Notes**
	+ (`vehicle_purchaser_comment`, text, optional): Record financing stage, trade-in interest, or requested extras.
* **Vehicle Rating (1-10)**
	+ (`vehicle_rating`, number, optional): Score overall from 1 (poor) to 10 (excellent) based on the inspection checklist.
* **Agreed Purchase Amount**
	+ (`vehicle_purchase_amount`, number, optional): Enter the final negotiated price in local currency once agreed; leave blank while listed.
* **Purchaser Standing**
	+ (`vehicle_purchaser_reputation`, select_one, optional): Rate reliability from history and communication: Excellent, Very Good, Good, Poor, or New Customer.
* **Vehicle Type**
	+ (`vehicle_vehicle_type`, select_one, optional): Select Car, Van, Truck, SUV, or Motorcycle.
* **Make** *(required)*
	+ (`vehicle_make`, text, required): Enter the manufacturer, for example Toyota or Ford.
* **Model** *(required)*
	+ (`vehicle_model`, text, required): Enter the model name or trim, for example Corolla or F-150 XLT.
* **License Plate Number**
	+ (`vehicle_plate_number`, text, optional): Enter the plate exactly as displayed, without spaces.
* **Notable Features**
	+ (`vehicle_features`, text, optional): List selling points such as sunroof, tow package, recent tires, or remaining factory warranty.
* **Inspector Comments**
	+ (`vehicle_comments`, text, optional): Add service-history notes or minor cosmetic flaws not captured elsewhere.
* **Inspection Outcome**
	+ (`vehicle_rating_system`, select_one, optional): Select the checklist verdict: Passed, Passed With Advisories, Failed - Needs Repair, or Needs Further Inspection.
* **Vehicle Condition Class**
	+ (`vehicle_vehicle_status`, select_one, optional): Select New, Used, or Certified Pre-Owned.
* **Ownership Type**
	+ (`vehicle_ownership_status`, select_one, optional): Select Private, Company Or Fleet, or Public.
* **Sale Status**
	+ (`vehicle_purchase_status`, select_one, optional): Update as the deal progresses: Available, Reserved, Sold, or Not For Sale.

## Tips
- Complete the inspection fields before setting an asking price — the rating and outcome should justify the band you pick.
- Record the odometer exactly; misstating it creates legal exposure in many jurisdictions.
- Update Purchaser Standing only from verifiable payment history, never from impressions.

## Before Publishing
This form records an internal appraisal opinion — it is not an independent certified inspection, mechanical warranty, or guarantee of roadworthiness, so don't present completed forms to customers as such. In many jurisdictions sellers must disclose known defects and accurate odometer readings in writing; use the Inspection Outcome and Inspector Comments fields to support those disclosures rather than replacing them, and check your local consumer-protection rules before publishing results externally. Owner names, purchaser contact details, and license plates are personal data, so restrict who can view submissions and purge records per your retention policy. Keep currency consistent across Asking Price Range and Agreed Purchase Amount, since the bands are unlabeled by design.
