# PPE and Tools Inventory Form - Help Guide

## Purpose

This form captures point-in-time inventory counts for personal protective equipment and work tools. It is used by warehouse staff, safety officers, or crew supervisors to record what is on hand at each storage location. The form collects the count date, storage location, item category and name, quantity, condition, assignment, and any reorder or expiry notes.

## How To Complete This Form

1. Select the inventory date and storage location, then choose the item category and enter the item name.
2. Add description, serial or lot number, brand, quantity on hand, and the condition of the items.
3. Record who the items are assigned to, optionally add unit value, and note any reorder, expiry, or storage issues before submitting one entry per item type or location.

## Field-by-Field Explanation

* **PPE and Tools Inventory Record** (`intro_note`, `note`, optional): Guidance to count what is physically present and submit one entry per item type.
* **Inventory Date** (`inventory_date`, `date`, required): Date the count was performed.
* **Storage Location** (`location`, `select_one`, required): Where the items are stored. Choose Other if your location is not listed.
* **Category** (`ppe_category`, `select_one`, required): Whether the entry is PPE, a hand or power tool, measuring equipment, or a consumable.
* **Item Name** (`tool_name`, `text`, required): Common name, for example Safety Glasses or Cordless Drill.
* **Description or Model** (`description`, `text`, optional): Model, size, or details that distinguish similar items.
* **Serial or Lot Number** (`serial_number`, `text`, optional): Serial, lot, or batch number if present. Leave blank if not applicable.
* **Manufacturer or Brand** (`manufacturer`, `text`, optional): Brand as shown on the item or packaging.
* **Quantity on Hand** (`quantity`, `number`, required): Count of usable items. Exclude damaged or expired stock.
* **Condition** (`condition_status`, `select_one`, required): Serviceable, needs inspection, damaged, or expired.
* **Assigned To** (`assigned_tool`, `text`, optional): Person, crew, or department. Leave blank for shared stock.
* **Unit Value** (`asset_value`, `number`, optional): Approximate value per item for valuation. Omit if not tracked.
* **Notes** (`notes`, `text`, optional): Reorder needs, expiry dates, or storage concerns.

## Before publishing

Align the storage locations, categories, and condition values with your actual asset-management and safety-stock system, and set reorder thresholds so low counts trigger a separate purchasing workflow rather than relying on this form alone. This form is an inventory record, not a certification that PPE meets a safety standard or that tools are inspected — keep inspection, calibration, and expiry tracking in their dedicated processes. Limit value fields to approximate figures and do not collect financial account data; retain inventory records for the period your operational and audit policies require.

## Tips

* Submit one entry per item type per location rather than combining different items in a single count — it produces cleaner stock reports.
* Use the condition field to quarantine damaged or expired items and arrange separate disposal or replacement.
