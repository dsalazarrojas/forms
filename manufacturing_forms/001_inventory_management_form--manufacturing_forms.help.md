# Inventory Management Form - Help Guide
## Purpose
This form records stock levels for items in a manufacturing facility. It is completed by warehouse, stores, or production staff when receiving stock, adjusting counts, or logging a new item. It collects the item identity, category, current quantity, unit of measure, reorder level, storage location, and restock date so inventory records stay current.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Item Name** and the **SKU or Part Number** shown on the stock label.
2. Select the **Item Category** and the **Unit of Measure** used to count the item.
3. Enter the **Quantity on Hand** currently in stock.
4. Optionally enter the **Reorder Level**, **Storage Location**, and **Last Restock Date**.
5. Add any **Notes** about condition or ordering, then submit the form.

## Field-by-Field Explanation
- **Item Name**: Enter the name of the inventory item being recorded.
  * Required: true
  * Type: text
  * Explanation: Identifies the item in the inventory records.
- **SKU or Part Number**: Enter the item's SKU or part number as shown on the stock label.
  * Required: true
  * Type: text
  * Explanation: Provides the unique code used to track and reorder the item.
- **Item Category**: Select the category that best describes this item.
  * Required: true
  * Type: select_one
  * Options: Raw Material, Component, Finished Good, Packaging, Supplies
  * Explanation: Groups the item for reporting and stocking decisions.
- **Quantity on Hand**: Enter the current quantity of this item in stock.
  * Required: true
  * Type: number
  * Explanation: The count used for stock levels and reorder planning.
- **Unit of Measure**: Select the unit used to count this item.
  * Required: true
  * Type: select_one
  * Options: Pieces, Boxes, Pallet, Pounds, Gallons, Other
  * Explanation: Makes the quantity meaningful and consistent with receiving records.
- **Reorder Level**: Optional. Enter the quantity at which this item should be reordered.
  * Required: false
  * Type: number
  * Explanation: Alerts the team to order before stock runs out.
- **Storage Location**: Optional. Enter the aisle, bin, or warehouse location where the item is stored.
  * Required: false
  * Type: text
  * Explanation: Helps staff find and put away the item.
- **Last Restock Date**: Optional. Select the date this item was last received or restocked.
  * Required: false
  * Type: date
  * Explanation: Tracks how recently the count was refreshed.
- **Notes**: Optional. Add any remarks about stock condition, quality issues, or ordering notes.
  * Required: false
  * Type: text
  * Explanation: Space for context that affects the item's stock status.

## Before Publishing
- Decide who is allowed to submit inventory entries; uncontrolled edits to stock counts can make production planning unreliable.
- If this form feeds a live inventory system, publish whether entries are immediate adjustments or requests reviewed before the count is changed.
- Clarify how the **Quantity on Hand** is determined (physical count, receiving quantity, or a cycle count) so records are not mixed.
- Do not present the recorded quantity as an audited or regulatory inventory figure unless the organization's stock control process actually supports that.
- Note that quantities measured in different units for the same item (for example, pieces versus boxes) must not be combined in reports.

## Tips
- Enter the SKU exactly as printed on the label to avoid duplicate items.
- Record the **Last Restock Date** so stale counts are easy to spot.
- Use **Notes** for condition issues that affect whether the quantity is usable.
