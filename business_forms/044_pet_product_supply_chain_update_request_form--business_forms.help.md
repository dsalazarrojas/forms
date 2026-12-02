# Pet Product Supply Chain Update Request Form - Help Guide

## Purpose
This form lets supply chain staff record an update to the status or shipment of a pet product. It captures which product changed, its availability status, shipment details, and who is responsible, so the team keeps one consistent, current record for each product. It is used when a product is restocked, runs out, is discontinued, or has a shipment that needs to be logged.

## How To Complete This Form
1. Give the update request a short title so it is easy to find later.
2. Enter the product code and, if helpful, a short product description.
3. Choose the current status of the product from the list.
4. Add shipment date, time, address, and notes if this update involves a shipment.
5. Enter the name of the contact person responsible, plus their phone or email if the team may need to reach them.

## Field-by-Field Explanation

* **Update Request Title** (`pet_product_update_request`, `text`, optional): A short, descriptive title for this update so it can be found in the record later.
* **Product Code** (`product_code`, `text`, required): The unique code or SKU of the pet product this update is about.
* **Product Description** (`product_description`, `text`, optional): A brief description that helps identify the product.
* **Product Status** (`product_status`, `select_one`, required): The current availability status — Available, Unavailable, Out of Stock, or Discontinued.
* **Shipment Date** (`shipment_date`, `date`, optional): The expected or actual date the product ships.
* **Shipment Time** (`shipment_time`, `time`, optional): The expected or actual time of shipment.
* **Shipment Address** (`shipment_address`, `text`, optional): The address the shipment goes to or comes from.
* **Shipment Notes** (`shipment_notes`, `note`, optional): A note area for carrier, tracking number, or delay details.
* **Contact Person** (`contact_person`, `text`, required): The person responsible for this product or shipment.
* **Contact Phone** (`contact_phone`, `text`, optional): A phone number for the contact person.
* **Contact Email** (`shipment_email`, `email`, optional): An email address for the contact person, used for shipment updates.

## Before Publishing
- Decide who is allowed to change a product's status to "Discontinued" and confirm that product code should no longer appear in the catalog, since this form can remove a product from sale.
- Use the Product Code, not the description, as the lookup key — codes are unique, descriptions are not, so tell staff to always fill the code.
- Keep this form internal to the supply chain team; it records stock and shipment data that should not be public.
- If this form replaces an existing spreadsheet or ticketing process, plan how to keep one record per product so multiple updates do not overwrite each other.
- Keep status change history (who changed what and when) so the team can audit unexpected changes to stock levels.
