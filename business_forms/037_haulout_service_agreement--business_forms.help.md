# Vessel Haulout Service Agreement - Help Guide
## Purpose
This form records a customer's request to haul a vessel out of the water for cleaning, inspection, storage, or repair. It is used by the boatyard or marina and the vessel owner to document vessel details, the service requested, scheduling preferences, and an acknowledgment of the work. The form collects contact information, vessel identity, and haulout terms in one place.

## How To Complete This Form
Enter your contact details and the vessel name, type, and length. Select the service requested and your preferred haulout date and time. Add the estimated cost and currency if you have a quote, include any special instructions, and confirm the acknowledgment before submitting.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): Owner or authorized representative requesting the service.
* **Customer Email** (`customer_email`, email, required): Email for confirmations and invoices.
* **Customer Phone** (`customer_phone`, text, optional): Day-of-service contact number.
* **Vessel Name** (`vessel_name`, text, required): Registered vessel name.
* **Vessel Type** (`vessel_type`, select_one, required): Sailing Yacht, Motor Yacht, Houseboat, Fishing Vessel, or Other.
* **Vessel Length** (`vessel_length`, text, optional): Overall length with units.
* **Haulout Service Requested** (`haulout_type`, select_one, required): Full Haulout and Launch, Bottom Cleaning and Inspection, Winter Storage, Repair and Maintenance, or Other.
* **Requested Haulout Date** (`haulout_date`, date, required): Preferred haulout date.
* **Preferred Haulout Time** (`haulout_time`, time, optional): Preferred time window on that date.
* **Current Request Status** (`haulout_status`, select_one, optional): New Request, Pending Confirmation, Confirmed, or Completed.
* **Estimated Cost** (`estimated_cost`, number, optional): Quoted cost, if known.
* **Currency** (`cost_currency`, select_one, optional): USD, CAD, or Other.
* **Special Instructions or Remarks** (`special_instructions`, note, optional): Access notes, prior damage, or handling requirements.
* **Agreement Acknowledgment** (`agreement_acknowledgment`, select_one, required): Confirms authorization or requests more information.

## Before Publishing
This form documents a service request and acknowledgment; it is not a binding contract, warranty, or insurance document on its own. Have the yard's actual haulout terms, liability limits, storage fees, and cancellation policy reviewed by counsel and linked or attached separately. Verify that pricing, scheduling, and lift capacity match what the yard can provide, and ensure staff confirm vessel dimensions and yard availability before marking a request as confirmed. Store customer and vessel data per your privacy and retention policy.
