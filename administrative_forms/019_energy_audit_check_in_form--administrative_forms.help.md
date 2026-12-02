# Energy Audit Check-In Form - Help Guide
## Purpose
The Energy Audit Check-In Form collects building and contact information so an energy auditor can prepare for an on-site walkthrough. It is used by building owners, property managers, or facilities staff who are requesting an audit, and it gathers the address, building characteristics, HVAC and hot-water systems, and available utility data. Completing it accurately lets the auditor estimate scope, bring the right instruments, and compare utility history to physical findings.

## How To Complete This Form
1. Enter the building name and full street address where the audit will take place.
2. Select the building type and fill in size and age — square footage, year built, floors, and units or typical occupancy.
3. Provide the owner and manager names and a contact email and phone where you can receive scheduling updates.
4. Choose the primary heating system, heating fuel, cooling system, and domestic hot-water system from the lists.
5. Check all utility data you can provide and describe any audit goals or comfort concerns in the last two fields, then submit.

## Field-by-Field Explanation
* **Building Name** (`building_name`, text, required): Official name used on the audit report and appointment.
* **Building Address** (`building_address`, text, required): Where the auditor will arrive; include city and ZIP.
* **Building Type** (`building_type`, select_one, required): Office, Residential, Mixed-Use, Industrial, Educational, Healthcare, Retail, or Other.
* **Approximate Square Footage** (`building_square_footage`, number, optional): Total conditioned area; numbers only.
* **Year Built** (`year_built`, number, optional): Original construction year (e.g., 1987).
* **Number of Floors** (`number_of_floors`, number, optional): Count above-grade floors with HVAC.
* **Number of Units or Occupants** (`number_of_units`, number, optional): Units in a multifamily building or typical daily headcount.
* **Building Owner Name** (`owner_name`, text, optional): Legal owner or authorized representative.
* **Building Manager Name** (`manager_name`, text, optional): On-site contact for access on audit day.
* **Contact Email** (`contact_email`, email, required): Where to send confirmation and the report.
* **Contact Phone** (`contact_phone`, text, optional): Mobile or office number for day-of coordination.
* **Primary Heating System** (`heating_system`, select_one, optional): Forced Air Furnace, Boiler/Radiators, Heat Pump, Electric Baseboard, District Heating, or Other.
* **Primary Heating Fuel** (`heating_fuel`, select_one, optional): Natural Gas, Electricity, Oil, Propane, District Steam/Hot Water, or Other.
* **Primary Cooling System** (`cooling_system`, select_one, optional): Central AC, Heat Pump, Chiller, Window/PTAC, None, or Other.
* **Domestic Hot Water System** (`hot_water_system`, select_one, optional): Tank, Tankless, Boiler with Indirect Tank, Heat Pump Water Heater, District, or Other.
* **Utility Data Available** (`utility_data_available`, select_multiple, optional): Check every bill type you can share (electricity, gas, oil/propane, water, or none yet).
* **Audit Goals and Known Concerns** (`audit_goals`, text, optional): High bills, drafts, specific equipment to inspect, or comfort complaints.
* **Preferred Audit Date** (`preferred_audit_date`, date, optional): Proposed walkthrough date when the building is accessible.

## Tips
* Pull 12 months of utility bills before you start — auditors compare consumption to weather and occupancy.
* If you do not know a system type, leave it blank and note your uncertainty in Audit Goals rather than guessing.
* One submission per building; submit a separate form if you want audits at multiple addresses.

## Before publishing
Tailor the building-type and system lists to the properties you actually audit; remove options you never see and add any local common types (e.g., evaporative cooling in arid climates). This form is an intake log, not an energy model, savings guarantee, or code-compliance inspection — do not label it as a certified audit or imply regulatory approval. Store addresses and contact details as operational data with limited access and a clear retention period, and tell submitters how long you keep utility data. Require auditors to verify systems on site rather than treating self-reported answers as verified facts.
