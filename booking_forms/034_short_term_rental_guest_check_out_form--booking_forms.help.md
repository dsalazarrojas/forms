# Short-Term Rental Guest Check Out Form - Help Guide

## Purpose

This form records a guest's check-out from a short-term rental property. Hosts or property managers fill it in when a guest leaves, to capture the departure time, key return, the condition the unit was left in, any additional charges, and the guest's feedback. It collects the check-out details, property condition, charges, and feedback so the management team can close out the stay, sort out follow-ups, and keep a record of each guest's visit.

## How To Complete This Form

1. Fill in the required fields marked with an asterisk (*): Guest Name, Property or Unit, Check Out Date, Check Out Time, Keys Returned, Property Condition, and Guest Feedback.
2. Complete the form at check-out, while the details are fresh. Note the actual time the guest left, not the scheduled time.
3. Only enter an amount in Additional Charges if a charge has actually been agreed or documented — never guess at an amount. Leave it blank when there are no charges, and explain the reason in Additional Charges Details if there are.

## Field-by-Field Explanation

* **Guest Name** (`guest_name`, text, required): Full name of the guest checking out.
* **Booking Reference** (`booking_reference`, text, optional): The booking or reservation number, if the platform provides one.
* **Property or Unit** (`unit_name`, text, required): The property or unit the guest is checking out of.
* **Check Out Date** (`check_out_date`, date, required): The date the guest left the property.
* **Check Out Time** (`check_out_time`, time, required): The actual time the guest checked out.
* **Keys Returned** (`key_returned`, select_one, required): Whether the guest returned all keys, fobs, or access cards — Yes, No, or Pending.
* **Property Condition** (`unit_condition`, select_one, required): The condition of the unit when the guest left, from Excellent to Needs Attention.
* **Additional Charges (Amount)** (`additional_charges`, number, optional): Any extra amount to charge, for example for damage or late check-out. Leave blank if there are none.
* **Additional Charges Details** (`additional_charges_detail`, text, optional): What the additional charges are for, such as a broken item or a late departure.
* **Guest Feedback** (`guest_feedback`, select_one, required): How the guest described their stay — Positive, Neutral, or Negative.
* **Staff Notes** (`staff_notes`, text, optional): Notes from the person handling check-out, such as missing items or follow-up needed.

## Before Publishing

* **Charge authorization**: Do not state on the form that the guest "will be charged" or that amounts are automatically collected. Additional charges usually require documentation and, in many cases, the platform's or guest's agreement. Record the amount here and let the billing process apply your actual policy.
* **Condition checks**: Make sure Property Condition is recorded against a documented inspection standard, and keep photos or notes for anything marked Needs Attention so damage claims rest on evidence, not memory.
* **Feedback handling**: Route Negative feedback to whoever owns guest recovery. If you respond publicly, do not identify the guest or booking in that response.
* **Key tracking**: Treat Keys Returned = No as a follow-up task, and confirm your check-out process logs when missing keys are later recovered.
* **Guest privacy**: Guest names, booking references, and feedback are personal data. Store them where only your management staff can access them, and only keep them for as long as your records policy requires.
