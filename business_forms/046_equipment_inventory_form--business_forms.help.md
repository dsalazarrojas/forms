# Equipment Inventory Record Form - Help Guide

## Purpose
This form logs a single piece of equipment into an inventory register. It is used by operations staff, warehouse managers, and administrators who need a consistent way to track what is on hand, what it costs, and where it came from. Each submission becomes one row in the inventory, so the collection stays accurate for stock checks, audits, and procurement planning. This form covers one item at a time rather than a bulk import.

## How To Complete This Form
1. Review the header notes and enter the equipment name and any distinguishing description.
2. Add unit cost and the quantity currently on hand.
3. Indicate whether the item came from an approved distributor, name the distributor if known, and set the inventory status before saving.

## Field-by-Field Explanation
* **Inventory Record Information** (`form_header`, note, optional): Read-only guidance for this single-item entry.
* **Equipment Name** (`item_name`, text, required): Common name of the equipment, for example Dell Latitude 5540 or Forklift FG-12.
* **Equipment Description** (`item_description`, text, optional): Details such as model number, serial pattern, or location.
* **Unit Cost** (`item_price`, number, optional): Price per unit. Leave blank if cost is tracked elsewhere.
* **Quantity on Hand** (`item_quantity`, number, required): Count of units physically available.
* **Sourced from Approved Distributor?** (`distributor_item_list`, select_one, optional): Whether procurement used an approved vendor.
* **Distributor Name** (`distributor_name`, text, optional): Supplier name for purchasing traceability.
* **Inventory Status** (`item_status`, select_one, required): Current state such as Active, In maintenance, or Retired.

## Before Publishing
Inventory records often support purchasing and asset-management decisions, so decide who may view unit costs and distributor details and how long records are kept. Do not represent this form as a certified asset register or financial control unless it is part of a reviewed process with appropriate approvals and backups. Replace the generic distributor options with your actual approved vendor list if you maintain one, and confirm that status values match how you track equipment lifecycle.

## Tips
* Use the same naming convention each time so the same equipment does not appear twice under different names.
* Update Quantity on Hand immediately after receiving or retiring items to prevent drift.
* Use In maintenance for items temporarily out of circulation so they are not reordered unnecessarily.
