# Technical Rehearsal Slot Booking Form - Help Guide

## Purpose
This form lets an event organizer or production team book a technical rehearsal slot before an event. It collects the contact details of the person booking, the event name and venue, the event date and times, the preferred rehearsal date and duration, and the technical and equipment needs for the rehearsal.

## How To Complete This Form
To fill out this form, follow these steps:

1. Enter the contact name, email address, and phone number of the person booking the slot.
2. Provide the event or production name and, if relevant, the event type.
3. Enter the event venue, event date, and event start and end times.
4. Choose your preferred rehearsal date, start time, and the duration of the slot you need.
5. Describe the technical requirements in the text field, and optionally select the equipment you will need.
6. Add any additional notes for the technical team in the final field.

## Field-by-Field Explanation

* **Contact Name** (`contact_name`, `text`, required): The name of the person making this booking.
* **Contact Email** (`contact_email`, `email`, required): An email address for booking confirmation.
* **Contact Phone** (`contact_phone`, `text`, required): A phone number so event staff can reach you.
* **Event Or Production Name** (`event_name`, `text`, required): The name of the event or production you are rehearsing for.
* **Event Type** (`event_type`, `text`, optional): For example, Concert, Theatre, Conference, or Broadcast.
* **Event Venue** (`event_venue`, `text`, required): The venue where the event and rehearsal will take place.
* **Event Date** (`event_date`, `date`, required): The date of the actual event.
* **Event Start Time** (`event_start_time`, `time`, required): The time the event begins.
* **Event End Time** (`event_end_time`, `time`, required): The time the event ends.
* **Preferred Rehearsal Date** (`rehearsal_date`, `date`, required): The date you would like. We will confirm availability.
* **Preferred Rehearsal Start Time** (`rehearsal_start_time`, `time`, required): The time you would like the rehearsal slot to start.
* **Rehearsal Duration** (`rehearsal_duration`, `select_one`, required): How long a rehearsal slot you are requesting.
* **Technical Requirements** (`technical_requirements`, `text`, required): Describe the technical needs for the rehearsal.
* **Equipment Needed** (`equipment_needs`, `select_multiple`, optional): Select the equipment you will need.
* **Additional Notes** (`additional_notes`, `text`, optional): Add any other details or requests for the technical team.

## Before Publishing
Confirm that the rehearsal date, time, and duration options match the times your venue actually has available, so bookings align with real capacity. Verify that the equipment list reflects what the venue can provide or coordinate. If technical requirements are complex or involve climb heights, power, or specialized equipment, note that final confirmation and quotes may be required before the slot is booked.
