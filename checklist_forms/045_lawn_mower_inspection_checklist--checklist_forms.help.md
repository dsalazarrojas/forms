# Lawn Mower Inspection Checklist - Help Guide
## Purpose

This form is for a service technician, landscaper, or homeowner to record the condition of a walk-behind lawn mower before use or at the start of the season. It walks through the engine oil, air filter, spark plug, blade, and tires so you can catch problems like a dull blade or low oil before they turn into a breakdown or an uneven cut. The answers become a reusable pre-use inspection record for the specific machine.

## How To Complete This Form

To complete this form, follow these steps:

* Run the inspection with the engine off and cool, and make sure the mower is parked on level ground.
* Answer each part based on what you actually find on the machine, not what you assume is okay.
* Where a question feels borderline, answer with the image of a safety margin: when in doubt, mark it No and follow up with a repair.

## Field-by-Field Explanation

* **Mower Model Number** (`model_number`, string, optional): The model number printed on the mower's build plate. It helps you look up the right manual and parts later. Leave blank only if the plate is unreadable or missing.
* **Mower Location** (`location`, text, optional): Where the mower is kept (workshop bay, a lot, a customer site) so this inspection form matches the right machine.
* **Engine Oil Level** (`oil_level`, select_one, required): Select High or Low after checking the cold dipstick. Low is a warning flag — top the oil up before the next use.
* **Air Filter Is Clean** (`air_filter_clean`, select_one, required): Yes only if the filter element is genuinely clear of heavy dust, oil, and grass buildup. A dirty filter starves the engine of air.
* **Spark Plug Is Worn** (`sparkplug_worn`, select_one, required): Mark Yes if the electrode is burned, oily, or badly corroded — this plug should be replaced, not cleaned.
* **Spark Plug Gap Is Correct** (`sparkplug_gapped`, select_one, required): Select Yes only when the measured gap matches the manual spec. Wrong gap causes starts and rough idle.
* **Cutting Edge Condition** (`cutting_edge_condition`, number, required): Enter a 1 to 5 score for the blade edge, with 1 dull and 5 freshly sharpened. Any score below 3 suggests the blade should be sharpened before heavy use.
* **Blade Is Clean** (`blade_clean`, select_one, required): Yes if there is no packed wet grass or mud under the deck. Buildup blocks airflow and reduces lift.
* **Drive System Works** (`drive_system`, select_one, required): Yes if the drive lever engages smoothly and the mower moves forward without hesitation or slipping.
* **Tires Are In Good Condition** (`tire_condition`, select_one, required): Check each tire for cracks, dry rot, or damage that stops a level, even cut.
* **Tire Tread Is Adequate** (`tire_tread`, select_one, required): Yes when the tread is still visible enough to grip. Bald, wear-bar-exposed tires should be noted for replacement.
* **Tires Are Inflated** (`tire_inflated`, select_one, required): Yes if each tire holds near its recommended pressure. A soft tire tilts the deck and makes the cut uneven.
* **Oil Changed Recently** (`oil_change`, select_one, required): Yes if the oil change is due per the manual's interval. Degraded oil leaves engine wear.
* **Blade Sharpened Recently** (`blade_sharpened`, select_one, required): Yes only if the blade has been sharpened this season and still cuts without shredding grass blades.
* **Air Filter Cleaned Recently** (`air_filter_cleaned_recently`, select_one, required): Yes if the element was cleaned or replaced this season, even if it is not due yet.
* **Spark Plug Replaced Recently** (`sparkplug_replaced`, select_one, required): Yes if a fresh plug was installed within the manual's service life.

## Before Publishing

The result of this form is a **self-reported inspection check by the person using the mower**, not a certified safety inspection or a licensed mechanic's signature. Do not claim or imply this form satisfies a warranty condition, a rental company's release condition, a local equipment-lending compliance rule, or an insurance requirement for mowers — it does not. If this checklist screens mowers you rent, sell, or use commercially, verify with your insurer or local code to see whether an independent, certified inspection is also required. The sharpness score (Cutting Edge Condition) is a subjective 1–5 rating, so treat it as a floor, not proof of blade balance. Only run and use the mower after any flagged No items have been addressed. Keep a copy of each inspection with the machine or repair file so follow-up work is traceable.