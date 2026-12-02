# University Housing and Accommodation Questionnaire - Help Guide

## Purpose

This questionnaire lets the university housing office understand where students live while enrolled, so it can plan residence capacity, spot common housing problems, and target support where it is needed. It is completed by currently enrolled students, whether they live in university halls, private rented housing, or with family. It collects your current housing status, the details of your primary accommodation, any address you have moved from in the last 12 months, and a second address if you regularly keep one.

## How To Complete This Form

1. Enter your name, student ID (if you know it), and university email.
2. Choose your current housing status and describe your primary accommodation: type, street address, postal code, city or town, and country.
3. If you moved within the last 12 months, fill in the previous-address questions; otherwise skip them.
4. If you keep a second address (for example, term-time plus family home), fill in that section too.
5. Use the final comment box for anything else the housing office should know.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Your name as registered with the university, so responses can be matched to housing records if needed.
* **Student ID Number** (`student_id`, text, optional): Your university student ID. Helpful but not essential.
* **University Email Address** (`university_email`, email, required): Used only to follow up on your responses.
* **Current Housing Status** (`current_housing_status`, select_one, required): The broad category of where you live right now, such as halls, private rented, or with family.
* **Primary Accommodation Type** (`accommodation_type`, select_one, required): What kind of building or arrangement your main home is.
* **Street Address** (`accommodation_address`, text, required): Street name and number of your main home.
* **Postal Code** (`accommodation_postal_code`, text, required): Type it exactly as written — UK postcodes mix letters and numbers.
* **City or Town** (`accommodation_city`, text, required): Where your main home is.
* **Country** (`accommodation_country`, select_one, required): England, Wales, Scotland, Ireland, France, or Other.
* **Contact Phone at This Address** (`accommodation_phone`, text, optional): A number that reaches you there, with country code.
* **Landlord or Provider Email** (`accommodation_provider_email`, email, optional): For your landlord, residence office, or hosting service, if you have one.
* **Previous Address Section** (`accommodation_note`, note): A divider explaining when to answer the previous-address questions.
* **Describe Your Accommodation If You Selected Other** (`accommodation_other`, text, optional): A short description if none of the listed types fit your primary accommodation.
* **Previous Accommodation Type** (`previous_accommodation_type`, select_one, optional): What kind of place you lived in before your current home.
* **Previous Street Address / Postal Code / City or Town / Country**: Where you lived before. Leave blank if you have not moved in the last 12 months.
* **Dates You Lived at Your Previous Address** (`previous_accommodation_dates`, text, optional): Approximate dates are fine.
* **Why You Left Your Previous Address** (`previous_accommodation_reason_for_leaving`, text, optional): Helps the office understand common move-out reasons.
* **Second Address Section** (`second_address_section_note`, note): A divider explaining this section is only for students who keep two regular addresses.
* **Anything Else About Your Previous Accommodation** (`previous_accommodation_comments`, text, optional): Extra context about that address.
* **Second Address Type / Street / Postal Code / City or Town / Country**: Details of your second address, if you have one.
* **Months Per Year at Your Second Address** (`second_address_months_per_year`, text, optional): Roughly how much time you spend there.
* **Anything Else About Your Housing Situation** (`additional_housing_comments`, text, optional): Anything else the housing office should know.

## Before Publishing

* Decide and state whether responses are linked to student records or analysed in aggregate, and tell students who can see their answers — this questionnaire collects addresses and contact details, so review your data-handling notice before launch.
* Check the country list matches where your students actually live; if most are local, consider trimming it or relying on "Other" plus the description field.
* The postal code fields are text on purpose (UK postcodes contain letters) — confirm any downstream export or spreadsheet handles them as text, not numbers.
* This form records what students report; it does not verify addresses or tenancy status. If you need proof, request tenancy agreements separately rather than implying this form validates anything.
* If the housing office will act on individual responses (for example, contacting students in unsuitable housing), say so on the form so students are not surprised by follow-up.
