# Interior Detailing Assessment Form - Help Guide
## Purpose
This form is used by detailing shops to assess a customer's vehicle interior before quoting and scheduling service. It is completed by the customer or the service advisor together at check-in. The form collects the customer's contact details, vehicle identification, current interior condition, services requested, and the staff's price and time estimate.

## How To Complete This Form
1. Enter your contact information and the vehicle's make, model, year, and type.
2. Select the interior condition and all services you want assessed, then describe any specific stains, odors, or damage.
3. The assessor will complete the estimated price, duration, and internal notes before confirming the booking.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): The vehicle owner's full name.
* **Phone Number** (`customer_phone`, text, optional): A number to discuss the estimate. Provide at least a phone or email.
* **Email Address** (`customer_email`, email, optional): For the written estimate and appointment confirmation.
* **Vehicle Make and Model** (`vehicle_make_model`, text, required): The manufacturer and model line of the vehicle.
* **Vehicle Year** (`vehicle_year`, number, required): The model year, used to anticipate materials and interior layout.
* **Vehicle Type** (`vehicle_type`, select_one, optional): The body style, which can affect labor time.
* **Interior Condition** (`interior_condition`, select_one, required): The overall state of the interior before service.
* **Interior Services Requested** (`services_requested`, select_multiple, required): The specific interior treatments to be assessed and priced.
* **Known Issues or Concerns** (`known_issues`, text, optional): Details about spills, pet hair, smoke, mold, or other concerns the shop should inspect.
* **Estimated Price** (`estimated_price`, number, optional): The quoted price — completed by staff after inspection.
* **Estimated Duration** (`estimated_duration`, text, optional): The expected time to complete the work — completed by staff.
* **Assessor Notes** (`assessor_notes`, text, optional): Internal notes on products, re-clean needs, or upsell options — not shown to the customer as a commitment.

## Before publishing
Show that the estimated price and duration are non-binding assessments, not final invoices, and that the final cost may change after hands-on inspection. Keep the service list focused on interior work only — exterior services should be quoted on a separate form if offered. Limit access to customer contact data, and note any deposit or cancellation policy near the form. If you photograph interiors for before/after records, disclose that and handle images with the same privacy protections as contact details.
