# Inventory Item Record - Help Guide

## Purpose

This form captures a single inventory item for tracking stock levels and basic item details. It is used by warehouse staff, office managers, or small-business owners who need a simple way to log what they have on hand, where it is stored, and whether it needs reordering. Each submission represents one item — submit the form again for additional items.

## How To Complete This Form

1. Enter the item name, quantity on hand, and category — these three fields identify the item and its current stock level.
2. Add the unit price and a brief description if you want cost or spec information alongside the stock count.
3. Select the current status (In Stock, Low Stock, Out of Stock, etc.) and note where the item is stored.
4. Optionally assign a responsible person and add any extra comments before submitting.

## Field-by-Field Explanation

* **Item Name** (`item_name`, text, required): Name of the item as it appears in your inventory.
* **Item Quantity** (`item_quantity`, number, required): Number of units currently on hand.
* **Unit Price** (`item_price`, number, optional): Price per unit.
* **Item Category** (`item_category`, select_one, required): High-level grouping for the item.
* **Item Status** (`item_status`, select_one, required): Current stock status.
* **Item Description** (`item_description`, text, optional): Short description or key specifications.
* **Date Added** (`date_added`, date, optional): When the item was first added to inventory.
* **Storage Location** (`storage_location`, text, optional): Warehouse, shelf, or bin location.
* **Assigned To** (`assigned_user`, text, optional): Person responsible for the item.
* **Additional Comments** (`comments`, text, optional): Any other notes.

## Before Publishing

* This is a lightweight tracking tool, not a full inventory management or accounting system. It does not enforce stock counts, valuations, or audit controls on its own — connect it to your actual inventory process if you need those guarantees.
* Customize the category and status options to match the terms your team already uses; remove any you do not need so entries stay consistent.
* Keep pricing and location data visible only to staff who need it, and avoid collecting sensitive supplier or financial account details in this form.
* Each submission records one item. If you need bulk import, set that up separately rather than asking staff to retype a long list.
