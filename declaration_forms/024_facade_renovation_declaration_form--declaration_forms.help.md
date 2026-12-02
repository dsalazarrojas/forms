# Facade Renovation Declaration Form - Help Guide
## Purpose
This form records a formal declaration from the property owner (or their representative) about planned renovation work on a building facade. It documents who is responsible for the work, the current condition of the facade, what the renovation involves, and the expected timeline. Municipal departments or building management offices use the completed form to review planned work and keep a record of facade maintenance obligations.

## How To Complete This Form

1. Enter the property owner's name in the "Property Owner Name" field.
2. (Optional) Enter the property manager's name if one is responsible for the building.
3. Enter the contractor's name in the "Contractor Name" field.
4. Enter the full address of the building in the "Property Address" field.
5. (Optional) Describe the building and the current condition of its facade.
6. Describe the planned renovation in the "Renovation Description" field.
7. Enter the expected start and end dates of the renovation.
8. Enter the date of the declaration, and who is submitting it and on whose behalf.
9. Sign the form: the owner and contractor signatures are required.
10. (Optional) Add notes, contact details, a declaration number, or list any supporting documents, then submit.

## Field-by-Field Explanation

* **Property Owner Name** (`property_owner_name`, text, required): The full name of the building owner.
* **Property Manager Name** (`property_manager_name`, text, optional): The manager responsible for the building, if any.
* **Contractor Name** (`contractor_name`, text, required): The company or person carrying out the renovation.
* **Property Address** (`property_address`, text, required): The full street address of the building.
* **Building Description** (`building_description`, text, optional): A short description of the building.
* **Facade Condition** (`facade_condition`, text, optional): The current condition of the facade.
* **Renovation Description** (`renovation_description`, text, required): What work will be done on the facade.
* **Renovation Start Date** (`renovation_start_date`, date, required): When the work is expected to begin.
* **Renovation End Date** (`renovation_end_date`, date, required): When the work is expected to end.
* **Declaration Date** (`declaration_date`, date, required): The date the declaration is made.
* **Submitted By** (`submitted_by`, text, required): The person filing the declaration.
* **Submitted For** (`submitted_for`, text, optional): On whose behalf the declaration is filed, if different from the submitter.
* **Property Owner Signature** (`property_owner_signature`, text, required): The owner's confirmation that the information is accurate.
* **Property Manager Signature** (`property_manager_signature`, text, optional): The manager's confirmation, if applicable.
* **Contractor Signature** (`contractor_signature`, text, required): The contractor's confirmation of the planned work and timeline.
* **Notes** (`notes`, note, optional): Any additional information supporting the declaration.
* **Contact Number** (`contact_number`, text, optional): A phone number for follow-up.
* **Email** (`email`, email, required): An email address for follow-up.
* **Contact Name** (`contact_name`, text, required): The person the office should contact about this declaration.
* **Declaration Number** (`declaration_number`, text, optional): An office-assigned reference number, if provided.
* **Document Upload** (`document_upload`, text, optional): A list of supporting documents submitted with the declaration.
* **Building Type** (`building_type`, select_one, optional): The type of building being renovated.
* **Facade Type** (`facade_type`, select_one, optional): The main material of the facade.
* **Building Size Square Feet** (`building_size_sqft`, number, optional): The approximate size of the building in square feet.

## Before Publishing
This is a template declaration, not a legal form, and does not certify that any renovation plan complies with local building codes or facade inspection rules. Before collecting submissions, confirm with the governing municipality or building department whether this form satisfies their requirements and what documentation must accompany it. Treat signatures gathered through this form as declarations of intent, verify the authority of the signer, and keep signed copies on file. Do not imply that submitting this form grants permission to begin work.
