# Dish CO2 Impact Search - Help Guide

## Purpose

This form helps kitchen managers, product teams, and sustainability staff estimate the carbon footprint of a single menu dish. It is used to compare ingredient and sourcing choices during menu planning. The form collects the dish name, cuisine type, main ingredients, serving quantity and unit, sourcing pattern, desired calculation scope, and preferred result unit.

## How To Complete This Form

1. Enter the dish name and cuisine type, then list the main ingredients and the total quantity with its unit for one serving.
2. Select the ingredient sourcing pattern, the impact scope you want estimated, and your preferred result unit.
3. Add any additional context such as certification or cooking method and submit. Use the returned estimate for internal comparison of options, not as a certified footprint.

## Field-by-Field Explanation

* **Dish CO2 Impact Search** (`intro_note`, `note`, optional): Explains that results are planning estimates dependent on assumptions.
* **Dish Name** (`dish_name`, `text`, required): Name of the dish to estimate, for example Grilled Chicken Salad.
* **Cuisine Type** (`cuisine`, `select_one`, optional): Category such as Mediterranean, Asian, or Other.
* **Main Ingredients** (`ingredient_list`, `text`, required): Main ingredients separated by commas. List high-impact items first for a clearer comparison.
* **Total Ingredient Quantity** (`ingredient_quantity`, `number`, required): Approximate total amount for one serving.
* **Quantity Unit** (`ingredient_unit`, `select_one`, required): Unit matching the quantity entered, for example grams or kilograms.
* **Ingredient Sourcing** (`ingredient_sourcing`, `select_one`, optional): Mostly local, mixed, mostly imported, or unknown.
* **Impact Scope** (`calculation_options`, `select_one`, required): Whether the estimate covers ingredients only, adds transport, or covers a full life cycle.
* **Preferred Result Unit** (`unit_of_measure`, `select_one`, optional): How the result should be displayed, for example kg CO2e per serving.
* **Additional Context** (`additional_context`, `text`, optional): Certifications, suppliers, or cooking methods that affect the estimate.

## Before publishing

Explain to users that results are modeled estimates based on ingredient and supply-chain assumptions, not measured emissions, and avoid presenting them as verified, certified, or compliant with any carbon-accounting standard. Document the emission factors, scope definitions, and data sources behind the calculator so estimates can be reviewed and updated, and add a disclaimer that recipe variations, portioning, waste, and energy use can shift the real footprint. Tailor ingredient examples and sourcing options to the products and suppliers you actually track, and do not collect supplier pricing or other sensitive commercial data through this form.

## Tips

* Encourage staff to run the form twice with different ingredient or sourcing choices to see which substitution most reduces the estimate.
* Keep the ingredient list focused on the main components; minor seasonings rarely change the planning comparison and add entry work.
