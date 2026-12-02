# Monthly Retail Store Inspection - Help Guide

## Purpose

Area managers and regional auditors use this form for the scheduled monthly walk-through of a retail location. It captures who was on duty, which areas were inspected, and a 1–5 rating for each part of the operation — cleanliness, stock organization, staff presentation, equipment, parking, and more — ending in one final monthly score per store. Over successive months the scores show whether a location is improving, holding steady, or slipping.

## How To Complete This Form

1. Walk the store first, then fill in the identification details: inspection date, address, manager on duty, opening time, and contact details.
2. Rate every area you actually saw using the 1–5 scale (1 = Poor, 5 = Excellent); leave blank anything you did not inspect rather than guessing.
3. Name the single area that most needs attention, write concrete observations in Inspector Comments, and finish with your sign-off and the Final Monthly Score.

## Field-by-Field Explanation

* **Inspection Date** (`inspection_dates`, date, required): Date you carried out this month's walk-through.
* **Store Address** (`store_address`, text, optional): Street address of the location being inspected.
* **Store Manager on Duty** (`store_manager`, text, required): Name of the manager who accompanied you or is responsible for the store.
* **Store Opening Time** (`store_hours`, time, required): Time the store opens to customers; note any special hours in the comments.
* **Manager Phone Number** (`store_manager_phone`, text, required): Phone number for the store manager in case follow-up is needed.
* **Store Email Address** (`store_email`, email, required): Shared inbox the store uses for official communication.
* **Areas Inspected** (`inspection_areas`, select multiple, optional): Tick every area you actually walked during this inspection.
* **Area Needing Most Attention** (`areas_in_need_of_attention`, select one, optional): The single area with the most urgent problems this month; choose None if all looked fine.
* **Overall Store Impression** (`overall_satisfaction`, select one, required): Your gut rating of the store as a whole this month.
* **Cleanliness** (`cleanliness`, select one, optional): Floors, surfaces, windows, and restrooms free of dirt and clutter.
* **Stock Organization** (`organization`, select one, optional): Shelves neatly faced, stockroom orderly, backstock easy to find.
* **Storefront Appearance** (`appearance`, select one, optional): Window displays, signage, and entrance presentation from the street.
* **Staff Presentation** (`staff`, select one, optional): Uniforms, name badges, and general readiness of staff on shift.
* **Product Availability** (`products`, select one, optional): Shelves full, sizes and key items in stock, no empty gaps.
* **Service Counter Experience** (`services`, select one, optional): Wait times and smoothness at checkout and service desks.
* **Equipment Condition** (`equipment`, select one, optional): Tills, scanners, carts, and other equipment working and maintained.
* **Customer Facilities** (`facilities`, select one, optional): Restrooms, fitting rooms, and seating areas clean and functional.
* **Parking Area Condition** (`parking`, select one, optional): Lot or garage clean, well lit, lines visible, no hazards.
* **Building Condition** (`store_facilities`, select one, optional): Structure itself — lighting, ceilings, walls, heating and cooling.
* **Checkout Operations** (`store_operations`, select one, optional): Queue length, register uptime, and opening/closing routine discipline.
* **Customer Service Quality** (`customer_service`, select one, optional): Greeting, helpfulness, and product knowledge observed during your visit.
* **Final Monthly Score** (`overall_score`, select one, required): The official score this store carries for the month after all areas are weighed.
* **Inspector Comments** (`comments`, note): Specific observations, photos taken, or commitments the manager made on site.
* **Inspector Sign-Off** (`signature`, note): Type your full name and today's date to confirm you completed this inspection.
* **Checklist Version Used** (`assigned_tool`, text, optional): Which version of the inspection checklist or app you used, e.g. v2.1 mobile.

## Tips

* Inspect before you score — walk every area first so ratings reflect the whole visit, not just the first five minutes.
* Keep the Final Monthly Score consistent with the individual ratings; if they disagree, explain why in Inspector Comments.
* Record specific facts in comments ("three empty endcaps in aisle 4") instead of vague notes ("shelves need work") so the manager can act on them.

## Before publishing

Align the rating scale wording with your company's own audit standard before rolling this out — if head office scores stores on a different scale or weights areas differently, adjust the options here so monthly numbers stay comparable across locations. This form documents observations from one walk-through; it is not an official safety, fire-code, or health inspection, and it does not replace any inspection your local regulator requires. If inspectors record staff names or photos, make sure the results are stored and shared according to your employee-privacy policy.
