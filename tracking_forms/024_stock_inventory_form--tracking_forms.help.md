# Stock Inventory Form - Help Guide
## Purpose
The Stock Inventory Form records the items currently held at a store and the store's own details in a single count. Retail staff and inventory managers use it to capture each item's quantity in stock, pricing, status, and purchase information, plus the store location, manager, and contact details. Completed forms give a snapshot of what is on the shelves so stock can be reordered before it runs out.

## How To Complete This Form
1. Enter the **store** details first: store name, ID, address, manager, phone, email, and status.
2. Enter the **item** details: item ID or SKU, description, quantity in stock, and status.
3. Add optional detail like price, purchase information, weight, tags, and photos only when it will be useful later.
4. Set the **Report Date** to the date the count is taken, then submit. One form captures one item per store.

## Field-by-Field Explanation

* **Store Name** (`store_name`, `text`, required): Enter the name of the store or location where the count is being done.
* **Item Description** (`item_description`, `text`, optional): Briefly describe the item, including name, brand, or model.
* **Purchase Price** (`purchase_price`, `number`, optional): The price the store paid when the item was purchased.
* **Report Date** (`report_date`, `date`, optional): The date this inventory count or update is recorded.
* **Store ID** (`store_id`, `number`, required): The internal ID or code assigned to this store.
* **Item ID** (`item_id`, `number`, required): The internal ID or SKU used to track this item.
* **Purchase Date** (`purchase_date`, `date`, optional): The date the item was purchased.
* **Quantity in Stock** (`quantity_in_stock`, `number`, required): The current number of units available in stock.
* **Purchase Location** (`purchase_location`, `text`, required): Where the item was purchased from, if tracked.
* **Item Status** (`item_status`, `select_one`, optional): Whether the item is Active or Inactive in inventory.
* **Store Status** (`store_status`, `select_one`, optional): Whether the store is Active or Inactive.
* **Store Category** (`store_category`, `select_multiple`, optional): All product categories the store carries.
* **Store Address** (`store_address`, `text`, required): Street address of the store.
* **Item Notes** (`item_notes`, `text`, optional): Additional notes about the item, such as condition or restock needs.
* **Store Phone** (`store_phone`, `text`, required): Main phone number for the store.
* **Item Tags** (`item_tags`, `select_multiple`, optional): Descriptive attributes tracked for the item, such as Brand, Color, Size, Model, or Year.
* **Item Weight** (`item_weight`, `number`, optional): Weight of the item if it matters for shipping or storage.
* **Store Email** (`store_email`, `email`, required): Main email address for the store.
* **Item Image** (`item_image`, `text`, optional): Upload or reference a photo of the item.
* **Store Manager** (`store_manager`, `text`, required): Name of the manager responsible for the store's inventory.
* **Item Image URL** (`item_image_url`, `text`, optional): Direct URL of the item's photo, if hosted online.
* **Store Notes** (`store_notes`, `text`, optional): Internal notes about the store that staff should know.
* **Item Image Alt** (`item_image_alt`, `text`, optional): Short text describing the item photo for accessibility and search.
* **Store Image** (`store_image`, `text`, optional): Upload or reference a photo of the store.
* **Store Image URL** (`store_image_url`, `text`, optional): Direct URL of the store's photo, if hosted online.
* **Item Price** (`item_price`, `number`, optional): Current selling price of the item.
* **Store Location** (`store_location`, `text`, optional): City, state, or region of the store for reporting.

## Before Publishing
- Decide who can submit: if this is internal, restrict access to store staff and inventory managers so stock levels aren't editable by the public.
- Quantity and pricing data are business records. Keep submitted forms for at least one full inventory cycle so counts can be reconciled with point-of-sale and purchase records.
- The form records store contact details (manager name, phone, email) and store addresses — if this data is ever shared, treat it as internal business information and don't expose it publicly.
- The image fields accept text references (uploads or URLs); confirm your form host actually stores uploaded files, otherwise use the URL fields so the photos resolve.
- If you publish responses, remove store addresses and contact details first — aggregated counts are the useful public output, not individual store records.

## Tips
* Fill in all required fields before submitting; a missing store or item ID makes the count hard to reconcile.
* Use optional fields consistently (always fill price, or always leave it blank) so reports stay comparable.
* Run the form per item per store so each response maps to one row in your inventory sheet.
