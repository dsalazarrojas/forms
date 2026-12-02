# Motor Vehicle Accident Report Form - Help Guide
## Purpose
This form documents the details of a motor vehicle accident for insurance claims, records, or departmental reporting. It is used by drivers and other parties involved in the crash, or by the officer completing the official record, to capture the essentials while they are still fresh: vehicle and owner information, when and where the accident happened, a description of what occurred, injuries, witnesses, and vehicle damage. A completed copy of this form is a factual record of the event — it does not replace an official police report or legal documentation.

## How To Complete This Form
To complete this form, follow these steps:

1. Fill in the vehicle's registration number, year, make, and model, and the registered owner's name and address.
2. Enter the date, time, and exact location of the accident.
3. Describe what happened in the order it occurred.
4. List any injuries, or enter None if nobody was hurt.
5. Add witness names and contact details if there were witnesses.
6. Describe any vehicle damage.
7. If law enforcement responded, enter the police report number and the issuing officer's name.
8. Complete the reporting fields: report date and time, assigned officer, officer title, and signature.
9. Set the report status to Completed once all sections are filled in.

## Field-by-Field Explanation

* **Vehicle Registration Number** (`vehicle_registration_number`, text, required): The license plate or registration number shown on the vehicle.
* **Vehicle Year** (`vehicle_year`, number, required): The model year of the vehicle.
* **Accident Date** (`accident_date`, date, required): The day the accident happened.
* **Accident Time** (`accident_time`, time, required): The time the accident happened.
* **Location** (`location`, text, required): Where the accident occurred, including street or road name and landmarks.
* **Accident Description** (`accident_description`, text, required): A step-by-step account of what happened, including road and weather conditions.
* **Injuries** (`injury_details`, text, required): Any injuries sustained; enter None if there were none.
* **Witnesses** (`witness_details`, text, optional): Names and contact information of any witnesses; leave blank if none.
* **Vehicle Damage** (`vehicle_damage`, text, optional): Description of damage to each vehicle and its severity.
* **Police Report Number** (`police_report_number`, text, optional): The report number assigned by law enforcement, if one was issued.
* **Officer Issuing Report** (`officer_issuing_report`, text, required): The name of the officer who issued the police report.
* **Report Date** (`report_date`, date, required): The date this report was completed.
* **Report Time** (`report_time`, time, required): The time this report was completed.
* **Assigned Officer** (`assigned_officer`, text, required): The officer assigned to this accident.
* **Officer Signature** (`officer_signature`, text, required): The officer's full name typed as an electronic signature.
* **Officer Title** (`officer_title`, text, required): The officer's rank or title.
* **Report Status** (`report_status`, select one, required): Whether this report is Completed, Incomplete, or Pending Review.
* **Vehicle Owner** (`vehicle_owner`, text, required): The name of the registered owner.
* **Owner Address** (`owner_address`, text, required): The registered owner's street address.
* **Vehicle Make** (`vehicle_make`, text, required): The vehicle's make, for example Toyota.
* **Vehicle Model** (`vehicle_model`, text, required): The vehicle's model, for example Corolla.

## Before publishing
This form collects personal data — names, addresses, vehicle registration numbers, and injury information — so decide who can see responses before you publish it. Do not host it on a public URL; use an invite-only link so only the parties involved can submit and view reports. Store responses securely and limit access to staff who process accident claims or records. A completed form is a factual record only: do not present it as an official police report, a legal document, or insurance coverage, and advise users to contact their insurer and local authorities for those purposes.

## Tips
* Fill in the accident details as soon as possible, while the events are still clear.
* Be specific about the location and the sequence of events — it makes the report far more useful.
* Take photos of the scene and damage to attach alongside this form.
* If anyone is injured, call emergency services before doing anything else.
