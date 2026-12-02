# Housing Cart Reservation Form - Help Guide

## Purpose

This form lets residents and authorized housing staff reserve a moving cart for use between housing facilities. It is used by students, staff, or guests during move-in, move-out, or internal housing moves and by the housing office that assigns carts and tracks returns. The form collects contact details, housing assignment, date and time window, cart type, pickup location, and any extra equipment needed.

## How To Complete This Form

1. Enter your name, email, and phone number, plus your housing assignment or building so staff can coordinate pickup.
2. Select the reservation date, start and return times, cart type, and pickup location.
3. Add any extra equipment and notes about access or large items, then submit. You will receive a confirmation once the cart is assigned.

## Field-by-Field Explanation

* **Housing Cart Reservation** (`intro_note`, `note`, optional): Guidance that reservations depend on cart and facility availability.
* **Full Name** (`guest_name`, `text`, required): Name on the housing assignment. Must match ID at pickup.
* **Email Address** (`guest_email`, `email`, required): Confirmation and return reminders will be sent here.
* **Phone Number** (`phone_number`, `text`, optional): Day-of contact if there is a pickup delay or location change.
* **Housing Assignment or Building** (`housing_assignment`, `text`, optional): Residence hall or unit to help staff stage the cart nearby.
* **Reservation Date** (`reservation_start_date`, `date`, required): Date you need the cart.
* **Start Time** (`reservation_start_time`, `time`, required): Pickup time.
* **Return Time** (`end_time`, `time`, required): Expected return time. Late-return rules apply as posted.
* **Cart Type Needed** (`cart_type`, `select_one`, required): Standard moving cart, flatbed, bin cart, or no preference.
* **Pickup Location** (`facility_id`, `select_one`, required): Desk or depot where you will collect and return the cart.
* **Additional Equipment Needed** (`equipment_id`, `select_multiple`, optional): Blankets, dolly, straps, packing supplies, or none.
* **Additional Notes** (`message`, `text`, optional): Elevator bookings, stair access, or oversized items to flag for staff.

## Before publishing

Replace the sample cart types and pickup locations with the inventory and desks you actually operate, and align the date and time windows with your office hours and cart turnaround time. State the loan duration, late-return, damage, and no-show policies on the confirmation page, and require ID verification at pickup rather than collecting ID numbers through the form. Keep contact data under your housing privacy notice, limit retention to the term plus any required audit period, and test that the cart-type and location options match the physical carts available at each site.

## Tips

* If carts are shared across buildings, list the building assignment as required during peak move-in periods so staff can prioritize staging.
* Add a confirmation email that includes pickup location, return deadline, and contact information for the housing desk.
