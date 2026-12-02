# Lash Extension Consent Form - Help Guide
## Purpose

This form records the agreement of a client to receive eyelash extension services — classic sets, individual extensions, or a lash lift — and captures any health or allergy information the technician needs before treating them. It is signed by both the client and the lash technician at the time of service, on the date and time the procedure happens. The completed form stays in the studio as part of the client's service record and supports a safer, better-documented appointment.

## How To Complete This Form

Work through the form with the client before the service begins:

1. Enter the client's name, phone, email, service location, and service provider.
2. Ask the client about eye health, prior reactions to adhesive, and other allergies, and record their answers.
3. Choose the selected lash service and any size/style details.
4. The client types their name as their signature to confirm consent.
5. The technician types their name and, after the service, adds the date and time of treatment.

## Field-by-Field Explanation

* **Client Consent** (`client_consent`, text, required): The client's full typed name, confirming they read and agree to the consent and aftercare terms.
* **Medical Clearance** (`medical_clearance`, text, required): Note if the client is under medical care for an eye condition or allergy and what clearance or "no condition" applies.
* **Lash Technician Name** (`lash_technician_name`, text, required): The name of the technician performing the service.
* **Lash Extension Type** (`lash_extension_type`, select_one, required): Classic full set, individual eyelash extensions, or lash lift.
* **Lash Size (mm)** (`lash_size`, number, optional): The curl length in millimeters used for the set, if recorded.
* **Eye Condition** (`eye_condition`, text, required): Any eye irritation, infection, or recent eye surgery the client discloses. If none, report "none".
* **Known Reactions To Lash Adhesives** (`allergic_reactions`, text, required): Whether the client has ever reacted to lash glue, with what symptoms.
* **Lash Extensions Previously Worn** (`lash_extensions_worn`, select_multiple, required): Whether and where the client has previously worn it (upper, lower, both, or none).
* **Lash Service Notes** (`lash_extension_type_details`, text, optional): Style details like natural vs. dramatic volume or session length.
* **Lash Technician Signature** (`lash_technician_signature`, text, required): Technician's typed name confirming the service performed as documented.
* **Client Signature** (`client_signature`, text, required): The client's typed name signing agreement to the procedure.
* **Date of Service** (`date_of_service`, date, required): The date the lash service happened.
* **Service Provider** (`service_provider`, text, optional): The studio or brand responsible, when different from the technician.
* **Client Name** (`client_name`, text, required): The client's legal name for the appointment record.
* **Verifying Tech Name (if different)** (`verifying_technician_name`, text, optional): Leave blank unless a second technician reviews the consent later.
* **Date Imprinted** (`date`, date, required): The date the form was completed.
* **Time of Consent** (`time`, time, required): The time the consent was signed.
* **Service Location** (`location`, text, optional): The branch where the service took place.
* **Phone Number** (`contact`, text, required): A phone number where the client is reachable for scheduling.
* **Email Address** (`email`, email, optional): An email to send the receipt and aftercare notes.
* **Questions Before Service** (`client_questions`, text, optional): Any questions the client asked before agreeing.
* **Medical Notes** (`medical_notes`, text, optional): Brief notes on a condition relevant to the treatment (e.g., dry eye, contact lenses).
* **Other Allergies** (`allergies`, text, optional): Allergies beyond adhesive — to medications, cosmetics, or latex.
* **Insurance Details** (`insurance_details`, text, optional): Only set if a policy covers the service; otherwise leave blank.
* **Client Notes** (`client_note`, text, optional): Anything else, such as a preferred style reference photo.

## Before Publishing

Lash extensions and lash lifts are cosmetic services, not medical treatment. Do not represent this form as medical clearance, an eye-health check, or a license-sanctioned claim — it only records consent and what the client told you. If the client reports an active eye infection, conjunctivitis, or recent eye surgery, the professional response is to decline the service and refer them to a doctor; this form is not a substitute. Name the treatment rather than claiming a guarantee of "medical status." Store the completed consent form securely in the client's record and keep copies for as long as your local beauty-industry regulations require, so any later inquiry about the consent still has a record behind it. If you use the field label "Medical Clearance," it must mean a clearance you actually obtain and record, or the wording is misleading.