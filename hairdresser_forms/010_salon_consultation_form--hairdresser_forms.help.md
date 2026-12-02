# Salon Consultation Form - Help Guide

## Purpose
This form is used by a stylist during a consultation to record a client's hair characteristics, style goals, and any sensitivities before the appointment. It is filled out by the stylist, ideally with the client present, and collects hair type and texture, desired style and length, hair concerns, color preferences, and notes on allergies or treatments. The saved information lets the stylist plan the service and gives future stylists the client's preferences at a glance.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter the client's name and the date of the consultation.
2. Record the client's hair type and texture from your observation or their description.
3. Ask about the desired style, length, and color preference, and select the matching options.
4. Note any current hair concerns and any product allergies or sensitivities the client mentions.
5. Add any treatment preferences and final notes before saving.

## Field-by-Field Explanation

* **Client Name** (`client_name`, `text`, required: true): Enter the client's name as it appears on the salon's booking.
* **Consultation Date** (`consultation_date`, `date`, required: true): Select the date the consultation takes place.
* **Hair Type** (`hair_type`, `select_one`, required: true): Select the client's natural hair type based on the curl pattern.
	+ Options: Straight, Wavy, Curly, Coily
* **Hair Texture** (`hair_texture`, `select_one`, required: true): Select the thickness of the individual hair strands.
	+ Options: Fine, Medium, Coarse
* **Desired Style** (`desired_style`, `select_one`, required: false): Select the hairstyle the client is interested in.
	+ Options: Bob, Pixie, Long Layers, Short Crop, Updo, Other
* **Desired Length** (`desired_length`, `select_one`, required: false): Select the length the client wants to keep or move to.
	+ Options: Short, Chin-Length, Shoulder-Length, Mid-Back, Long
* **Current Hair Concerns** (`hair_concerns`, `select_multiple`, required: false): Select any issues the client wants to address in this appointment.
	+ Options: Roots, Length, Color, Breakage, Dryness
* **Color Preference** (`color_preference`, `select_one`, required: false): Select the color service the client is interested in, if any.
	+ Options: No Color, Natural Coverage, Full Color, Highlights, Balayage
* **Skin Tone** (`skin_tone`, `select_one`, required: false): Select the client's skin tone to help choose flattering shades.
	+ Options: Fair, Light, Medium, Olive, Tan, Deep
* **Product Allergies Or Sensitivities** (`allergies_or_sensitivities`, `text`, required: false): Note any known allergies or reactions to hair products so they can be avoided.
* **Treatment Preferences** (`treatment_preferences`, `text`, required: false): Describe any treatments the client is interested in, such as conditioning or smoothing.
* **Additional Notes** (`additional_notes`, `text`, required: false): Record any other details about the client or the appointment.

## Before Publishing
Before publishing this form, treat the allergy and sensitivity field as sensitive health information: store it securely and limit access to salon staff who need it, and review your local data protection requirements for collecting it. This form records hair preferences for styling only and should not be used to diagnose scalp or skin conditions; if a client reports a medical concern, recommend a consultation with a dermatologist or physician instead of treating it as a styling issue. Use a patch test before color services if the client has any known sensitivities. Review the option lists so they match the services your salon actually offers.

## Tips
Ask the client to confirm the option lists aloud so the records match what they want. When a client mentions an allergy or scalp condition, note it clearly in the allergies field and flag it on the appointment so every stylist sees it before starting.
