# Legal Document Delivery Form - Help Guide

## Purpose
This form is used by law firms and legal departments to log the delivery of legal documents to clients, opposing parties, or other recipients. It captures who the document is going to, how and when it will be delivered, and the current delivery status so staff can track each document from dispatch through receipt. This form is an internal delivery log only; it does not create a legally binding record of service.

## How To Complete This Form

1. Enter the name of the law firm sending the document (Law Firm Name).
2. Select the type of document being delivered (Document Type).
3. If you have one, enter the internal reference or case number (Document Reference Number).
4. Add a brief description of the document's contents (Document Description).
5. Enter the name of the recipient (Recipient Name).
6. Provide the delivery address, email, and/or phone number, depending on the delivery method.
7. Select how the document will be delivered (Delivery Method).
8. Enter the scheduled delivery date and, if known, the time (Delivery Date, Delivery Time).
9. Set the current delivery status (Delivery Status).
10. Once the document is received, enter who received it (Received By) and any relevant notes (Delivery Notes).

## Field-by-Field Explanation

* **Law Firm Name** (`law_firm_name`, text, required): The name of the firm sending the document.
* **Document Type** (`document_type`, select_one, required): The category of document being delivered — Contract, Court Order, Demand Letter, Notice, Summons, or Other.
* **Document Reference Number** (`document_id`, text, optional): An internal reference or case number that identifies the document in your matter.
* **Document Description** (`document_description`, text, optional): A short description of what the document contains.
* **Recipient Name** (`client_name`, text, required): The person or party the document is being delivered to.
* **Delivery Address** (`delivery_address`, text, optional): Physical address for in-person or postal delivery. Leave blank if delivering by email.
* **Delivery Email** (`delivery_email`, email, optional): Email address to use for electronic delivery.
* **Delivery Phone** (`delivery_phone`, text, optional): A phone number where the courier or recipient can be reached during delivery.
* **Delivery Method** (`delivery_method`, select_one, required): How the document will be delivered — Certified Mail, Courier, Email, Hand Delivery, or Process Server.
* **Delivery Date** (`delivery_date`, date, required): The date the document is scheduled to be delivered.
* **Delivery Time** (`delivery_time`, time, optional): The scheduled delivery time, if it needs to be coordinated.
* **Delivery Status** (`document_status`, select_one, required): The current status — Pending, In Transit, Delivered, Returned, or Confirmed Received.
* **Received By** (`received_by`, text, optional): The name of the person who signed for or accepted the document.
* **Delivery Notes** (`delivery_notes`, text, optional): Special handling instructions, tracking numbers, or proof-of-delivery details.

## Before Publishing
This form logs deliveries for internal tracking and should not be presented as proof of service, evidence of legal delivery, or compliance with any court rule or statute. For documents that must be served in a particular jurisdiction (e.g., court filings, summonses, or notices), confirm with counsel whether formal service rules apply before relying on this log. If you store this form's data, follow your firm's policies for protecting client information — recipient names, addresses, and document descriptions are confidential legal data. Do not collect more personal data than this form already asks for, and share the delivery log only with staff who need it.
