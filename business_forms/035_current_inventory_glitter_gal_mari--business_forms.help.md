# Current Inventory Sheet - Help Guide

## Purpose
This sheet tracks the products and supplies currently in stock, one item per entry. The owner or manager fills it out during a stock check to see what is on hand, what is running low, and what needs reordering. It collects the item name, SKU, quantity on hand, reorder level, cost per unit, supplier, and storage location so the shelves and the records stay in sync.

## How To Complete This Form
1. Count the physical stock before entering numbers so the sheet reflects reality.
2. Fill in one entry per product or SKU.
3. Use the same unit of measure every time you count an item so reorder levels stay meaningful.
4. Review the reorder level and storage location so the next stock check goes faster.

## Field-by-Field Explanation

* **Inventory Record** (`1`, `note`): Fill in one entry per product or SKU.
* **Item Name** (`2`, `text`, required): The name of the product as it appears on the shelf and in your sales listings.
* **SKU or Product Code** (`3`, `text`): The stock keeping unit or product code used to match the item to orders and listings.
* **Category** (`4`, `select_one`): Glitter and embellishments, Craft paper and cardstock, Adhesives, Tools and supplies, Packaging, or Other.
* **Supplier or Vendor** (`5`, `text`): Who you buy the item from, useful when reordering.
* **Quantity on Hand** (`6`, `number`, required): The number of units currently in stock.
* **Unit of Measure** (`7`, `select_one`): The unit you counted in: Pieces, Packs, Jars, Rolls, Grams, or Other.
* **Reorder Level** (`8`, `number`): The minimum quantity at which you want to reorder this item.
* **Cost per Unit** (`9`, `number`): What you pay for one unit, in your local currency.
* **Storage Location** (`10`, `text`): Where the item is stored, such as a shelf, bin, or drawer.
* **Last Restocked** (`11`, `date`): The date this item was last restocked.
* **Notes** (`12`, `text`): Reorder timing, seasonal demand, or stock issues.

## Before Publishing
- **Agree on a counting unit first**: Decide once how you count each item (pieces, packs, grams, and so on) and keep it consistent. Reorder levels are only useful if every entry is counted the same way.
- **Set reorder levels from real sales**: Base each reorder level on how fast the item actually sells, not a guess, or you will over-order slow movers and run out of fast ones.
- **This sheet contains internal business data**: Unit costs and supplier names are not customer-facing information. If the sheet is published or shared, restrict access so pricing and vendor details stay internal.
- **Keep cost and supplier fields current**: Prices and suppliers change; update them whenever you place an order so your records stay accurate.
