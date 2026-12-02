# Scentwork Event Registration - Help Guide

## Purpose
The Scentwork Event Registration Form is used by dog training clubs and trial organizers to register handlers for scent work trials and classes. Handlers fill it out with their contact details, the trial or class they are entering, the scent work elements and class level, and payment information, so the organizer can build the running order, assign judges, and confirm entries. It collects the handler's name and contact details, event and trial information, entry fees, and the dog's competition level. Submitting this form reserves a place in the trial; final entry is confirmed by the organizer according to the event's published rules.

## How To Complete This Form
To register for a scent work trial, follow these steps:
1. Enter the **Class Name**, **Trial Date**, **Trainer Name**, and **Trial Location** for the event you are joining.
2. Provide your **Participant Name**, **Participant Email**, and **Participant Phone**.
3. Choose the **Registration Type** (Event Trial, Class Trial, or Trial Series) and select the **Trial Type** elements you are entering.
4. Enter the trial times and dates if they are known.
5. Provide the **Entry Fee**, mark **Entry Fee Paid**, and add any discount code.
6. Select your dog's **Class Level**, and specify it in **If Other, Please Specify** if needed, then submit.

## Field-by-Field Explanation
* **Class Name** (`class_name`, text, optional): The trial or class you are registering for.
* **Trial Date** (`trial_date`, date, optional): The date of a single-day trial.
* **Trainer Name** (`trainer_name`, text, optional): The trainer or organizer running the event.
* **Trial Location** (`trial_location`, text, optional): The venue for the trial.
* **Participant Name** (`participant_name`, text, required): Your name as the handler.
* **Participant Email** (`participant_email`, email, required): For confirmation and updates.
* **Participant Phone** (`participant_phone`, text, optional): A contact number for schedule changes.
* **Participant Additional Info** (`participant_additional_info`, text, optional): Notes about you or your dog.
* **Registration Type** (`registration_type`, select_one, required): Event Trial, Class Trial, or Trial Series.
* **Event Details** (`event_details`, text, optional): Extra details about the event.
* **Trial Duration** (`trial_duration`, number, optional): Approximate length of the trial in hours.
* **Trial Type** (`trial_type`, select_multiple, required): The scent work elements entered (Odor Detection, Container, Interior, Exterior, Vehicle Search, Handler Discrimination).
* **Trial Start Time** (`trial_start_time`, time, optional): Scheduled start of your run.
* **Trial End Time** (`trial_end_time`, time, optional): Expected end of your run.
* **Trial Start Date** (`trial_start_date`, date, optional): Start date for multi-day events.
* **Trial End Date** (`trial_end_date`, date, optional): End date for multi-day events.
* **Entry Fee** (`entry_fee`, number, optional): The entry fee for the trial.
* **Entry Fee Paid** (`entry_fee_paid`, select_one, required): Whether the fee is paid or will be paid on the day.
* **Entry Fee Discount** (`entry_fee_discount`, number, optional): Any applied discount.
* **Entry Fee Discount Code** (`entry_fee_discount_code`, text, optional): Your discount code.
* **Class Level** (`class_level`, select_multiple, required): Your dog's level (Novice, Advanced, Excellent, Master, Other).
* **If Other, Please Specify** (`class_level_other`, text, optional): Your level if you chose Other.
* **Registration Status** (`registration_status`, select_one, optional): Pending, Approved, or Denied - starts as Pending and is updated by the coordinator.

## Tips
* Make sure the handler's email is correct - confirmations and draw sheets are sent there.
* If entering multiple classes, select all applicable **Class Level** options.
* Pay the entry fee by the published deadline or mark it as unpaid if paying on the day.

## Before publishing
Publish the event's official entry rules - eligibility, entry deadlines, refund policy, and whether dogs must be vaccinated or registered with a governing body - and make clear that submitting this form does not finalize an entry until the organizer confirms it. Do not imply that this form certifies a dog's level or eligibility for a specific organization's titles; level rules are set by the sanctioning body, not by this form. If payments are collected, state how the fee is processed and what happens to fees on cancellation or no-show. This form collects handler contact details and dog information; confirm they are stored securely, shared only with the trial team and judges as needed, and retained no longer than necessary. Do not present the form as an official entry document of any sanctioning organization unless it genuinely is one.
