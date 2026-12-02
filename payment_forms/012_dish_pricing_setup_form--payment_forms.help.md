# Dish Pricing Setup Form - Help Guide
## Purpose
The Dish Pricing Setup Form is used by restaurant owners, kitchen managers, and front-of-house staff to record the selling price of a menu item and schedule when that price takes effect. It collects the dish name, the new price, the currency, the effective date, and any notes explaining why the price changed, so the menu stays accurate and pricing history is easy to track.

## How To Complete This Form
1. Enter the name of the dish exactly as it appears on the menu.
2. Enter the new selling price as a number (no currency symbol).
3. Choose what kind of price change this is.
4. Pick the update frequency, if the price will recur or be reviewed.
5. Set the date the new price takes effect.
6. Set a time of day, if your venue needs one.
7. Select the currency the price is quoted in.
8. Add a short reason for the change, if useful for your records.
9. Describe the dish briefly, if the menu has similar-sounding items.
10. Review and submit.

## Field-by-Field Explanation

* **Menu Item Name** (text, required): Enter the exact name of the dish as it appears on the menu. Spelling matters here because the price will be matched to this name.
* **Effective Price** (number, required): Enter the new selling price as a number, e.g. 12.50. Do not include the currency symbol — that is captured separately.
* **Price Change Type** (select_one, required): Choose the reason the price is being set: New Dish Introduction, Ingredient Cost Change, Seasonal Menu Change, Promotion or Temporary Discount, or Routine Price Adjustment.
* **Price Update Frequency** (select_one, optional): How often the price is reviewed or reapplied: Daily, Weekly, Monthly, Yearly, or One-Time. If this is a single price change, choose One-Time.
* **Price Effective Date** (date, required): The date this new price takes effect. Backdated changes will update your pricing history; make sure the date matches when the price actually applies.
* **Price Effective Time** (time, optional): The time of day the price takes effect, if your venue sells by daypart (for example, a lunch-to-dinner price switch).
* **Currency** (select_one, required): The currency the price is quoted in: USD, EUR, GBP, AUD, or JPY.
* **Price Update Reason** (text, optional): Notes explaining the change for your records, e.g. "supplier increase on seafood".
* **Menu Item Description** (text, optional): A short description of the dish, useful when the menu has similar-sounding items that must not be confused.

## Before publishing

- **Currency and pricing accuracy:** the form stores the price as a plain number plus a currency selection. Decide before launch whether one currency is enough or whether multi-currency venues need a separate currency conversion step, and confirm the price field's rounding matches your point-of-sale system so the menu doesn't display conflicting amounts.
- **Permission and workflow:** decide who is allowed to submit or change prices (owner, manager, or staff) and whether a second approval is required before a price goes live. The form does not include an approval step, so plan a review process outside the form if needed.
- **Effective-date handling:** prices set with a future effective date will not change the live menu until that date. Make sure whoever processes submissions knows to apply the effective date rather than the submission date, or customers may be quoted the wrong price.
- **Price history and promotions:** if promotional or temporary discount prices are stored here, confirm they expire correctly and do not permanently overwrite the base price in your menu records.