# Inventory Replenishment Order Form - Help Guide

## Purpose

This form lets staff request restocking for inventory items that are low, out of stock, or in seasonal demand. It collects who is ordering, which department or location needs the stock, and the details of the item being reordered - name, quantity, unit, and the reason it is needed. The purchasing or warehouse team uses the submitted form to place the order, prioritize urgent requests, and confirm delivery to the right location.

## How To Complete This Form

1. Enter your name and email, then the department, store, or warehouse that needs the stock.
2. Select the date the order is requested and, if urgent, the date the items need to arrive.
3. In the Item to Reorder field, enter the item's name or SKU, the quantity needed, and the unit that quantity refers to.
4. If you know the current stock level, enter it so the purchasing team can prioritize the request.
5. Select the reason for the reorder, add a preferred supplier if one is required, and finish with any special instructions in Order Notes.

## Field-by-Field Explanation

* **Requestor Name**: The name of the person requesting the order.
	+ Type: Text
	+ Required: True
* **Requestor Email**: The address where order confirmations and updates are sent.
	+ Type: Email
	+ Required: True
* **Department or Location**: The department, store, or warehouse the order is for.
	+ Type: Text
	+ Required: True
* **Order Date**: The date the order is being requested.
	+ Type: Date
	+ Required: True
* **Needed By Date**: The date the items should arrive, used when the order is urgent.
	+ Type: Date
	+ Required: False
* **Item to Reorder**: The name or SKU of the item being requested.
	+ Type: Text
	+ Required: True
* **Quantity Needed**: The number of units to order.
	+ Type: Number
	+ Required: True
* **Unit of Measure**: The unit the quantity refers to - each, box, case, pallet, and so on.
	+ Type: Select One
	+ Required: True
* **Current Stock Level**: The current on-hand stock for the item, if known, used to prioritize the order.
	+ Type: Number
	+ Required: False
* **Reason for Reorder**: The main reason the item needs replenishment.
	+ Type: Select One
	+ Required: True
* **Preferred Supplier**: The supplier to order from, if one is preferred.
	+ Type: Text
	+ Required: False
* **Order Notes**: Special instructions for purchasing or delivery.
	+ Type: Text
	+ Required: False

## Before Publishing

- Submitting this form is a request, not an approval. Make it clear that orders are only placed after the purchasing team (or an approver) confirms the request, so the form is not mistaken for an authorized purchase.
- Do not collect payment card details or bank information on this form - replenishment should go through the established purchasing process, not a public order form.
- If the order could exceed a spending threshold or involve a regulated item, link to the relevant procurement policy so requestors know what applies.
- Confirm who receives the submissions and how quickly they are reviewed, and state whether urgent requests should also be flagged by phone or ticket system.
