# Tire and Loading Label Replacement Request

## Purpose
This form requests a replacement Tire and Loading Information placard for a specific vehicle when the original door-jamb label is missing or unreadable. It is used by vehicle owners or fleet managers who need the factory-specified tire size, inflation pressure, and occupant and cargo limits to remain compliant and safe. The information allows the provider to verify the correct label for that VIN and mail it to the owner.

## How To Complete This Form
Enter the year, make, model, VIN, tire size, and owner contact details exactly as they appear on your registration and door jamb. Select the reason for replacement and the original tire type if known, then provide the mailing address for the label. Double-check the VIN before submitting — the wrong VIN will generate the wrong label.

## Field-by-Field Explanation
* **Vehicle Year, Make, and Model** (`vehicle_info`, text, required): Identifies the vehicle family so the correct placard template is selected.
* **Registered Owner Full Name** (`owner_info`, text, required): Legal owner requesting the replacement.
* **Contact Email and Phone** (`contact_info`, text, required): For sending a proof or tracking and asking about illegible VINs.
* **Original Tire Type** (`tire_type`, select_one, optional): Helps confirm the correct load rating when multiple fitments exist for that model year.
* **Tire Size** (`tire_size`, text, required): From the sidewall or manual — include full format such as P265/70R17.
* **Reason for Replacement** (`loading_label_info`, select_one, required): Missing, faded, damaged, or other — this documents why a duplicate is being issued.
* **Vehicle Identification Number** (`submit`, text, required): 17-character VIN that ties the label to the exact build; the most important identifier on this form.
* **Preferred Shipping Address** (`tracking_number`, text, required): Full mailing address for the physical label. Provide street, city, state, and ZIP.

## Before Publishing
This form requests an informational replacement label, not a modification of the vehicle's certified ratings — ensure your fulfillment uses the VIN-specific factory specifications and does not alter load limits or tire pressures. Require the requester to confirm vehicle ownership and verify VIN formatting before processing, and note your processing time and whether you charge a fee. Remind installers to place the new label exactly where the original was affixed and not to cover any other safety placards. Do not imply FMVSS or NHTSA certification for third-party printed labels unless you are the authorized source.
