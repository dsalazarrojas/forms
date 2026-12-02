# Custom Furniture Order Intake Form - Help Guide

## Purpose

This form collects custom furniture orders from individual customers and small businesses. It is used by the customer placing the order and the workshop team that quotes, builds, and delivers the piece. It gathers contact details, furniture specifications, dimensions, materials, budget, timing, and delivery preferences so the shop can provide an accurate quote and production plan.

## How To Complete This Form

1. Enter your name, email, and phone, then choose your preferred contact method.
2. Select the furniture type and enter the desired dimensions.
3. Choose a material preference and describe the finish, color, and any custom features like drawers or hardware.
4. Enter the quantity, budget range, and when you need the piece.
5. Select a delivery method and provide the delivery address or write N/A for pickup.
6. Optionally paste a link to reference images or sketches.
7. Review the order agreement, make your selection, and submit.

## Field-by-Field Explanation

* **Customer Full Name** (`customer_name`, text, required): Your full name for the order record and quote.
* **Email Address** (`customer_email`, email, required): Where we will send confirmations and follow-up questions.
* **Phone Number** (`customer_phone`, text, optional): Best phone number for clarifications or scheduling.
* **Preferred Contact Method** (`contact_preference`, select_one, required): How you would like us to reach you — phone, email, or either.
* **Furniture Type** (`furniture_type`, select_one, required): The category of piece you want built; choose Other and describe below if not listed.
* **Desired Dimensions** (`dimensions`, text, required): Approximate length, width, and height, e.g., 72L x 36W x 30H inches.
* **Material Preference** (`material_preference`, select_one, optional): Primary wood or material; select Recommend an Option if you want guidance.
* **Finish and Color Details** (`finish_details`, text, optional): Stain, paint, or finish description such as natural oil or matte white.
* **Custom Details and Features** (`custom_details`, text, optional): Drawers, storage, edge profiles, upholstery, or hardware requests.
* **Quantity** (`quantity`, number, required): Number of identical or similar pieces.
* **Budget Range** (`budget_range`, select_one, optional): Helps us propose materials and features within your budget.
* **Needed-By Date** (`needed_by_date`, date, optional): Target delivery or pickup date; leave blank if flexible.
* **Delivery Method** (`delivery_method`, select_one, required): Pickup, local delivery, white-glove installation, or freight shipping.
* **Delivery Address** (`delivery_address`, text, optional): Full address for delivery; write N/A if picking up.
* **Reference Images or Sketches Link** (`reference_images`, text, optional): Link to inspiration photos or drawings.
* **Order Agreement** (`order_agreement`, select_one, required): Confirms you understand this is an intake for a quote, not a final purchase.

## Before Publishing

Tailor the option lists to what your shop actually offers — remove furniture types, materials, and delivery methods you do not provide, and add your real lead times and service areas to the needed-by and delivery hints. This form collects an order request, not a binding purchase contract; have your quote, deposit, revision, cancellation, and warranty terms reviewed independently and link to them near the form so the acknowledgement matches your real policy. Verify freight, white-glove, and local-delivery availability and costs before promising them, and decide how long to retain customer contact and address data and who on the workshop team can access it. Do not collect payment card numbers in this form — handle deposits and payments through a dedicated payment processor.
