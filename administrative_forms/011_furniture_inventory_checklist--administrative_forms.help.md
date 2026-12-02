# Furniture Inventory Checklist - Help Guide

## Purpose
This checklist helps office managers, facilities teams, and auditors record each piece of furniture on hand, its condition, and its value. It is used during routine stocktakes, moves, or year-end counts to create a consistent, room-by-room inventory. Each completed entry becomes one line in the master furniture register.

## How To Complete This Form
Enter where and when you are counting and who is performing the count, then describe one furniture item per submission (submit a new entry for each different item). Choose its category and current condition, add quantity, purchase date, value, and supplier if known, and use the notes for damage or placement details.

## Field-by-Field Explanation
* **Inventory Location** (`inventory_location`, text, required): E.g., "Floor 3 — Conference Room A."
* **Inventory Date** (`inventory_date`, date, required): Day you physically verified the item.
* **Counted By** (`counted_by`, text, required): Person responsible for this count.
* **Furniture Item Name** (`item_name`, text, required): Specific name, e.g., "Ergonomic office chair — Model EO-200."
* **Item Category** (`item_category`, select_one, required): Desk/Table, Chair/Seating, Storage/Cabinet, Shelving, or Other.
* **Material and Condition** (`material_condition`, select_one, required): New through Damaged — Replace.
* **Quantity** (`quantity`, number, required): How many of this exact item are in the location.
* **Purchase Date** (`purchase_date`, date, optional): If unknown, leave blank or enter approximate year.
* **Unit Value** (`unit_value`, number, optional): Current estimated value; omit currency symbol.
* **Supplier or Vendor** (`supplier`, text, optional): Store or vendor name.
* **Contact Email for Inventory Queries** (`contact_email`, email, optional): Facilities contact for questions.
* **Notes on Condition or Location** (`notes`, text, optional): E.g., "Scratch on left side, near window wall, Tag #F-042."

## Before Publishing
This checklist tracks physical assets and does not replace a formal fixed-asset or accounting register. Decide before publishing how you want one-item-per-submission handled (repeat submissions vs. bulk upload), who may edit values, and where photos should be stored if needed. Keep supplier and valuation data in a restricted file and confirm with finance whether this inventory feeds your asset-depreciation process.
