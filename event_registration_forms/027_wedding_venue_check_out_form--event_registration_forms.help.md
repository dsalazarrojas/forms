# Wedding Venue Check-Out Form - Help Guide

## Purpose
This form documents the condition of a wedding venue when the planning team hands the space back at the end of an event. It is completed by the wedding planner or day-of coordinator during the final walk-through, ideally alongside the venue manager on duty. It records who performed the check-out, whether all rented items were returned, and whether any damage was found, so deposits can be settled and problems addressed while they are still easy to verify.

## How To Complete This Form
1. Enter the planning company you represent (if any), your name, and a phone number or email for follow-up.
2. Enter the wedding date this check-out applies to.
3. Walk the space with the venue manager and record their name in the confirmation field.
4. Answer whether all rentals were returned, and indicate if any damage was found.
5. If items were damaged, describe each one. Add any final notes about the venue's condition.

## Field-by-Field Explanation

* **Event Planning Company** (`event_planning_company`, text, optional):
	+ The company or agency you planned this wedding through. Leave blank if you are an independent coordinator.
* **Event Planner Name** (`event_planner_name`, text, required):
	+ Full name of the person completing the check-out, so the venue knows who to contact with questions.
* **Contact Information** (`contact_information`, text, required):
	+ A phone number or email the venue can use for deposit or damage follow-up after the event.
* **Wedding Date** (`wedding_date`, date, required):
	+ The date of the wedding this check-out covers, so the record can be matched to the booking.
* **Venue Manager Confirmation** (`venue_manager_confirmation`, text, required):
	+ Name of the venue manager who walked through the space with you. A joint walk-through prevents disputes later.
* **Rentals Returned** (`rental_returned`, select_one, required):
	+ Select Yes only after every rented item — tables, chairs, linens, decor — has been returned to the rental company or storage.
* **Rental Damage Found** (`rental_damaged`, select_one, optional):
	+ Select Yes if any rented item was chipped, torn, stained, or broken during the event.
* **Damage Description** (`damage_description`, text, optional):
	+ If you selected Yes above, list each damaged item and what happened to it. Be specific enough for the rental company to quote a repair or replacement.
* **Additional Notes** (`feedback`, text, optional):
	+ Anything else worth recording: leftover vendor items, cleaning issues, or anything the next client's setup should know about.

## Tips
- Do the walk-through before vendors and rental pickups leave — it is much harder to attribute damage afterward.
- Photograph any damage and note the photo time in the description; photos carry far more weight than written notes alone.
- Keep a copy of the submitted form with your event file until the deposit is fully settled.

## Before publishing
- Confirm the venue actually requires a signed check-out; some venues handle this internally and this form would duplicate their process.
- Align the "Rentals Returned" wording with the rental company's own itemized list so the two records match.
- Decide who receives submissions (venue manager, planning company, or both) before making the form live.
- This form records observed condition only. It does not determine deposit deductions or replace the venue rental agreement — those decisions belong to venue management under the terms of the contract.
