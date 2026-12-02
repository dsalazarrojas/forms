# Warehouse Inventory Checklist - Help Guide

## Purpose

This checklist records the results of a physical inventory count in the warehouse. It is used by warehouse staff and inventory controllers during cycle counts or full stocktakes. The form captures what was counted, where it is stored, its condition, and whether replenishment is needed.

## How To Complete This Form

Complete one submission per item or location counted. Enter the inventory date, your name, and the warehouse zone first, then record the item description, quantity counted, unit, condition, storage location, and reorder assessment. Add notes about any discrepancies or damage before submitting.

## Field-by-Field Explanation

- **Inventory Date** (`inventory_date`, date, required): Date of the physical count.
- **Checked By** (`checked_by`, text, required): Name of the person who performed the count.
- **Warehouse or Zone** (`warehouse_location`, text, required): Area counted.
- **Item Description** (`item_description`, text, required): Item name or SKU.
- **Quantity Counted** (`item_quantity`, number, required): Verified on-hand quantity.
- **Unit of Measure** (`unit_of_measure`, select_one, required): How the quantity is measured.
- **Item Condition** (`item_condition`, select_one, required): Observed condition of the stock.
- **Storage Location** (`storage_location`, text, optional): Bin or rack identifier.
- **Reorder Needed** (`reorder_needed`, select_one, required): Whether replenishment is triggered.
- **Notes** (`item_notes`, text, optional): Discrepancies, damage, or follow-up actions.

## Tips

- Count blind where possible — check the shelf first, then compare to the system to reduce confirmation bias.
- Report damaged or expired stock immediately rather than leaving it in the count location.

## Before publishing

This checklist is an internal stock record — it does not on its own ensure accounting accuracy or regulatory compliance. Set your reorder points, units, and condition categories to match the inventory system you actually use, and decide whether each line item should be a separate submission or a repeating batch. Restrict who can submit counts and reconcile physical counts against system quantities before adjusting inventory.
