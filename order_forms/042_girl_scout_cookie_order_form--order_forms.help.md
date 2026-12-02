# Girl Scout Cookie Order Form - Help Guide

## Purpose

This form collects customer orders for Girl Scout cookies. It is used by customers to specify the cookies they want, quantities, and how they will receive and pay for the order, and by the troop or seller to track orders, confirm totals, and coordinate pickup or delivery.

## How To Complete This Form

Enter your contact information and the troop or scout if you know it. Select your delivery or pickup preference, choose the cookie varieties you want, and list the quantities for each variety along with the total number of boxes. Enter the price per box if listed, add any special instructions, then select your payment method and confirm the order is correct before submitting.

## Field-by-Field Explanation

* **Customer Full Name** (`customer_name`, `text`, required): The name the order should be held under.
* **Email Address** (`customer_email`, `email`, optional): For order confirmation if the troop offers email updates.
* **Phone Number** (`customer_phone`, `text`, required): A number for pickup or delivery coordination.
* **Troop Number or Scout Name** (`troop_or_scout`, `text`, optional): Helps the troop route the order to the correct seller.
* **Delivery or Pickup Preference** (`delivery_method`, `select_one`, required): Choose pickup, delivery, or ship if offered.
* **Cookie Varieties** (`cookie_varieties`, `select_multiple`, required): Check each variety you want. Names may vary slightly by bakery.
* **Quantities by Variety** (`quantities`, `text`, required): Specify how many boxes of each variety, for example "Thin Mints x2, Samoas x1."
* **Total Number of Boxes** (`total_boxes`, `number`, required): The sum of all boxes to help the troop verify the count.
* **Price per Box** (`price_per_box`, `text`, optional): Current local price per box; leave blank if not yet confirmed by the troop.
* **Preferred Pickup or Delivery Date** (`preferred_date`, `date`, optional): Your preferred timing; actual scheduling is confirmed by the troop.
* **Special Instructions** (`special_instructions`, `text`, optional): Delivery notes, accessibility needs, or allergy information the seller should know.
* **Payment Method** (`payment_method`, `select_one`, required): How you plan to pay. Available methods depend on what the individual troop accepts.
* **Payment Status** (`payment_status`, `select_one`, optional): Whether you have paid in full, will pay on pickup or delivery, or have payment pending.
* **Order Acknowledgment** (`order_acknowledgment`, `select_one`, required): Confirm the order details are accurate and you understand availability and final totals are confirmed by the troop.

## Tips

* Double-check quantities against varieties before submitting — listing "variety x quantity" prevents packing errors.
* If you have an allergy concern, note it clearly in Special Instructions and confirm ingredients directly with the troop before pickup.

## Before Publishing

This is an order request form for a specific troop's sale, not a store checkout. Update the cookie varieties and price per box to match the current sale year and what your bakery actually offers, and clarify pickup locations, delivery area, and payment methods your troop accepts. Do not add card-number, expiry, or CVV fields; handle payment through your troop's approved in-person or digital payment options. Keep customer contact information private, set a clear order deadline and pickup window, and note that inventory may change before fulfillment.
