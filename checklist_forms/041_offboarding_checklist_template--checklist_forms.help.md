# Employee Offboarding Checklist - Help Guide

## Purpose

This checklist walks HR, the departing employee's manager, and IT through every step of a single employee's departure. It records why the person is leaving, their key dates (last day of work, last system login, notice period), and which company assets need to come back and in what condition. Use one copy of this form per departing employee so nothing — access revocation, asset returns, final sign-off — falls through the cracks.

## How To Complete This Form

1. Start the checklist as soon as the departure is confirmed: fill in the employee's ID, work email, reason for offboarding, and the key dates.
2. Work through the asset section with the employee and IT — list each item to return, then update the return status, condition, and method as items come back.
3. Close out the form only when the manager sign-off, team handover, and completion date are all recorded.

## Field-by-Field Explanation

### Departure Basics

* **Company Name and Department** (`company_info`, text, optional): Company or business unit the employee worked for, including their department.
* **Reason for Offboarding** (`reason_for_offboarding`, text, required): Why offboarding is happening, e.g. resignation, retirement, end of contract, or termination.
* **Employee's Stated Reason for Leaving** (`reason_for_leaving`, text, required): The employee's own explanation for leaving, recorded in their words where possible.
* **Additional Offboarding Details** (`reason_for_offboarding_details`, text, required): Anything else HR should know, such as rehire eligibility or open matters.

### Key Dates

* **Last Day of Work** (`last_day_of_work`, date, required): Final day the employee is scheduled to work.
* **Date of Last System Login** (`date_last_login`, date, required): Last day the employee signed in to company systems; helps IT set the access cutoff.
* **Notice Period (Days)** (`notice_period`, number, required): Number of days' notice given, per the employment agreement.
* **Offboarding Completion Date** (`offboarding_date`, date, required): Date HR marks the offboarding process as finished.

### Employee Information

* **Employee ID** (`employee_id`, number, required): Internal payroll or HR number for the departing employee.
* **Work Email Address** (`email_address`, email, required): Company email account that will be deactivated during offboarding.
* **Forwarding Contact Number** (`contact_number`, text, required): Phone number to reach the employee after departure, if they agreed to share it.
* **Mailing Address** (`address`, text, optional): Address for final pay documents or forwarded mail, if the employee provided one.
* **Manager Sign-Off Details** (`manager_info`, text, optional): Name of the approving manager and any remarks they added.
* **Team Handover Details** (`team_info`, text, optional): Which team the employee is leaving and who takes over their duties.

### Assets

* **Company Assets to Return** (`company_assets`, select multiple, optional): Select every item the employee still holds that must be handed back.
* **Asset Return Date** (`asset_return_date`, date, optional): Date the employee returned, or will return, the items selected above.
* **Asset Return Status** (`asset_return_status`, select one, required): Overall progress on getting all listed assets back (Not Started, In Progress, Complete).
* **All Assets Returned?** (`asset_returned`, select one, required): Confirm whether every item listed above is back in company hands.
* **Remaining Asset Location** (`asset_status`, select one, required): Where any not-yet-returned equipment currently sits (In Use, In Warehouse, Missing).
* **Asset Return Condition** (`asset_return_condition`, select multiple, optional): Condition of the returned items; describe any damage in the return notes.
* **Asset Condition on Record** (`asset_condition`, select multiple, optional): Condition of the equipment as last logged by IT before this offboarding.
* **Asset Return Method** (`asset_return_method`, select one, optional): How the items came back to the company (Mail, Courier, In Person, Other).
* **Asset Return Notes** (`asset_return_details`, text, optional): Serial numbers, accessories included, or damage observed at return.
* **Return Date Context** (`asset_return_date_details`, text, optional): Explanation if returns happened on different dates or are still pending.

### Status

* **Offboarding Form Status** (`offboarding_form_status`, select one, required): Where this checklist stands overall right now (Completed, In Progress, Incomplete).
* **Notes** (`notes`, note): Extra context about the departure that does not fit anywhere else.

## Tips

* Open the checklist on day one of the notice period and update it as steps complete, rather than filling everything in at the end.
* Share the access-cutoff date (based on the last-login field) with IT early so email and system deactivation line up with the last day of work.
* Keep the asset list specific — record serial numbers in the return notes so equipment can be traced later.

## Before publishing

Before you roll this checklist out company-wide, have HR or legal counsel confirm the notice-period handling and final-pay steps match the rules in your jurisdiction — this template supports your internal process but does not by itself satisfy local employment law. Remove any fields your organization does not use (for example, drop the mailing address if you never send physical documents), and extend the asset options to match what your IT department actually issues. If you collect forwarding contact details, check them against your data-retention policy and delete them once the exit process closes.
