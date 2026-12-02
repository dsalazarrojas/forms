# Customer Complaint Report Form - Help Guide

## Purpose

This form is the internal record staff complete when a customer raises a complaint, by phone, email, in person, or chat. It captures who complained, what went wrong, which order is affected, and where the case stands from first contact through resolution. Filing every complaint the same way makes response times measurable and stops cases from stalling with one person.

## How To Complete This Form

1. Enter the order or invoice number if the customer has it.
2. Categorize the issue and record the customer's name.
3. Write what happened in the customer's own words, including dates and staff involved.
4. Record how the complaint arrived and set its current status.
5. Note any response already sent and its date.
6. List supporting documents by file name or link, then add internal notes for colleagues.
7. Sign off with your name, the report date, and the customer's preferred contact details.

## Field-by-Field Explanation

* **Order or Invoice Number** (`customer_complaint_page`, `text`, optional): Ties the complaint to a specific transaction.
* **Complaint Type** (`complaint_type`, `select_one`, required): Product quality, billing dispute, delivery problem, staff conduct, or other.
* **Customer Name** (`customer_info`, `text`, required): The person raising the complaint.
* **What Happened** (`complaint_description`, `text`, required): The customer's account plus dates and anyone involved.
* **How the Complaint Was Received** (`contact_method`, `select_one`, required): Phone, email, in person, or live chat.
* **Complaint Status** (`customer_complaint_status`, `select_one`, required): New, under investigation, awaiting customer reply, or resolved.
* **Response Status** (`response_status`, `select_one`, optional): Whether a reply has been sent, the customer is satisfied, or it was escalated.
* **Date of Latest Response** (`response_date`, `date`, optional): When our most recent reply went out.
* **Supporting Document References** (`attachment`, `text`, optional): File names or links for receipts, photos, or email threads stored elsewhere.
* **Internal Notes** (`additional_comments`, `text`, optional): Context for the next colleague; keep it professional because records can be disclosed.
* **Reported By (Staff Name)** (`signature`, `text`, required): Who completed this report.
* **Customer Acknowledgment** (`customer_signature`, `text`, optional): Typed name if the customer reviewed the record at closing.
* **Date Reported** (`date`, `date`, required): When the complaint was logged.
* **Time Reported** (`time`, `time`, optional): Approximate time of receipt.
* **Customer Email** (`email`, `email`, required): Where updates and the resolution are sent.
* **Customer Phone** (`phone_number`, `text`, optional): Daytime number for follow-up questions.

## Tips

* Log the complaint the same day it arrives; backdated reports lose details that matter in refund disputes.
* Quote prices, dates, and order numbers exactly as the customer gave them before verifying against your system.
* If the customer is angry, record facts rather than characterizations; this file may be read aloud later.

## Before Publishing

* Restrict this form to staff use; customers should have a separate intake form, since these fields include internal status tracking.
* State your record-retention period for complaint files and follow your local data-protection rules when storing customer contact details.
* Written responses should acknowledge the issue without admitting liability; have managers review responses to billing disputes and staff-conduct complaints before they are sent.
* Make sure the escalation option in Response Status matches your real escalation path, including who gets notified.
