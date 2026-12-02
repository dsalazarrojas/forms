# Recipe Ingredient Cost Report - Help Guide

## Purpose
This report lets a chef, kitchen manager, or caterer cost a single recipe batch from its ingredient list up. It records what the ingredients cost at current purchase prices, the batch yield, and the resulting cost per portion or unit, so menus can be priced and margins checked on real numbers. Complete one report per recipe and update it whenever supplier prices move.

## How To Complete This Form
1. Name the recipe exactly as it appears on your menu or production sheet.
2. List every ingredient with quantities and units.
3. Enter the total cost of that ingredient list at your latest purchase prices.
4. State the batch yield with its unit (portions, loaves, liters).
5. Divide batch cost by yield to get the cost per yield unit.
6. Add any labor or packaging costs if your kitchen includes them, then enter the total recipe cost.
7. Note anything affecting the numbers and sign the report with your name.

## Field-by-Field Explanation

* **Recipe Name** (`recipe_title`, text, required) - The dish this report covers.
* **Ingredient List** (`ingredients`, text, required) - Every ingredient with quantity and unit, written out in full.
* **Total Ingredient Cost for the Batch** (`ingredient_cost`, number, required) - What the listed ingredients cost at current prices.
* **Recipe Yield** (`recipe_yield`, text, required) - The batch output with units, such as "24 portions".
* **Cost per Yield Unit** (`ingredient_cost_per_unit`, number, required) - Batch cost divided by yield; this is the number to compare against menu pricing.
* **Additional Costs (Labor, Packaging)** (`cost`, number, optional) - Non-ingredient costs included in this batch's economics, if your kitchen tracks them.
* **Finished Batch Weight or Volume** (`ingredient_weight`, number, optional) - Total finished output by weight or volume, where tracked.
* **Total Recipe Cost** (`recipe_cost`, number, required) - Ingredient cost plus any additional costs above.
* **Notes** (`ingredient_notes`, text, optional) - Price volatility, supplier changes, substitutions, or waste observed while costing.
* **Prepared By** (`prepared_by`, text, required) - Who prepared this costing, for follow-up questions.

## Tips
* Cost ingredients at what you actually paid last, not catalog prices - the report is only as good as its inputs.
* Keep yields consistent (always portions, always grams) so reports stay comparable across recipes.
* Re-cost seasonal dishes whenever a key ingredient's price changes by more than about 10%.

## Before publishing
* Decide whether this report feeds menu pricing directly or is advisory only, and say so in your internal instructions - food costs alone do not set a sustainable menu price.
* Align quantity units (metric versus imperial) across your recipe files before rollout so reports are comparable.
* If multiple cooks will submit reports, agree on who reviews them and how often costs are refreshed against supplier invoices.
