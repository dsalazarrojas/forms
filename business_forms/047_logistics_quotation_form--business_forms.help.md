# Logistics Shipment Quotation - Help Guide

## Purpose
This form collects the details needed to produce a freight or parcel quotation for a prospective shipment. It is used by customers requesting a price estimate and by logistics coordinators who prepare the quote. The information captures route, cargo, timing, and contact details so pricing can be calculated accurately.

## How To Complete This Form
1. Enter the customer's name and email so the quotation can be delivered and questions can be followed up.
2. Describe the origin and destination and select the desired shipping method.
3. Detail the cargo — what is being shipped, approximate dimensions, and any special handling needs — and provide weight and distance if known.
4. Add the requested ship date, any handling or insurance requirements, and notes that affect cost, then submit. Operations will return a priced quotation valid until the date you set.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): Who is requesting the quote.
* **Customer Email** (`customer_email`, email, required): Delivery address for the quotation.
* **Origin and Destination** (`origin_destination`, text, required): Start and end points for the shipment.
* **Shipping Method** (`shipping_method`, select_one, required): Transport mode that matches the customer's timeline and budget.
* **Package and Cargo Details** (`package_details`, text, required): What is being shipped and any constraints (fragile, perishable, oversized).
* **Shipment Weight (kg)** (`shipment_weight`, number, optional): Total weight with packaging.
* **Estimated Distance (km)** (`shipment_distance`, number, optional): Helps estimate fuel and transit cost when available.
* **Service Charge Estimate** (`service_charge`, number, optional): Any known base fee; otherwise leave blank for operations to calculate.
* **Handling and Insurance Notes** (`handling_notes`, text, optional): Special requirements that affect price, such as refrigeration or declared value.
* **Requested Ship Date** (`requested_ship_date`, date, optional): Target movement date.
* **Quotation Valid Until** (`validity_period`, date, optional): How long the quoted price should be honored.
* **Additional Notes** (`additional_notes`, text, optional): Other context for the quoting team.

## Tips
* Include dimensions alongside weight when cargo is bulky — dimensional weight often drives parcel and air pricing.
* If the shipment is time-critical, state the required delivery date in the notes so the coordinator can confirm mode feasibility.

## Before publishing
Tailor the Shipping Method options to the modes and carriers you actually offer, and connect quoted figures to your current rate card — do not let this form imply a binding price, contract, or capacity guarantee until operations has confirmed availability. Exclude requests to collect sensitive customs or hazardous-materials declarations here unless you have a process to handle them securely; route regulated freight to your specialized workflow. Set a clear quotation validity window and clarify that final charges may vary with fuel surcharges, accessorials, and actual weight.
