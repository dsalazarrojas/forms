# Medical Equipment Use Authorization Form - Help Guide

## Purpose

This form authorizes the use of a specific piece of medical equipment at a named location for a defined period. Patients, caregivers, or healthcare providers submit it to the facility or equipment coordinator responsible for approving medical device use, so staff know what is being used, where, how often, and who supervises it. It records the equipment's type and model, usage details and dates, the staff involved, and the authorizing person's signature.

## How To Complete This Form

1. Select the **Medical Equipment Type** category that fits the device.
2. Enter the make and model in **Name of Medical Equipment**.
3. Describe what it does in **Description**.
4. Give the **Location Where Equipment Will Be Used** - room, facility, or address.
5. Choose the **Usage Frequency** that matches your expected use.
6. Select all **Medical Staff Involvement** categories who will supervise or assist.
7. Enter the **Usage Start Date** and **Usage End Date** for the authorization period.
8. Type your full name in **Signature** as your electronic signature.
9. Select your role under **Authorizing Person's Role** (patient, caregiver or family member, or healthcare provider).
10. Add anything the reviewing team should know in **Comments** (optional).

## Field-by-Field Explanation

* **Medical Equipment Type** (`medical_equipment_type`, select_one, required): Category of the device - Cardiac, Respiratory, General, Monitoring, or Other.
* **Name of Medical Equipment** (`name_of_medical_equipment`, text, required): Make and model of the equipment being authorized.
* **Description** (`equipment_description`, text, required): What the equipment does and what it will be used for.
* **Location Where Equipment Will Be Used** (`usage_location`, text, required): Room, facility, or address where the equipment will be kept and used.
* **Usage Frequency** (`usage_frequency`, select_one, required): Expected frequency of use during the authorization period.
* **Medical Staff Involvement** (`medical_staff_involvement`, select_multiple, required): Every type of staff who will supervise or assist - Doctor, Nurse, or Other trained staff.
* **Usage Start Date** (`usage_start_date`, date, required): First day the equipment may be used under this authorization.
* **Usage End Date** (`usage_end_date`, date, required): Last day the equipment may be used; submit a new form to extend.
* **Signature** (`signature`, text, required): Typed full name acting as the electronic signature of the authorizing person.
* **Authorizing Person's Role** (`authorized_person`, select_one, required): Role of the person authorizing use - Patient, Caregiver or family member, or Healthcare provider.
* **Comments** (`comments`, text, optional): Training needs, storage limits, power requirements, or other notes for the reviewing team.

## Before Publishing

* Make sure a doctor or other qualified clinician has actually prescribed or recommended this equipment before submitting - this form records an internal authorization and does not replace a prescription, insurance approval, or supplier order.
* Confirm everyone listed under staff involvement has been trained on the device; ask the supplier for a demonstration if anyone has not used this model before.
* Follow the manufacturer's instructions for setup, cleaning, and maintenance, and note any special storage or power needs in Comments so the site can prepare.
* Check the Usage End Date before relying on continued access - using the equipment after the end date without a renewed authorization may not be covered by your facility or insurer.
