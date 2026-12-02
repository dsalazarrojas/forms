# Platelet-Rich Plasma (PRP) Treatment Consent Form - Help Guide

## Purpose

This form records a patient's informed consent before receiving a platelet-rich plasma (PRP) treatment, in which a sample of the patient's own blood is processed and injected into a treatment area such as a knee, scalp, or face. It is completed by the patient at the clinic before the procedure so the provider has written confirmation of who is treating them, where, and that the patient understands the basics of the procedure. It collects your identity and contact details, the treatment area, the provider and clinic location, any relevant allergies, and the signed date.

## How To Complete This Form

1. Enter your **Patient Full Name** exactly as it appears on your identification.
2. Provide your **Phone Number and Email** for appointment confirmation and follow-up.
3. Describe the **Treatment Area(s)** - the body part being treated with PRP.
4. Enter the **Consent Date** (and **Consent Time** if the clinic asks).
5. Select the **Provider Performing the Treatment** from the list.
6. Select the **Treatment Location** clinic.
7. Read **About PRP Treatment** so you understand what the procedure involves before signing.
8. In **Allergies**, select every allergy that applies to you, or "I have no known relevant allergies."
9. Read the **Consent Acknowledgment** - it summarizes what your signature confirms about side effects and results.

## Field-by-Field Explanation

* **Patient Full Name** (`consent_form`, text, required): Your full legal name as it appears on identification.
* **Phone Number and Email** (`patient_info`, text, required): Contact details for appointment confirmation and follow-up.
* **Treatment Area(s)** (`treatment_info`, text, required): The part of the body being treated with PRP (for example, knee, scalp, or face).
* **Consent Date** (`consent_date`, date, required): The date you sign this consent.
* **Consent Time** (`consent_time`, time, optional): The time you signed, if a precise record is requested.
* **Provider Performing the Treatment** (`treatment_provider`, select_one, required): The doctor or nurse who will perform your PRP treatment.
* **Treatment Location** (`treatment_location`, select_one, required): The clinic where your treatment will take place.
* **About PRP Treatment** (`medical_history`, note): Explains how PRP works and reminds you to ask your provider about benefits and risks for your case.
* **Allergies** (`allergies`, select_multiple, required): Any relevant allergies - local anesthetic such as lidocaine, latex, adhesives or bandages - or confirm you have no known relevant allergies.
* **Consent Acknowledgment** (`medical_notes`, note): Summarizes what signing confirms: PRP uses your own blood; temporary pain, swelling, or bruising are common; infection is a rare risk; results vary and are not guaranteed.

## Before Publishing

* Discuss the procedure, expected benefits, alternatives, and risks directly with your provider before signing - this form records consent but does not replace that conversation and is not medical advice.
* Tell the clinic if you take blood thinners or have a bleeding or blood disorder before treatment; use the contact details you provide so they can reach you if screening questions come up.
* PRP outcomes vary between patients and no specific result is promised by signing this form; ask the clinic about typical costs and whether insurance covers PRP for your condition.
* If you develop fever, spreading redness, or severe pain after the procedure, contact the clinic immediately - the acknowledgment you sign includes following their aftercare instructions.
