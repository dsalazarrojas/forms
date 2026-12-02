# Point of Sale System Quotation Form - Help Guide

## Purpose
This form is for business owners and managers requesting a price quotation for a point-of-sale system. It captures requester contact details, installation needs, and the hardware and software components to be quoted so the sales team can prepare an accurate, itemized proposal.

## How To Complete This Form
1. Enter your contact details in **Requester Name**, **Company Name**, **Email Address**, and **Phone Number**.
2. Specify where the system will be used in **Installation Location** and how many units you need in **Number of Terminals**.
3. Select your desired configuration in **System Type Needed**, **Hardware Requirements**, and **Software Requirements**.
4. Add scope details in **Additional Requirements**, note your **Quote Deadline**, and choose a **Preferred Contact Method**.

## Field-by-Field Explanation
* **Requester Name** (`requester_name`, text, required): Person who should receive the quotation.
* **Company Name** (`company_name`, text, required): Business requesting the POS system.
* **Email Address** (`requester_email`, email, required): Address for the quotation delivery.
* **Phone Number** (`requester_phone`, text, optional): Number for clarifying installation or scope questions.
* **Installation Location** (`installation_location`, text, required): Site address for the planned installation.
* **System Type Needed** (`system_type`, select_multiple, required): Category of setup (full system, terminal only, mobile, kiosk, etc.).
* **Hardware Requirements** (`hardware_requirements`, select_multiple, optional): Components to include such as cash drawer, receipt printer, or card reader.
* **Software Requirements** (`software_requirements`, select_multiple, optional): Features such as inventory, reporting, or loyalty to be quoted.
* **Number of Terminals** (`number_of_terminals`, number, optional): Quantity of registers or terminals.
* **Additional Requirements** (`client_requirements`, text, optional): Integrations, training, support level, or other constraints.
* **Quote Deadline** (`quote_deadline`, date, optional): Latest date you need the quote by.
* **Preferred Contact Method** (`preferred_contact_method`, select_one, optional): How sales should follow up.

## Before publishing
Align hardware, software, and system-type options with your current product catalog and pricing sheet so the quote request matches what you can actually supply. Clarify that this form requests a quotation only — pricing, availability, and lead times are confirmed in the formal proposal, not on submission. Include a privacy notice for business contact data and note expected response times. Do not promise installation timelines or specific payment-processing approvals that depend on third parties.

## Tips
* List any existing integrations (accounting, e-commerce, payment processor) in Additional Requirements so the quote includes compatibility work.
* If you need staged rollout across multiple locations, note that in Additional Requirements rather than submitting separate forms per site.
