# Salon Client Health Check-In - Help Guide

## Purpose
Clients complete this short check-in before their salon or spa appointment so your service provider has current health information on file. It records how you are feeling today, plus allergies, medications, past product reactions, and any conditions that could affect treatments like coloring, waxing, or chemical services. It also captures an emergency contact, so the right person can be reached if something happens during your visit.

## How To Complete This Form
1. Enter your full name exactly as it appears on your booking.
2. Select how you are feeling today.
3. List any medical history relevant to salon services, or write "None".
4. List allergies - especially to dyes, latex, acetone, or fragrance - or write "None".
5. List current medications that could interact with treatments, or write "None".
6. Describe any past reaction to hair color, wax, acrylics, or skincare products.
7. Answer whether there is a condition we should know about, and add details if you are comfortable sharing them.
8. Give the name and phone number of your emergency contact, and optionally your relationship to them.

## Field-by-Field Explanation
* **Full Name** (`client_name`, text, required): Your name as it appears on your appointment booking.
* **How Are You Feeling Today?** (`client_state`, select one, required): Great, Good, Fair, or Unwell - helps your stylist adjust the service if needed.
* **Relevant Medical History** (`medical_history`, text, optional): Skin conditions, recent surgery, pregnancy, or circulatory issues that could affect your service.
* **Allergies** (`allergies`, text, optional): Product and chemical allergies such as hair dye, latex, acetone, or fragrance, plus any others.
* **Current Medications** (`current_medications`, text, optional): Blood thinners, isotretinoin, topical retinoids, and similar medications that matter for salon treatments.
* **Past Product or Treatment Reactions** (`product_reactions`, text, optional): Any earlier reaction to color, wax, acrylics, or skincare products and its suspected cause.
* **Do You Have a Condition We Should Know About?** (`medical_condition`, select one, optional): Yes, No, or Prefer not to say.
* **Condition Details** (`medical_condition_description`, text, optional): A brief description of the condition and what we should do differently during your visit.
* **Emergency Contact Name** (`emergency_contact_person`, text, required): Who we should call in an emergency during your appointment.
* **Emergency Contact Phone** (`emergency_contact_number`, text, required): A daytime number your emergency contact answers.
* **Relationship To You** (`emergency_contact_relationship`, text, optional): Partner, parent, friend, colleague, and so on.

## Before publishing
- Store submissions confidentially and limit access to staff who need it; health answers are sensitive personal data in most jurisdictions, so state your retention period and never use them for marketing.
- This form supports safer service planning; it is not a medical screening and staff should not diagnose or advise on medications. Route health questions to the client's doctor.
- For color and chemical services, pair this form with your patch-test policy (for example, a required test 48 hours before first-time color) rather than relying on self-reported allergy answers alone.
- Ask returning clients to re-confirm annually or whenever their health information changes, and say so on the page where you embed this form.
