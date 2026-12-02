# Meal Attendance Tracker - Help Guide
## Purpose
Event and catering staff use this form to record who attended each meal service, whether at a single event or in a dining hall. It collects the guest's name, the event and meal type, the date, and whether the guest attended, showed up, or cancelled, so organizers can plan portion counts, seating, and budget accurately. It also captures dietary and accessibility needs that were shared with the serving staff.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter the guest's full name at check-in, plus an email only if follow-up is needed.
2. Record the event or service name, the meal type, and the date of the meal.
3. Mark the attendance status as Attended, No-show, or Cancelled once it is known.
4. Add dietary or accessibility needs only if the guest provided them, and only as the guest stated them.
5. Submit the record so the count for that meal stays up to date.

## Field-by-Field Explanation

* **Guest Name** (`guest_name`, text, required): Enter the full name of the guest checking in for the meal.
* **Guest Email** (`guest_email`, email, optional): Provide an email only if confirmation or follow-up is needed.
* **Event or Service Name** (`event_name`, text, required): Enter the event, dining hall, or meal service this attendance record belongs to.
* **Meal Type** (`meal_type`, select_one, required): Choose Breakfast, Lunch, Dinner, or Snack.
* **Attendance Date** (`attendance_date`, date, required): Select the date of the meal the guest is attending.
* **Attendance Status** (`attendance_status`, select_one, required): Mark the record as Attended, No-show, or Cancelled once the outcome is known.
* **Dietary Restrictions** (`dietary_restrictions`, text, optional): List allergies or restrictions exactly as the guest stated them.
* **Accessibility Needs** (`accessibility_needs`, text, optional): Note seating or access needs such as wheelchair seating or a table near the entrance.

## Before Publishing

Attendance records are meant for planning, so keep guest names and statuses visible only to the organizing and serving staff rather than posting them publicly. Dietary and accessibility information is sensitive: record it only for food service and seating, and do not interpret it as a health or religious statement or share it beyond the kitchen and serving team. Aggregated headcounts may be used for budgeting and reports without naming individual guests.
