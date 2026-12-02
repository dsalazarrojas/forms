# Rental Equipment Check-Out and Check-In Form - Help Guide

## Purpose

This form records every rental's check-out and check-in in a single place for both customers and staff. It is used by renters who pick up equipment and by staff who verify identity, condition, and return. The form captures renter contact details, equipment identity, rental dates, and condition notes so disputes about damage, late returns, or missing items can be resolved quickly.

## How To Complete This Form

1. Enter your full name and contact details so we can reach you during the rental period.
2. Identify the equipment by name, ID, and type.
3. Select the check-out date and the expected return date.
4. Note any pre-existing damage in the condition at check-out field.
5. Staff will complete the actual return date, condition at check-in, and initials when the equipment comes back.

## Field-by-Field Explanation

* **Renter Full Name** (`renter_full_name`, text, required): Person responsible for the rental.
* **Renter Phone Number** (`renter_phone`, text, required): Daytime phone for the rental period.
* **Renter Email** (`renter_email`, email, optional): For confirmation and late-return reminders.
* **Equipment Name** (`equipment_name`, text, required): Name or description of the item.
* **Equipment ID or Asset Number** (`equipment_id`, text, required): Unique identifier from the equipment label.
* **Equipment Type** (`equipment_type`, select_one, required): Category of equipment.
* **Check-Out Date** (`check_out_date`, date, required): Pickup date.
* **Expected Return Date** (`expected_return_date`, date, required): Agreed return date.
* **Actual Return Date** (`actual_return_date`, date, optional): Completed by staff on return.
* **Condition at Check-Out** (`condition_at_checkout`, text, optional): Pre-existing damage or wear.
* **Condition at Check-In** (`condition_at_checkin`, text, optional): Staff assessment on return.
* **Staff Initials** (`staff_initials`, text, optional): Handling staff member's initials.

## Tips

* Photograph the equipment at check-out and check-in to support condition notes.
* Double-check the equipment ID against the physical label — similar items may share a name.

## Before publishing

* Set clear rental terms alongside this form: rental period, late fees, damage liability, and replacement costs. This checklist documents the handover; it does not by itself create a rental agreement.
* Ensure return-date logic: the expected return date should be on or after the check-out date; flag overdue returns promptly.
* Limit visibility of renter contact details to staff who need them, and retain records per your data-retention policy.
* Train staff to complete the check-in condition and initials fields consistently; incomplete returns create liability gaps.
