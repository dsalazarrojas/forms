# Event Ticket Order Form — Help Guide

## Purpose

This form lets customers reserve tickets for shows, screenings, and live events run by our box office. It is used by individuals and small groups (up to 10 people) who want to lock in seats before paying or picking up at will-call. An order records which event you're attending, your chosen package, how many tickets you need, the date and start time, and where to send confirmation. The box office confirms availability by email, then completes payment or pickup with you directly.

## How To Complete This Form

1. Name the event you're attending, including the venue if it hosts several that day.
2. Pick a ticket package: Standard (general admission), Premium (reserved seating), or VIP (front-row access plus extras).
3. Enter how many tickets you need — up to 10 per order.
4. Choose the event date and the start time from the listing.
5. Add any accessibility or special requests so we can prepare for your group.
6. Enter the email address where tickets should be sent; phone number is optional.

## Field-by-Field Explanation

* **Which Event Are You Attending?** (`event_details`, text, required): Event name and venue. If two events share a name, add the venue to disambiguate.
* **Ticket Package** (`select_package`, select_one, required): Standard, Premium, or VIP. Package perks are listed in the hint and on the event page.
* **Number of Tickets** (`quantity`, number, required): 1–10 per order. Parties larger than 10 should call the box office for group rates.
* **Event Date** (`date`, date, required): The date you plan to attend — double-check it against the listing.
* **Event Start Time** (`time`, time, required): Doors usually open 30–60 minutes before this.
* **Accessibility & Special Requests** (`note`, text, optional): Wheelchair spaces, assisted listening, VIP dietary needs, celebrations we can acknowledge, etc.
* **Email Address** (`email`, email, required): Tickets and your order confirmation are delivered here, so check it after ordering.
* **Phone Number** (`phone`, text, optional): Used only if something about your order needs a quick conversation.

## Tips

* Order early for weekend shows — Standard seating sells out first, and Premium/VIP are limited.
* One order per group keeps seats together; splitting an order across two submissions can separate your party.
* If your plans change, reply to your confirmation email rather than submitting a new order.

## Before publishing

* This form collects no payment information — connect a payment processor or invoice buyers by email afterward, and never ask customers to send card details by message or email.
* Publish your refund, exchange, and weather-cancellation policy next to the form; buyers assume the posted policy applies.
* The form does not check seat inventory, so reconcile orders against remaining capacity regularly to avoid overselling a package tier.
* State when tickets arrive (for example, within one business day) and what buyers should present at the door.
