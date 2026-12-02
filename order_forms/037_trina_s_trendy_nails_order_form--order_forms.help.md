# Trina's Trendy Nails Order Form - Help Guide

## Purpose
This form lets customers book nail services at Trina's Trendy Nails. It is for anyone who wants to schedule an appointment for acrylics, gel polish, or nail art. The form collects the customer's name and phone number, the service they want, and the date and time they'd like to come in so the salon can confirm the booking.

## How To Complete This Form
To complete this form, follow these steps:
1. Enter your full name in the customer name field.
2. Select the service you wish to book from the services requested section.
3. Choose the service time that suits you best.
4. If you are booking for more than one person, enter the number of customers.
5. Select the date of visit for the service.
6. Provide a phone number so the salon can confirm your appointment.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, `text`, required: true): Enter the full name of the person booking the appointment.
* **Service Requested** (`service_requested`, `select_one`, required: true): Choose the nail service you would like to book:
	+ Acrylic
	+ Gel
	+ Nail art
* **Preferred Service Time** (`service_time`, `time`, required: true): Select the time of day you would prefer for your appointment.
* **Number of Customers** (`number_of_customers`, `number`, required: false): Optional. Enter how many people will be serviced. Defaults to 1. This helps the salon ensure enough staff are on hand.
* **Date of Visit** (`date_of_visit`, `date`, required: true): Select the date you would like to come in.
* **Customer Phone** (`customer_phone`, `text`, required: true): Provide a phone number so we can confirm your appointment.

## Tips
- Be sure to fill out all required fields to ensure a successful form submission.
- If you are booking for multiple customers, please ensure the number of customers field is updated accordingly.
- For date of visit, select a date that suits you best, taking into account our available appointment slots.

## Before Publishing

Before you publish this form, review the following:

* **Appointment slots**: This form collects a preferred date and time but does not check availability in real time. Add a note to the confirmation message that a salon representative will verify the slot, or connect the form to your booking calendar before publishing.
* **Contact accuracy**: Appointments are confirmed by phone to the number entered in **Customer Phone**, so make sure the form submission is routed to a staff member who can follow up on the day it comes in.
* **Service pricing**: The service list includes Acrylic, Gel, and Nail art. If any of these require different pricing or appointment lengths, state that on the form or in your confirmation message so customers know what to expect.
