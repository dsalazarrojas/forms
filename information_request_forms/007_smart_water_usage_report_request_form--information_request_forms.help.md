# Smart Water Usage Report Request Form - Help Guide

## Purpose

This form is used by property owners, tenants, or managers to request a water usage report for a specific property. It collects the requester's contact details, the property address and type, and the date range the report should cover. The utility or property management team uses it to generate the requested report and deliver it to the requester by email.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter your name and the email address where the report should be delivered.
2. Provide the property address and select whether it is residential, commercial, or industrial.
3. Choose the start and end dates for the period the report should cover.
4. If this is a recurring request, select how often the report should be generated.
5. Choose your preferred file format (PDF, Excel, or CSV).
6. Add a property manager name if the request is made on someone else's behalf, and any notes about which meter or building the report should cover.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Your full name.
* **Requester Email Address** (`requester_email`, email, required): Email address where the report should be delivered.
* **Property Address** (`property_address`, text, required): Street address of the property whose water usage should be reported.
* **Property Type** (`property_type`, select_one, required): Whether the property is residential, commercial, or industrial.
* **Report Start Date** (`report_start_date`, date, required): First day of the period the report should cover.
* **Report End Date** (`report_end_date`, date, required): Last day of the period the report should cover.
* **Report Frequency** (`report_frequency`, select_one, optional): How often this report should be generated, if it is a recurring request - One-time, Daily, Weekly, Monthly, or Quarterly.
* **Preferred Report Format** (`report_format`, select_one, optional): The file format you want for the report - PDF, Excel, or CSV.
* **Property Manager Name** (`property_manager_name`, text, optional): Name of the property manager, if different from the requester.
* **Report Notes** (`report_notes`, note, optional): Any additional details, such as which meter or building the report should cover.

## Before Publishing

Confirm that the requester has a legitimate right to request usage data for the property they specify, since this form collects property addresses and contact information. Decide how the report will be delivered securely - email is the default here, so use an approved address and avoid sending sensitive usage data to unverified recipients. If you plan to offer recurring reports, make sure your team can actually generate them at the requested frequency before publishing this form to the public.
