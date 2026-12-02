# Massage Booking Form - Help Guide

## Purpose

This form lets clients request a massage appointment with a preferred therapist, date, and session length. It is used by clients booking a single session and by front-desk or therapist staff to confirm availability and prepare for the visit. The form collects contact information, massage preferences, and any health notes relevant to the session.

## How To Complete This Form

1. Enter your full name, phone number, and email for booking confirmation.
2. Select the massage type and how long you want the session to last.
3. Choose a preferred therapist (or No Preference) and your preferred date and time.
4. Add any health notes about injuries or conditions the therapist should know about, then submit — staff will confirm the booking.

## Field-by-Field Explanation

* **Client Name** (`client_name`, text, required): Your full name.
* **Phone Number** (`client_phone`, text, required): Best number for appointment updates.
* **Email Address** (`client_email`, email, required): For booking confirmation.
* **Massage Type** (`massage_type`, select_one, required): Swedish, Deep Tissue, Aromatherapy, Hot Stone, or Sports.
* **Session Duration** (`massage_duration`, select_one, required): 30, 60, 90, or 120 minutes.
* **Preferred Therapist** (`preferred_therapist`, select_one, optional): No Preference, John, Jane, Bob, or Alice.
* **Preferred Date** (`preferred_date`, date, required): Desired appointment date.
* **Preferred Time** (`preferred_time`, time, required): Desired start time.
* **Health Notes** (`health_notes`, text, optional): Injuries, allergies, or conditions to share with the therapist.

## Before publishing

* **Request is not a confirmed booking.** Make clear that submission requests a time slot and that staff will confirm availability — include how quickly clients hear back and what happens if the requested time is unavailable.
* **Display pricing and cancellation terms on the page.** Show session prices by duration, cancellation windows, late-arrival and no-show fees, and how to reschedule before the client submits.
* **Handle health information carefully.** Notes about injuries or conditions are sensitive — limit who can view them, note that the form does not replace a full intake, and advise clients with recent injuries or medical concerns to consult their provider first.
* **This is not medical advice.** Massage services are wellness appointments; the form and booking flow should not imply diagnosis or treatment of medical conditions.
