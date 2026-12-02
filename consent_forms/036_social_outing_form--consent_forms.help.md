# Resident Social Outing Permission Form - Help Guide

## Purpose
This form documents permission for a care facility resident to leave the premises for a social outing, family visit, or medical appointment. It records where the resident is going, exactly when they leave and return, and which adult stays with them. Nursing staff use it to prepare medications and to know who is accountable for the resident while off site.

## How To Complete This Form
1. Enter the resident's name and describe the planned outing.
2. Choose the outing type and give the destination address.
3. Set the date, departure time, and expected return time with the facility's daily schedule in mind.
4. Name the accompanying adult and an emergency contact, then record the permission decision and sign.

## Field-by-Field Explanation
* **Resident Full Name** (`patient_name`, text): Who will be going on the outing.
* **Outing Description** (`outing_request`, text): What the outing involves, e.g. lunch at a restaurant.
* **Outing Type** (`outing_type`, select_one): Social outing, family visit, or medical appointment.
* **Destination** (`location`, text): Address or venue the resident travels to.
* **Outing Date** (`date`, date): The day of the outing.
* **Departure Time** (`time`, time): When the resident leaves the facility.
* **Expected Return Time** (`return_time`, time): When the resident is due back.
* **Accompanying Adult** (`patient_contact`, text): The person staying with the resident throughout.
* **Emergency Contact During Outing** (`healthcare_provider`, text): Reachable contact if plans change or an emergency occurs.
* **Medication Reminder** (`medication_note`, note): Prompts staff to prepare medications and share dietary or mobility needs.
* **Permission Decision** (`guardian_consent`, select_one): Yes-or-no decision by the resident or their legal representative.
* **Signature of Resident or Representative** (`client_signature`, text): Typing the full legal name signs the request.

## Before publishing
- Align this form with your facility's leave-of-absence policy, including whether staff must accompany residents with specific care needs; the form alone does not authorize medically complex outings without clinical sign-off.
- For medical appointments, attach or reference the relevant orders and transport arrangements rather than relying on this form.
- Confirm liability insurance covers off-site activities and that the accompanying adult understands their responsibilities before approving.
- File the signed form in the resident's record and log actual return times so night-shift staff can reconcile who is on site.
