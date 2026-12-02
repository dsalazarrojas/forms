# Cart Booking Form - Help Guide
## Purpose
Customers and event organizers use this form to request a cart reservation from a facility such as a golf club, resort, or maintenance operation. Renters provide their contact details, the type and quantity of carts needed, pickup and return times, the usage location or delivery address, driver and insurance information, and their preferred payment method. The facility uses these details to check availability, prepare the carts, and confirm the booking. The form captures a booking request, not a confirmed reservation or a completed payment.

## How To Complete This Form
1. Review the form carefully to ensure you understand what information is required.
2. Complete each field as instructed. If you're unsure about a field, refer to the field-by-field explanation below.
3. Submit the form once you've completed all required fields.

## Field-by-Field Explanation

* **Booking Reference** (`booking_reference`, text, optional): Enter a confirmation number if you already have one. This helps us identify your booking.
* **Booking Date** (`booking_date`, date, required): Select the date you need the cart(s) for.
* **Customer Information** (`customer_info`, note, optional): Briefly describe the customer's details, such as name, contact information, and any special requirements.
* **Full Name** (`customer_name`, text, required): Enter the customer's full name.
* **Email Address** (`customer_email`, email, required): Enter the customer's email address for booking confirmation.
* **Phone Number** (`customer_phone`, text, required): Enter the customer's phone number for contact purposes.
* **Organization or Company** (`organization`, text, optional): If applicable, enter the customer's organization or company name.
* **Type of Cart Needed** (`cart_type`, select_one, required): Select the type of cart you need from the options provided (e.g., golf cart, utility cart, etc.).
* **Number of Carts Needed** (`cart_quantity`, number, required): Enter the number of carts you need.
* **Purpose of Rental** (`rental_purpose`, select_one, required): Select the purpose of the rental from the options provided (e.g., golf outing, event transportation, etc.).
* **Rental Details** (`rental_details`, note, optional): Provide any additional details about the rental, such as timing or special instructions.
* **Pickup Date** (`pickup_date`, date, required): Select the date you want to collect the cart(s).
* **Pickup Time** (`pickup_time`, time, required): Select the preferred time for pickup.
* **Return Date** (`return_date`, date, required): Select the date you plan to return the cart(s).
* **Return Time** (`return_time`, time, required): Select the preferred return time.
* **Rental Duration** (`rental_duration`, select_one, required): Select the total rental period (e.g., hourly, half-day, full day, etc.).
* **Location Information** (`location_info`, note, optional): Briefly describe the location where the cart(s) will be used.
* **Pickup Location** (`pickup_location`, select_one, required): Select the location where you'll collect the cart(s) from the options provided.
* **Primary Usage Area** (`usage_area`, text, required): Describe the primary area where the cart(s) will operate.
* **Is Delivery Required** (`delivery_needed`, select_one, required): Select whether delivery is required.
* **Delivery Address** (`delivery_address`, text, optional): Enter the address where the cart(s) should be delivered if delivery is required.
* **Required Cart Features** (`cart_features`, select_multiple, optional): Select the features that are required for the cart(s).
* **Accessories Needed** (`accessories_needed`, select_multiple, optional): Select any additional items you need for the cart(s).
* **Driver Requirements** (`driver_requirements`, note, optional): Describe any requirements or restrictions for the driver(s).
* **Number of Licensed Drivers** (`licensed_drivers`, number, required): Enter the number of licensed drivers.
* **All Drivers Meet Age Requirement** (`driver_age_minimum`, select_one, required): Select whether all drivers meet the age requirement.
* **Insurance Coverage** (`insurance_info`, select_one, required): Select the insurance coverage type.
* **Payment Information** (`payment_info`, note, optional): Review the payment information for your booking.
* **Payment Method** (`payment_method`, select_one, required): Select the payment method (e.g., credit card, debit card, cash, etc.).
* **Security Deposit** (`deposit_paid`, select_one, required): Select whether a security deposit is included, waived, or paid at pickup.
* **Special Requests or Instructions** (`special_requests`, text, optional): Provide any additional requests or instructions.
* **I Accept Terms and Conditions** (`terms_accepted`, select_one, required): Select whether you agree to the terms and conditions of the rental.

## Before publishing
- This form is a booking request, not a confirmed reservation: your workflow should still send a confirmation with availability, rates, and pickup instructions before treating the booking as confirmed.
- The driver age and insurance answers are self-attestations, not proof: confirm that staff verify driver licensing, minimum age, and insurance coverage at pickup or delivery, and follow your facility's policy if the "No - underage drivers" option is selected.
- Make sure the insurance options (facility insurance, personal, event, other) match your actual rental terms, and that a renter cannot imply coverage they do not have.
- The pickup and delivery locations and delivery options should match the locations your facility actually serves, and the rental-duration options should match your rate structure.
- Payment and deposit details are sensitive: if you accept card payment, route it through a secure processor, and confirm the Terms and Conditions acceptance links to your real rental agreement with a "No - I do not agree" path that blocks submission.

Note: If you're unsure about any field, refer to your booking confirmation email or contact our customer support for guidance.
