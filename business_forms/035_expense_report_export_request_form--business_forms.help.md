# Expense Report Export Request - Help Guide

## Purpose

This form lets employees and administrators request an export of expense reports for a chosen date range and set of categories. It is used to generate files for reconciliation, month-end close, or audit — delivered as CSV, Excel, or PDF to the requester's email. The form collects who is requesting, what period and categories to include, and how the file should be delivered.

## How To Complete This Form

1. Enter your name, email, and department so the finance team can verify and route the export.
2. Select the From and To dates that define the period you need.
3. Choose the expense categories to include and pick your preferred export format and delivery method.
4. Add a brief purpose note if the export relates to a specific close, audit, or project, then submit.

## Field-by-Field Explanation

* **Request Your Expense Export** (`export_intro`, note): Explains that the export will be sent to your email after processing.
* **Your Full Name** (`requester_name`, text, required): Person requesting the export.
* **Your Email Address** (`requester_email`, email, required): Where the export file will be sent.
* **Department or Cost Center** (`department`, text, optional): For example Sales or Cost Center 4100.
* **From Date** (`from_date`, date, required) and **To Date** (`to_date`, date, required): Period to include.
* **Expense Categories to Include** (`expense_categories`, select_multiple, required): Travel and Lodging, Meals and Entertainment, Office Supplies, Professional Services, Marketing and Events, or Other.
* **Export Format** (`export_format`, select_one, required): CSV, Excel (XLSX), or PDF.
* **Delivery Method** (`delivery_method`, select_one, required): Email Attachment or Secure Download Link.
* **Purpose of Export** (`purpose`, text, optional): One-line reason such as "Monthly close" or "Audit request Q2".

## Tips

* Request the smallest date range and fewest categories that meet your need — smaller exports process faster and are easier to review.
* If you choose Secure Download Link, check that your email can receive external links before submitting.
* Keep the purpose note concise; detailed analysis belongs in the exported file, not this request.

## Before publishing

Connect this form to your actual expense system and confirm that the categories and formats listed match what the system can produce — do not list export options you cannot fulfill. Ensure finance verifies the requester's access rights before sending data, since expense reports contain sensitive financial information. Set an expiry on download links and inform users how long exports are retained so they can plan around data-retention policies.
