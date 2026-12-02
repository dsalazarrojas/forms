# Hardware Inventory Checklist Form - Help Guide

## Purpose

This form creates a consistent record for every hardware asset your organization owns, from laptops and monitors to servers and network gear. It is used by IT staff, office managers, and department leads to track what you have, where it is, and who is responsible for it. Each submission captures one item's identity, location, condition, and assignment so inventory stays accurate between audits.

## How To Complete This Form

1. Enter the asset name and select its category, then provide the asset tag and serial number from the device label.
2. Record where the item is stored and its current condition.
3. If the item is assigned to a person, enter their name; add the purchase date and any warranty or maintenance notes before submitting.
4. Submit one form per hardware item; update the entry when the item moves, changes owner, or changes condition.

## Field-by-Field Explanation

* **Asset Name** (`asset_name`, text, required): The common name or model of the hardware (e.g., Dell Latitude 5540, HP LaserJet Pro M428).
* **Asset Category** (`asset_category`, select_one, required): Choose the hardware type — Laptop, Desktop, Monitor, Printer, Server, Network Equipment, Peripheral, or Other.
* **Asset Tag Number** (`asset_tag`, text, required): Your organization's internal tag or sticker number for tracking.
* **Serial Number** (`serial_number`, text, optional): Manufacturer serial number; helps with warranty claims and theft recovery.
* **Storage Location** (`location`, text, required): Building, floor, or room where the asset currently resides.
* **Current Condition** (`condition`, select_one, required): New, Good, Fair, Needs Repair, or Retired.
* **Assigned To** (`assigned_to`, text, optional): Person currently responsible for the device; leave blank for shared or stocked items.
* **Purchase Date** (`purchase_date`, date, optional): When the asset was bought or received.
* **Additional Notes** (`notes`, text, optional): Warranty expiry, included accessories, or maintenance history.

## Before publishing

Verify that the asset-tag scheme matches your organization's existing numbering — do not expose internal tags publicly if the form link will be shared outside IT. Review who can see assignment and location data and restrict access to authorized staff only. This checklist records what you observed; it does not certify the value, safety, or compliance of any device. Schedule periodic physical audits to confirm that form data matches what is actually on the shelves, and archive retired assets rather than deleting them so you retain a disposal history.
