# School Appointment Booking Form - Help Guide

## Purpose
This form lets parents, guardians, and students request an appointment with a teacher, counselor, administrator, or school facility. It is used by the requester to propose a date, time, and purpose, and by school staff to review and confirm the booking. The form collects contact details and the reason for the visit to help the school prepare for the meeting.

## How To Complete This Form
1. Enter your full name, email address, and optional phone number, plus the student's name if relevant.
2. Select your preferred date and time, estimate how long you will need, and choose who or what you would like to meet.
3. Describe the purpose of your visit, name a specific person or room if you have one in mind, and confirm the acknowledgement to submit.

## Field-by-Field Explanation
* **Your Name** (`requester_name`, text, required): Your full name as the person requesting the appointment.
* **Email Address** (`requester_email`, email, required): Where the school can send booking confirmation.
* **Phone Number** (`requester_phone`, text, optional): An additional number where you can be reached.
* **Student Name** (`student_name`, text, optional): The student the appointment relates to, if applicable.
* **Requested Date** (`booking_date`, date, required): Your preferred date for the appointment.
* **Requested Time** (`booking_time`, time, required): Your preferred time for the appointment.
* **Estimated Duration** (`duration`, number, optional): How long you expect to need, in minutes (for example 30).
* **Who or What Would You Like to Meet?** (`resource_type`, select_one, required): Whether you are booking a teacher, counselor, administrator, facility, or other resource.
* **Specific Person or Resource** (`resource_name`, text, optional): The name of the teacher, counselor, or room if known.
* **Purpose of Visit** (`purpose`, text, required): A brief description of what you would like to discuss.
* **Acknowledgement** (`acknowledgement`, select_one, required): Confirm you understand bookings depend on availability and require confirmation.

## Before Publishing
This is a request form — submission does not guarantee a booking, and staff should confirm availability before the requester is told the appointment is set. Update the resource options to match the roles and facilities your school actually offers for booking, and publish expected response times and any visitor policies alongside the form. Store contact and student information securely and retain it only as long as your scheduling process requires.

## Tips
* Requesting a time at least a few days in advance makes it easier for staff to accommodate you.
* Include the student's year or class in the purpose field if it helps staff direct your request.
