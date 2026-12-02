# Service Order Tracker - Help Guide

## Purpose

This tracker is used by service coordinators, dispatchers, and technicians to record and follow a customer service order from request to completion. It captures who the service is for, what work is required, who is assigned, and how the order progresses through statuses such as scheduled, in progress, and completed. The completed form is the shared record of the order that keeps the team consistent and makes follow-up and invoicing straightforward.

## How To Complete This Form

1. Create one record per service order at the time the request comes in.
2. Start with the service description, service type, date, location, and tracking number; these identify the order.
3. Record customer contact details so updates reach the right person.
4. As work happens, update the status and add notes at each stage rather than rewriting the whole form.
5. Mark the order complete and note follow-up needs once the work is done.

## Field-by-Field Explanation

* **Service order description** (text, required): A brief description of the work requested, such as "install new water heater" or "repair office printer".
* **Type of service** (select_one, required): The category that best matches the service being provided.
* **Service date** (date, required): The date the service was requested or scheduled.
* **Service time** (time, optional): The scheduled or requested time for the service.
* **Service location** (text, required): Where the service is to be performed, such as an address or site name.
* **Service contact email** (email, optional): Email of the person coordinating the service on the provider's side.
* **Service contact phone** (text, optional): Phone number of the person coordinating the service.
* **Customer name** (text, required): The customer who requested the service.
* **Customer email** (email, optional): Customer's email for service updates and confirmations.
* **Customer phone** (text, optional): Customer's phone number for scheduling and updates.
* **Customer address** (text, optional): Customer's address if it differs from the service location or is needed for the order.
* **Service details** (note, optional): Full details of the work required, including specifications or requirements.
* **Tracking number** (text, required): The tracking or work-order number assigned to this service order.
* **Assigned to** (select_one, optional): The technician or team member assigned to complete this order.
* **Notes for assigned team** (note, optional): Instructions or context the assigned team needs before starting.
* **Current status** (select_multiple, required): All statuses that currently apply, such as pending, scheduled, in progress, completed, or on hold.
* **Status notes** (note, optional): Context such as delays, follow-up needed, or completion details.
* **Work completed summary** (note, optional): What was actually completed once the service is done.
* **Completion date** (date, optional): The date the service was completed, if applicable.
* **Completion time** (time, optional): The time the service was completed, if recorded.
* **Customer feedback** (note, optional): Any feedback from the customer after the service, if received.
* **Is follow-up required?** (select_one, optional): Whether a follow-up visit, call, or action is still needed.
* **Follow-up notes** (note, optional): What follow-up is needed and by when.
* **Invoice or quote reference** (text, optional): The invoice, estimate, or quote number linked to this order, if any.
* **Additional notes** (note, optional): Any other information relevant to tracking this service order.

## Before Publishing

Before sharing this tracker with your team, decide who is allowed to update the status field so the record stays reliable; a single coordinator updating status avoids conflicting entries. If service orders involve pricing or payment, keep the invoice or quote reference consistent with your billing system, since this form records the order lifecycle but is not a financial document. Treat customer contact details as private and share the form only within your team or with the customer directly.

## Tips

* Enter the tracking number as soon as the order is created so it can be searched later.
* Update the status on the same day work happens to keep the record current.
* Use the notes fields for the "why" behind a delay or a change so nothing is lost.
