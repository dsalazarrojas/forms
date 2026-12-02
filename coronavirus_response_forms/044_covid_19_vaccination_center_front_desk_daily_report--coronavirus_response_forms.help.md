# COVID-19 Vaccination Center Front Desk Daily Report - Help Guide
## Purpose
This form is completed at the end of each shift by front desk staff at a COVID-19 vaccination center to summarize the day's operations. It records the report date, center details, and shift information, then captures daily metrics such as appointments scheduled and completed, walk-ins, patients registered, doses administered by type (first, second, and booster), no-shows, cancellations, and reschedules. It also captures vaccine inventory, staffing, equipment issues, patient complaints and compliments, adverse-event counts, and any special incidents, so the center can track capacity, surface problems early, and plan the next day.

## How To Complete This Form
To complete this form, follow these steps:

1. **Date**: Enter the date of the report using the date field. This is the date when you're submitting the report.
2. **Vaccination Center Details**: Enter the name of your vaccination center, its address, city, state, and ZIP code. This helps us track the center's performance and provide accurate information to the public.
3. **Shift Information**: Select the type of shift you worked (Morning, Afternoon, Evening, or Full Day) and enter the start and end times of your shift.
4. **Appointments and Vaccinations**: Report the number of appointments scheduled, patients registered, informed about the vaccine, and vaccinated. This helps us track the center's capacity and vaccine distribution.
5. **Equipment and Staffing**: Report any equipment issues, staffing levels, and vaccine inventory status. This helps us identify potential problems and improve resource allocation.
6. **Patient Interactions**: Report any patient complaints, compliments, and adverse events. This helps us understand patient satisfaction and potential issues.
7. **Additional Notes**: Enter any additional information or comments you'd like to share with the team.
8. **Supervisor Name and Signature**: If you have a supervisor or manager, please enter their name and sign the form with the current date.

## Field-by-Field Explanation
- **Report Date**: (`report_date`, date, required): Enter the date when submitting the report.
- **Vaccination Center Name**: (`vaccination_center_name`, text, required): Enter the name of your vaccination center.
- **Center Address**: (`center_address`, text, required): Enter the street address of your vaccination center.
- **City**: (`center_city`, text, required): Enter the city where your vaccination center is located.
- **State**: (`center_state`, text, required): Enter the state where your vaccination center is located.
- **ZIP Code**: (`center_zip`, text, required): Enter the ZIP code of your vaccination center.
- **Center Phone**: (`center_phone`, text, required): Enter the contact number of your vaccination center.
- **Front Desk Staff Name**: (`reporter_name`, text, required): Enter your name as the front desk staff member completing this form.
- **Staff Title**: (`reporter_title`, text, required): Enter your job title or position.
- **Shift Type**: (`shift_type`, select_one, required): Select the type of shift you worked (Morning, Afternoon, Evening, or Full Day).
- **Shift Start Time**: (`shift_start_time`, time, required): Enter the start time of your shift.
- **Shift End Time**: (`shift_end_time`, time, required): Enter the end time of your shift.
- **Total Appointments Scheduled**: (`total_appointments_scheduled`, number, required): Report the number of appointments scheduled for the day.
- **Total Walk-in Patients**: (`total_walk_ins`, number, required): Report the number of walk-in patients during your shift.
- **Total Patients Registered**: (`total_patients_registered`, number, required): Report the total number of patients registered during your shift.
- **Number of People Informed About Vaccine**: (`patients_informed_about_vaccine`, number, required): Report the number of people informed about the vaccine during your shift.
- **Number of Patients Vaccinated**: (`patients_vaccinated`, number, required): Report the number of patients vaccinated during your shift.
- **First Doses Administered**: (`first_doses_administered`, number, required): Report the number of first doses administered during your shift.
- **Second Doses Administered**: (`second_doses_administered`, number, required): Report the number of second doses administered during your shift.
- **Booster Doses Administered**: (`booster_doses_administered`, number, required): Report the number of booster doses administered during your shift.
- **No-Shows**: (`no_shows`, number, required): Report the number of no-show appointments during your shift.
- **Cancellations**: (`cancellations`, number, required): Report the number of cancellations during your shift.
- **Rescheduled Appointments**: (`rescheduled_appointments`, number, required): Report the number of rescheduled appointments during your shift.
- **Vaccine Types Available Today**: (`vaccine_types_available`, select_multiple, required): Select the types of vaccines available for the day (Pfizer-BioNTech, Moderna, Johnson & Johnson, Novavax, Bivalent booster, Updated booster).
- **Vaccine Inventory Status**: (`vaccine_inventory_status`, select_one, required): Report the current vaccine inventory status (Adequate supply, Running low, Critical shortage, Out of stock).
- **Staffing Level**: (`staffing_level`, select_one, required): Report the current staffing level (Fully staffed, Adequately staffed, Short-staffed, Critically short-staffed).
- **Equipment Issues**: (`equipment_issues`, select_one, required): Report any equipment issues you encountered during your shift (No issues, Minor issues, Major issues, Critical issues).
- **Describe Equipment Issues**: (`equipment_issues_description`, text, optional): Enter a brief description of the equipment issues you reported.
- **Patient Complaints**: (`patient_complaints`, number, required): Report the number of patient complaints received during your shift.
- **Patient Compliments**: (`patient_compliments`, number, required): Report the number of patient compliments received during your shift.
- **Adverse Events Reported**: (`adverse_events_reported`, number, required): Report the number of adverse events reported during your shift.
- **Special Incidents**: (`special_incidents`, text, optional): Enter any special incidents that occurred during your shift.
- **Sign-up List Status**: (`sign_up_list_status`, select_one, required): Report the current sign-up list status (Open for bookings, Filling up quickly, Nearly full, Completely booked).
- **Next Day Capacity**: (`next_day_capacity`, select_one, required): Report the next day's capacity (Many slots available, Some slots available, Few slots available, No slots available).
- **Additional Notes**: (`additional_notes`, text, optional): Enter any additional comments or information you'd like to share with the team.
- **Supervisor Name**: (`supervisor_name`, text, optional): If you have a supervisor or manager, enter their name.
- **Signature Date**: (`staff_signature_date`, date, required): Enter the date you signed the form.

## Before Publishing
* **Internal operational log, not a medical record**: This report tracks center operations and counts; it is not a medical record for individual patients and should not be presented as one. Keep it separate from patient clinical files unless your health system requires otherwise.
* **Adverse-event reporting**: The "Number of Adverse Events Reported" field is a count. Adverse events themselves must be reported through the official channel your jurisdiction requires (for example VAERS in the United States) with the patient's identifying details and clinical context. Do not imply that submitting this daily report fulfills those reporting obligations.
* **Data accuracy and reconciliation**: Figures such as doses administered, first/second/booster doses, and no-shows should be consistent with each other and with the center's appointment system. Consider adding validation or a supervisor review step so the numbers reconcile before they are used for planning or public reporting.
* **Patient and staff privacy**: The report identifies the front desk staff member but should not contain patient names or protected health information. Remind staff to describe incidents and complaints without including patient identifiers.
* **Currency of vaccine options**: The vaccine-type list and inventory-status wording should be updated whenever vaccine brands or formulations change, so the daily report reflects what the center actually administers.
