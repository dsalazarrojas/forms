# Customer Portal Access Request - Help Guide

## Purpose

This form collects requests from customers who need access to a self-service business portal. It is used by account and support teams to provision logins with the correct permissions. The form captures the requester's identity, desired account type, services needed, and preferred start date.

## How To Complete This Form

1. Enter your full name, company, email, and phone number so the portal team can create and verify your account.
2. Select the account type you need and check all services you expect to use inside the portal.
3. Add your preferred start date and any additional notes before submitting.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Your name as it should appear on the portal account.
* **Company Name** (`company_name`, text, optional): The organization linked to this portal account.
* **Email Address** (`email`, email, required): The email that will serve as your login and receive activation instructions.
* **Phone Number** (`phone_number`, text, optional): Contact number for verification or support follow-up.
* **Account Type** (`account_type`, select_one, required): The permission level you are requesting.
* **Services Needed** (`services_needed`, select_multiple, optional): Which portal features you need access to.
* **Preferred Start Date** (`preferred_start_date`, date, optional): When you would like access enabled.
* **Additional Notes** (`additional_notes`, note, optional): Any other details for the administrator handling your request.

## Before Publishing

Map each account type and service option to real roles in your portal — remove or rename tiers your system does not enforce, and link the confirmation page to actual activation steps and expected wait time. Do not collect passwords or payment credentials through this form; share the portal's privacy notice and access terms explicitly before publishing, and restrict who can review submitted requests to authorized staff.
