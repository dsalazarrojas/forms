# Catering Supplies Requisition Form - Help Guide
## Purpose
Kitchen, front-of-house, bar, and events staff use this form to request catering supplies and equipment for an upcoming event or for day-to-day operations. It collects who is requesting the items, when they are needed and where to deliver them, and up to five line items with quantity and unit, along with an estimated cost and budget code. Once submitted, the request is reviewed for approval and passed to the purchasing team to fulfill.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your details in the required fields, including your name, department, email address, phone number, request date, and the date you need the supplies.
2. Select the department and location where the supplies will be delivered.
3. If applicable, provide the event name, date, and priority level of the request.
4. Select the type of supply category you need.
5. For each item you are requesting, enter the item name, description, quantity, and unit of measure.
6. If you know the estimated cost, enter it in the estimated cost field.
7. Add any special instructions for the delivery or handling of the supplies.
8. If required, select the approval status of the manager for the request.
9. Enter the name of the manager who approved or will approve the request.
10. Add any additional comments or information related to the request.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Enter your full name.
* **Department** (`department`, select_one, required): Select your department, such as Kitchen, Front of House, etc.
* **Email Address** (`email`, email, required): Enter your email address.
* **Phone Number** (`phone`, text, required): Enter your phone number.
* **Request Date** (`request_date`, date, required): Enter the date you are submitting this form.
* **Needed By Date** (`needed_by_date`, date, required): Enter the date you need the supplies.
* **Event Name** (`event_name`, text, optional): Enter the name of the event if applicable.
* **Event Date** (`event_date`, date, optional): Enter the date of the event if applicable.
* **Priority** (`priority`, select_one, required): Select the priority level of the request, such as Low, Medium, High, or Critical.
* **Supply Category** (`supply_category`, select_one, required): Select the type of supply category, such as Food Items, Beverages, etc.
* **Item 1 Name** (`item_1_name`, text, optional): Enter the name of the first item you are requesting.
* **Item 1 Description** (`item_1_description`, text, optional): Enter the description of the first item you are requesting.
* **Item 1 Quantity** (`item_1_quantity`, number, optional): Enter the quantity of the first item you are requesting.
* **Item 1 Unit** (`item_1_unit`, text, optional): Enter the unit of measure for the first item you are requesting.
* **Item 2 Name** (`item_2_name`, text, optional): Enter the name of the second item you are requesting.
* **Item 2 Description** (`item_2_description`, text, optional): Enter the description of the second item you are requesting.
* **Item 2 Quantity** (`item_2_quantity`, number, optional): Enter the quantity of the second item you are requesting.
* **Item 2 Unit** (`item_2_unit`, text, optional): Enter the unit of measure for the second item you are requesting.
* **Item 3 Name** (`item_3_name`, text, optional): Enter the name of the third item you are requesting.
* **Item 3 Description** (`item_3_description`, text, optional): Enter the description of the third item you are requesting.
* **Item 3 Quantity** (`item_3_quantity`, number, optional): Enter the quantity of the third item you are requesting.
* **Item 3 Unit** (`item_3_unit`, text, optional): Enter the unit of measure for the third item you are requesting.
* **Item 4 Name** (`item_4_name`, text, optional): Enter the name of the fourth item you are requesting.
* **Item 4 Description** (`item_4_description`, text, optional): Enter the description of the fourth item you are requesting.
* **Item 4 Quantity** (`item_4_quantity`, number, optional): Enter the quantity of the fourth item you are requesting.
* **Item 4 Unit** (`item_4_unit`, text, optional): Enter the unit of measure for the fourth item you are requesting.
* **Item 5 Name** (`item_5_name`, text, optional): Enter the name of the fifth item you are requesting.
* **Item 5 Description** (`item_5_description`, text, optional): Enter the description of the fifth item you are requesting.
* **Item 5 Quantity** (`item_5_quantity`, number, optional): Enter the quantity of the fifth item you are requesting.
* **Item 5 Unit** (`item_5_unit`, text, optional): Enter the unit of measure for the fifth item you are requesting.
* **Estimated Cost** (`estimated_cost`, number, optional): Enter the estimated cost of the request, if known.
* **Budget Code** (`budget_code`, text, optional): Enter the cost center for the request.
* **Delivery Location** (`delivery_location`, text, required): Enter where the supplies will be delivered.
* **Special Instructions** (`special_instructions`, text, optional): Enter any special instructions or requirements for the delivery or handling of the supplies.
* **Manager Approval** (`manager_approval`, select_one, optional): Select the approval status of the manager for the request.
* **Manager Name** (`manager_name`, text, optional): Enter the name of the manager who approved or will approve the request.
* **Additional Comments** (`additional_comments`, text, optional): Enter any additional comments or information related to the request.

## Before publishing
- The Manager Approval field should be set by the approving manager, not by the person requesting supplies. Decide whether that field stays visible to requesters or is filled at a later stage of your workflow, so staff cannot mark their own requests as approved.
- Set and communicate a lead-time rule between Request Date and Needed By Date (for example, orders need a minimum number of business days). This form does not enforce that, so the purchasing team should check the two dates before committing to an event.
- Make sure Budget Code and Estimated Cost map to real cost centers, and that the purchasing team verifies budget availability before ordering. If your organization does not use budget codes, remove or relabel those fields.
- Food-related requests: remind staff to put allergen, dietary, and food-safety handling requirements in Special Instructions, since the form has no dedicated allergen field.
- Item name and description fields are free text. If you carry a fixed product catalog, consider standardizing item names so purchasing does not have to interpret free-text entries.
