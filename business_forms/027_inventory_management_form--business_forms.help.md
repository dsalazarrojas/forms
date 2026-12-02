# Inventory Management Form - Help Guide

## Purpose

This form records a single inventory item or a single stock update for day-to-day inventory control. It is used by store managers, warehouse staff, or inventory clerks to log product details, quantity on hand, storage location, pricing, and reorder thresholds. Each submission updates the record for one product or SKU and helps keep counts, reorder decisions, and supplier information current.

## How To Complete This Form

1. Enter the product name and SKU, and select its category.
2. Enter the quantity on hand, unit of measure, and storage location.
3. Add the unit price, reorder point, reorder quantity, supplier name, and the name of the person making the update.
4. Include any handling or expiration notes before submitting.

## Field-by-Field Explanation

- **Product Name** (`Product Name`, text, required): Enter the product name exactly as it appears in your inventory system.
- **Product SKU** (`Product SKU`, text, optional): Enter the stock keeping unit code for precise matching.
- **Product Category** (`Product Category`, select_one, optional): Select the category this product belongs to.
- **Quantity on Hand** (`Quantity on Hand`, number, required): Enter the current count from a physical check or your inventory app.
- **Unit of Measure** (`Unit of Measure`, select_one, optional): Select the counting unit for this product.
- **Storage Location** (`Storage Location`, text, optional): Enter the aisle, shelf, or warehouse bay where this item is stored.
- **Unit Price** (`Unit Price`, number, optional): Enter the unit price for valuation or ordering reference.
- **Reorder Point** (`Reorder Point`, number, optional): Enter the quantity threshold that triggers a new order.
- **Reorder Quantity** (`Reorder Quantity`, number, optional): Enter how much to order when the reorder point is reached.
- **Supplier Name** (`Supplier Name`, text, optional): Enter the primary supplier for reordering.
- **Last Updated By** (`Last Updated By`, text, optional): Enter the name of the person submitting this update for accountability.
- **Notes** (`Notes`, text, optional): Add any handling, expiration, or quality notes.

## Before Publishing

This form captures a point-in-time inventory snapshot, not a full inventory management system. Each submission covers one product or SKU — instruct users to submit once per item rather than combining many products into a single text field. Verify that quantities, prices, and reorder thresholds match your inventory system before acting on them, and restrict editing access to staff who handle stock. For regulated or perishable goods, pair this form with your lot-tracking and expiration controls rather than relying on a general notes field.
