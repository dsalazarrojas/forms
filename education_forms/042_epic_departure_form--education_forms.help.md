# EPIC Departure Form - Help Guide

## Purpose

The EPIC Departure Form documents a departing student's details when they leave a flight academy, whether finishing training, transferring, or traveling on assignment. It is filled out by academy staff or the student's designated coordinator so the academy has a complete record of the departure. The form collects the student's name and ID, the flight academy's contact information, the departure and arrival dates and times, and the person to contact if anything comes up. Staff use the completed form to coordinate pick-up, notify the right people, and keep an accurate log of student movements.

## How To Complete This Form

Fill in the student's information first, then the flight academy's details, then the dates and times for the departure and any expected arrival. Fields such as student name, flight academy, and departure date are marked required; the rest should be filled in when available. Use the note fields to flag anything unusual, and add a contact name and phone if the person handling follow-up is not the person submitting the form.

## Field-by-Field Explanation

* **Start Time** (`start_time`, `time`, optional): The time the student's departure process begins.
* **End Time** (`end_time`, `time`, optional): The time the departure process is expected to finish.
* **Flight Academy** (`flight_academy`, `text`, required): The name of the flight academy the student is departing from.
* **Flight Academy Phone** (`flight_academy_phone`, `text`, optional): The academy's main phone number.
* **Start Date** (`start_date`, `date`, optional): The date the departure or travel period starts.
* **End Date** (`end_date`, `date`, optional): The date the departure or travel period ends.
* **Notes** (`notes`, `note`, optional): Any additional notes about the student's departure.
* **Email** (`email`, `email`, optional): The email address where the departure summary should be sent.
* **Student Name** (`student_name`, `text`, required): The full name of the departing student.
* **Flight Academy Email** (`flight_academy_email`, `email`, optional): The academy's email for official correspondence.
* **Student ID** (`student_id`, `text`, optional): The student's identification or academy record number.
* **Departure Date** (`departure_date`, `date`, required): The date the student departs from the academy.
* **Flight Academy Address** (`flight_academy_address`, `text`, optional): The street address of the flight academy.
* **Flight Academy Alternate Phone** (`flight_academy_alternate_phone`, `text`, optional): A second phone number for the academy, if one exists.
* **Flight Academy Fax** (`flight_academy_fax`, `text`, optional): The academy's fax number, if applicable.
* **Arrival Date** (`arrival_date`, `date`, optional): The date the student arrives at their destination.
* **Student Phone** (`student_phone`, `text`, optional): The student's contact phone number.
* **Flight Academy Hours** (`flight_academy_hours`, `text`, optional): The academy's hours of operation, e.g. 8:00 AM - 6:00 PM.
* **Contact Name** (`contact_name`, `text`, optional): The person to contact about the departure.
* **Contact Phone** (`contact_phone`, `text`, optional): The contact person's phone number.
* **Contact Email** (`contact_email`, `email`, optional): The contact person's email address.
* **Flight Academy Notes** (`flight_academy_notes`, `note`, optional): Notes relevant to the flight academy.
* **Student Flight Academy Notes** (`student_flight_academy_notes`, `note`, optional): Notes about the student's time at the flight academy.
* **Contact Notes** (`contact_notes`, `note`, optional): Notes about reaching or coordinating with the contact person.
* **Student Arrival Date** (`student_arrival_date`, `date`, optional): The date the student expects to arrive at the academy or destination.

## Before Publishing

Decide whether the arrival date and contact fields are needed for every departure, or only for students traveling to a destination - if so, mark them optional as they are now and rely on the notes fields for exceptions. Confirm with your records office how long completed departure forms must be kept and whether they must be shared with anyone else before the student leaves. Make sure the email field is the contact point your academy actually monitors, and update the operation hours field to reflect the academy's real schedule. Review the form with the person who coordinates departures so the field names and requirements match how departure check-out actually works.