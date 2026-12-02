# Network Device Order Form - Help Guide

## Purpose
The Network Device Order Form collects requests from staff who need new network hardware for their department or site. It is used by IT and procurement teams to review, approve, and fulfill orders for routers, switches, firewalls, and access points. The form captures requester details, device specifications, quantity, justification, delivery location, and priority so purchasing can be accurately routed and tracked.

## How To Complete This Form
1. Enter your name, email, and department so procurement can contact you about the order.
2. Select the device type and enter the model or part number if you have a specific requirement; choose Other and describe in notes if unsure.
3. Enter the quantity and explain the business justification for the request.
4. Provide the delivery or installation location and your required date.
5. Select the priority level, add budget and vendor information if needed, and submit.

## Field-by-Field Explanation
* **Requester Name** (`requester_name`, text, required): Your full name as the order requester.
* **Requester Email** (`requester_email`, email, required): Work email for confirmations and status updates.
* **Department or Team** (`department`, text, required): The team or cost center requesting the equipment.
* **Device Type** (`device_type`, select_one, required): Choose Router, Switch, Firewall, Wireless Access Point, Network Controller, or Other.
* **Device Model or Part Number** (`device_model`, text, optional): Specific model if known; leave blank if you need help selecting one.
* **Quantity** (`quantity`, number, required): Number of units requested.
* **Business Justification** (`justification`, text, required): Reason for the order, such as new site, capacity expansion, or hardware replacement.
* **Delivery or Installation Location** (`delivery_location`, text, required): Where the devices should be delivered or installed.
* **Required Delivery Date** (`required_date`, date, optional): Target date; procurement will confirm availability.
* **Priority Level** (`priority`, select_one, required): Standard, High, or Urgent — use Urgent only for service-impacting needs.
* **Budget Code or Cost Center** (`budget_code`, text, optional): Accounting code to charge, if your organization uses one.
* **Preferred Vendor** (`vendor_preference`, text, optional): Suggested supplier; procurement may substitute based on contracts.
* **Additional Notes** (`additional_notes`, text, optional): Configuration requirements, rack details, or references to attached quotes.

## Tips
* Check with your IT network team before ordering to confirm compatibility and available stock.
* Be specific about model and quantity — vague requests delay quoting.
* Use the notes field to mention power, rack space, or licensing needs.

## Before publishing
Tailor the Device Type options and vendor field to your actual catalog and contracts — remove types you don't purchase. Connect submissions to your real approval workflow and do not treat this intake form as a purchase order or budget approval on its own. Set a clear fulfillment and delivery timeline and display it near the form. Keep budget codes, emails, and location details access-controlled and retain them only as long as your purchasing policy requires.
