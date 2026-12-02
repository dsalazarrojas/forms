# Warehouse Slot Allocation Request Form - Help Guide

## Purpose
Warehouse storekeepers and logistics staff use this form to request space in a warehouse for incoming or relocated stock. It captures who is requesting the space, which warehouse and date range it is needed for, and what items will occupy it. The information collected lets the storekeeper confirm availability and assign a specific slot before the goods arrive.

## How To Complete This Form
1. Enter your full name and the date you are making the request.
2. Select the start and end dates for when the space must be available.
3. Provide the warehouse ID, a description of the items, and the quantity to be stored.
4. Add any special handling requirements and a contact email for follow-up.
5. Review your entries for accuracy before submitting.

## Field-by-Field Explanation
* **Requester Full Name** (`requested_by`, text, required): Your name so the storekeeper knows who submitted the request.
* **Request Date** (`request_date`, date, required): The date the request is submitted.
* **Allocation Start Date** (`allocation_start_date`, date, required): The first day the allocated space is needed.
* **Allocation End Date** (`allocation_end_date`, date, required): The last day the allocated space is needed.
* **Warehouse ID** (`warehouse_id`, text, required): The ID or code of the warehouse where the space is requested.
* **Item Description** (`item_description`, text, required): What will be stored, ideally including SKU or item name.
* **Quantity Allocated** (`quantity_allocated`, number, required): How many units of the item need space.
* **Special Requirements** (`special_requirements`, text, optional): Handling, temperature, or access needs for the stored items.
* **Additional Notes** (`notes`, text, optional): Anything else that helps the warehouse team prepare the space.
* **Contact Email** (`contact_email`, email, required): Where the warehouse team can reach you about the request.

## Tips
- Confirm the warehouse ID and required dates before submitting to avoid delays.
- Provide a specific item description (SKU, brand, or batch) so the right slot size is assigned.
- List special requirements clearly so the space is prepared correctly on arrival.

## Before publishing
- Confirm which warehouse IDs requesters are expected to use, and whether a warehouse lookup list should replace free-text entry.
- Decide who owns each request and how confirmations are sent, so every submission receives a follow-up email.
- If stored items include hazardous or temperature-sensitive goods, verify that your handling process is stated in the Special Requirements guidance rather than implied.
