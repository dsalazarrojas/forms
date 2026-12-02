# Borrowed Items Tracking Form - Help Guide

## Purpose
This form creates a check-out record for items borrowed from a classroom, office, or library inventory. It is completed by staff when handing an item to a student or colleague and captures who borrowed what, when it is due, and its condition. The log supports reminders and a clear return trail.

## How to Complete This Form
1. Enter the borrower's name, email, and class or department.
2. Describe the item, add its ID or barcode if it has one, and enter the quantity.
3. Set the date borrowed and the due date, note the condition at checkout, and record who issued the item.
4. Add any purpose or handling notes and set the initial return status before saving.

## Field-by-Field Explanation
* **Borrower Name** (`borrower_name`, required): Person responsible for the item.
* **Borrower Email** (`borrower_email`, required): For due-date reminders.
* **Class or Department** (`borrower_group`, optional): Affiliation for sorting.
* **Item Description** (`item_description`, required): What was borrowed.
* **Item ID or Barcode** (`item_id`, optional): Inventory identifier.
* **Quantity Borrowed** (`quantity`, required): Number of units.
* **Date Borrowed** (`date_borrowed`, required): Checkout date.
* **Due Date** (`due_date`, required): Expected return date.
* **Condition at Checkout** (`item_condition_out`, required): State when issued.
* **Issued By** (`issued_by`, required): Staff member who checked it out.
* **Purpose or Notes** (`purpose_notes`, optional): Intended use or handling notes.
* **Return Status** (`return_status`, optional): Update on return.

## Before Publishing
This log is an administrative tracking record, not an inventory valuation or financial charge notice. Before publishing, confirm your loan period, max quantity, and overdue handling so the due-date guidance you give borrowers matches policy. Add a retention note for how long checkout records are kept and who can view borrower contact data, and ensure email reminders respect your communication consent rules. If you track high-value equipment, link this form to your asset system rather than using it as the system of record, and require a condition update on return in a follow-up entry.
