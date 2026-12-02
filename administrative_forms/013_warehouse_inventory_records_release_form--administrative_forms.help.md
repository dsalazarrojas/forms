# Warehouse Inventory Release Form - Help Guide

## Purpose

This form documents the authorized release of stock from the warehouse. It is used by warehouse staff and supervisors when items are shipped, transferred, returned, or disposed of. The form creates a traceable record of what left the warehouse, why, and who approved and executed the release.

## How To Complete This Form

Enter the item identifier and description, select the reason for release, and record the quantity, date, and destination. Add the authorizing manager and the person who handled the release, then include contact and remarks before submitting. Confirm that authorization is in place before moving any stock.

## Field-by-Field Explanation

- **Item Name or SKU** (`inventory_item`, text, required): Identifier of the item released.
- **Item Description** (`item_description`, text, optional): Details to distinguish the exact stock.
- **Reason for Release** (`reason_for_release`, select_one, required): Business reason for the movement.
- **Quantity Released** (`quantity`, number, required): Units moved out of inventory.
- **Release Date** (`release_date`, date, required): Date of the physical movement.
- **Release Time** (`release_time`, time, optional): Time the release was processed.
- **Destination or Recipient** (`destination`, text, required): Where the items went.
- **Authorized By** (`authorized_by`, text, required): Approving supervisor or manager.
- **Released By** (`released_by`, text, required): Staff member who executed the release.
- **Contact Email** (`contact_email`, email, optional): Contact for follow-up.
- **Remarks** (`remarks`, text, optional): Reference numbers or special instructions.

## Tips

- Verify the quantity against the pick or transfer order before confirming the release.
- Keep the authorizing signature or approval reference with this record for audit purposes.

## Before publishing

This form is an internal inventory control record — it does not replace sales, shipping, or financial documentation. Configure the reason-for-release options to match your warehouse procedures and require that the Authorized By field reflects a real approval step in your system, not just a typed name. Limit who can authorize releases, reconcile completed forms against inventory and shipping records, and retain them per your audit and inventory retention policy.
