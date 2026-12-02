# Herpes Blood Test Request Form - Help Guide

## Purpose
This form requests a laboratory blood test for herpes simplex virus (HSV) antibodies at a clinic or partner lab. It is used by patients, or staff on a patient's behalf, to provide identification, the specific test requested, and scheduling preferences so the collection can be arranged. All testing decisions and result interpretation remain with the ordering clinician and the laboratory.

## How To Complete This Form
Enter your full legal name, date of birth, phone, and optional email so the lab can match your record and contact you. Indicate the ordering provider if you have one, or write Self-request, then select the test and the reason for testing, adding a symptom onset date if relevant. Choose your preferred collection date, time, and site, select your payment method, and answer the consent question before adding any additional notes and submitting.

## Field-by-Field Explanation
* **Patient Full Name** (`patient_full_name`, text, required): Legal name for lab identification.
* **Date of Birth** (`patient_date_of_birth`, date, required): YYYY-MM-DD. Used to match lab records.
* **Phone Number** (`patient_phone`, text, required): Best number for scheduling and follow-up.
* **Email Address** (`patient_email`, email, optional): Optional for electronic follow-up. Check spelling if provided.
* **Ordering Provider or Clinic** (`ordering_provider`, text, optional): Clinician or clinic if referred; otherwise write Self-request.
* **Test Requested** (`test_requested`, select_one, required): HSV-1 IgG, HSV-2 IgG, combined panel, or Unsure if you need clinician guidance.
* **Reason for Testing** (`reason_for_testing`, select_one, required): Current Symptoms, Recent Possible Exposure, Routine Screening, Prenatal Screening, Follow-Up, or Other.
* **Symptom Onset Date** (`symptom_onset_date`, date, optional): Date symptoms began, if applicable.
* **Preferred Collection Date** (`preferred_collection_date`, date, required): Your first-choice date for blood draw.
* **Preferred Collection Time** (`preferred_collection_time`, time, optional): Preferred time; actual slot assigned by the lab.
* **Preferred Collection Site** (`collection_location`, select_one, required): Primary Clinic Lab, Partner Laboratory, or Other specified in notes.
* **Payment Method** (`insurance_or_payment`, select_one, required): Insurance, Self-Pay, or need for financial information.
* **Consent Acknowledgment** (`consent_acknowledgment`, select_one, required): Confirms you understand this is a test request and not a diagnosis. If you need more information, staff will follow up before collection.
* **Additional Notes** (`additional_notes`, text, optional): Medications, fasting, accessibility needs, or questions.

## Tips
* If you are unsure which HSV test is appropriate, choose Unsure and wait for clinician guidance rather than guessing.
* Bring your ID and insurance card to the collection appointment even after submitting this form.
* Do not include sensitive identifiers such as full Social Security or card numbers in this form; share those only through secure clinic channels.

## Before publishing
This is an administrative request for laboratory testing, not a medical diagnosis, treatment recommendation, or guarantee of results. Customize the test options, collection sites, and payment options to exactly what your clinic and laboratory offer, and verify that staff review every request before collection. Do not present this form as providing medical advice or test interpretation — results must be communicated and interpreted by a qualified clinician in accordance with local laboratory and privacy requirements. Store submissions with restricted access and a defined retention period because they contain health-related and contact data; this template alone does not make you HIPAA-compliant and you should not claim such compliance. Include your privacy notice, consent process, and instructions for urgent symptoms that should not wait for routine testing. For patients with possible recent exposure, note the window period for antibody tests in your patient education materials outside this form.
