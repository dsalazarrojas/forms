# Office Inventory Information Record Form - Help Guide

## Purpose

The Office Inventory Information Record Form is used to log individual items in an office inventory so facilities and admin teams have a consistent record of what is on hand. It is used by office managers, facilities staff, and department admins who need to track furniture, equipment, supplies, and electronics by location and condition. The form collects the office location, item details, quantity, asset tag, purchase information, and who is responsible for the item.

## How To Complete This Form

Enter the office location and select the item category, then provide the item name and any descriptive details. Record the quantity, condition, and specific room or area, and add the asset tag if one exists. Enter the purchase date and price if known, note who the item is assigned to, and add any extra notes before saving the record.

## Field-by-Field Explanation

- **Office Location** (`office_location`, text, required): Enter the office or building where the item is located.
- **Item Category** (`item_category`, select one, required): Select the category — furniture, equipment, supplies, electronics, decor, or other.
- **Item Name** (`item_name`, text, required): Enter the name or short description of the item.
- **Item Description** (`item_description`, text, optional): Add details such as brand, model, or specifications.
- **Quantity** (`quantity`, number, required): Enter the number of units being recorded.
- **Condition** (`condition`, select one, optional): Select the current condition — new, good, fair, poor, or damaged.
- **Specific Location** (`location_detail`, text, optional): Enter the room, floor, or area where the item is stored or used.
- **Asset Tag Number** (`asset_tag`, text, optional): Enter the asset tag or inventory number, if one is assigned.
- **Purchase Date** (`purchase_date`, date, optional): Select the date the item was purchased.
- **Purchase Price** (`purchase_price`, number, optional): Enter the purchase price per unit, numbers only.
- **Assigned To** (`assigned_to`, text, optional): Enter the person or department responsible for this item.
- **Notes** (`notes`, text, optional): Add any additional notes, such as warranty info or maintenance needs.

## Before Publishing

Decide whether this form is the system of record or a supplement to an existing asset-management system, and avoid duplicating fields already tracked elsewhere. Customize the item categories to match what your organization actually stocks and remove any that do not apply. If purchase prices or asset values are sensitive, limit who can view completed records and define how long inventory records are retained.
