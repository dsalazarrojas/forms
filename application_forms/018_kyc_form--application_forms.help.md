# Know Your Customer Verification Form - Help Guide

## Purpose
This Know Your Customer form collects identity details needed to verify a new customer's identity before opening an account or providing a service. It is used by applicants to provide personal and contact information and by compliance staff to perform identity checks. The form supports anti-money-laundering and account-setup workflows by gathering ID, address, and customer type in one place.

## How To Complete This Form
1. Enter your full legal name, date of birth, nationality, and residential address.
2. Select your ID document type and enter its document number, then choose your customer type.
3. Provide an email and optional phone for follow-up, review the declaration, and submit for verification.

## Field-by-Field Explanation
* **Full Legal Name** (`full_name`, text, required): Your name exactly as it appears on your government-issued ID.
* **Date of Birth** (`date_of_birth`, date, required): Your date of birth.
* **Nationality** (`nationality`, text, required): Your nationality or country of citizenship.
* **ID Document Type** (`id_type`, select_one, required): The ID you will present — passport, national ID card, driver's license, or other government-issued ID.
* **ID Document Number** (`id_number`, text, required): The number from the selected ID document.
* **Residential Address** (`address`, text, required): Your current home address as shown on proof of address, if requested.
* **Customer Type** (`customer_type`, select_one, required): Whether you are applying as an individual, business entity, joint account, or other.
* **Contact Email** (`contact_email`, email, required): An email where verification follow-up can reach you.
* **Contact Phone** (`contact_phone`, text, optional): A phone number for additional contact, if needed.
* **Declaration** (`declaration`, select_one, required): Confirm that the information you provided is true and complete.

## Before Publishing
This form collects highly sensitive personal data — handle it as confidential, transmit and store it encrypted, and retain it only as long as your compliance policy and applicable law require. Completing this form does not by itself verify identity or guarantee account approval; verification must be performed by your compliance team against official documents. Tailor the ID types and customer categories to the products and jurisdictions you actually serve, and do not add fields requesting passwords, full card numbers, or bank credentials. Where possible, collect ID numbers as masked or partial values and restrict access to the full record.

## Tips
* Enter your ID number exactly as printed on the document to avoid verification delays.
* Use an email you check regularly so you receive requests for supporting documents promptly.
