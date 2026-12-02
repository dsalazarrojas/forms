# Supplier Check-In Form - Help Guide

## Purpose
This form records a supplier's arrival for a delivery, pickup, or service visit. It is used by the supplier representative checking in and by front-desk or receiving staff who verify the visit and direct the supplier on site. It collects who is arriving, when, what is being delivered or serviced, and a reference number for matching to an order.

## How To Complete This Form
1. Enter the supplier or company name and the name of the person checking in.
2. Provide an email and phone number where receiving staff can reach you during the visit.
3. Select the arrival date and time and the type of visit.
4. Describe the goods or service, add a purchase order or reference number if you have one, and include any notes for receiving staff.

## Field-by-Field Explanation

* **Supplier or Company Name** (`supplier_name`, text, required): Legal or trading name of the supplier.
* **Representative Name** (`representative_name`, text, required): Person physically checking in.
* **Contact Email** (`contact_email`, email, required): Email for confirmation and follow-up.
* **Contact Phone** (`contact_phone`, text, optional): Number for day-of coordination.
* **Arrival Date** (`arrival_date`, date, required): Date of arrival or delivery.
* **Arrival Time** (`arrival_time`, time, required): Actual or expected time. Update it if you are delayed.
* **Type of Visit** (`delivery_type`, select_one, required): Scheduled delivery, ad hoc delivery/pickup, service/maintenance, meeting, or Other.
* **Goods or Service Details** (`product_details`, text, required): Short description — for example, "20 cartons office paper" or "HVAC quarterly service."
* **Purchase Order or Reference Number** (`purchase_order`, text, optional): PO or internal reference to match the visit to an order.
* **Notes for Receiving Staff** (`check_in_notes`, text, optional): Dock, gate, or handling instructions.

## Tips
* Have your PO or reference number ready before you arrive — it speeds up verification at the receiving desk.
* If you are delayed, send an updated arrival time through the phone number you provided so dock scheduling can adjust.

## Before publishing
Customize the visit types and receiving workflow to match your actual operation: where suppliers should report, who verifies deliveries, what identification is required, and how the check-in links to your purchase-order system. Do not imply that checking in guarantees immediate receiving — staffing and inspection queues apply. Keep supplier contact data limited to operational needs and with access restricted to receiving and procurement staff.
