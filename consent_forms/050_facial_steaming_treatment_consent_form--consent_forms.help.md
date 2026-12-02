# Facial Steaming Treatment Consent Form - Help Guide

## Purpose
This form records a client's informed consent before a facial steaming treatment at a salon or spa. It is completed by the client and the therapist together: the client provides contact and health-relevant details, confirms they understand the risks, and chooses whether to consent; the therapist confirms their name and signs alongside the client. It collects the client's name, phone, email, date of birth, skin conditions, any previous reaction to steaming, conditions the therapist should know about, the treatment date, risk acknowledgment, consent decision, and both signatures.

## How To Complete This Form
To complete this form, follow these steps:

1. The client enters **Client Name**, **Client Phone**, and optionally **Client Email** and **Date of Birth**.
2. The client lists any **Skin Conditions or Concerns** and answers whether they have had a **Previous Reaction to Steaming**.
3. The client selects any **Conditions to Inform the Therapist About** from the list (choosing "None of the Above" if none apply).
4. Set the **Treatment Date**.
5. The client confirms **Risks and Side Effects Acknowledged** and makes a **Consent Decision**.
6. The therapist enters their **Therapist Name**, then both the client and the therapist sign (**Client Signature** and **Therapist Signature**). The form should not be submitted until both signatures are present.

## Field-by-Field Explanation
* **Client Name** (`client_name`, `text`, required: true): Full name of the client receiving the treatment.
* **Client Phone** (`client_phone`, `text`, required: true): Phone number where the salon can contact the client.
* **Client Email** (`client_email`, `email`, required: false): Email for confirmations or records, if used.
* **Date of Birth** (`date_of_birth`, `date`, required: true): Used to confirm identity and assess suitability.
* **Skin Conditions or Concerns** (`skin_concerns`, `text`, required: false): Allergies, sensitivities, or conditions the therapist should know about.
* **Previous Reaction to Steaming?** (`previous_reactions`, `select_one`, required: true): Whether the client has had a negative reaction to facial steaming or similar treatments before.
* **Conditions to Inform the Therapist About** (`contraindications`, `select_multiple`, required: true): Health conditions such as pregnancy, rosacea, asthma, or broken skin that affect whether the treatment is safe.
* **Treatment Date** (`treatment_date`, `date`, required: true): The date the treatment will take place.
* **Risks and Side Effects Acknowledged** (`risks_acknowledged`, `select_one`, required: true): Confirmation that the therapist explained the possible risks and side effects.
* **Consent Decision** (`consent_decision`, `select_one`, required: true): Whether the client consents to the facial steaming treatment.
* **Therapist Name** (`therapist_name`, `text`, required: true): The therapist performing or supervising the treatment.
* **Client Signature** (`client_signature`, `text`, required: true): The client's signature confirming the details and their consent.
* **Therapist Signature** (`therapist_signature`, `text`, required: true): The therapist's signature confirming the treatment was explained and the record is complete.

## Before Publishing
- This form is a record of consent, not a medical screening or a guarantee that the treatment is safe for a particular client. The therapist must still assess suitability before every treatment and decline or adjust the treatment if a listed condition makes it unsafe.
- Consent forms can contain health information, so treat submissions as sensitive client records: restrict access to staff who need it, store them securely, and follow the salon's retention and privacy rules.
- Make **Client Name**, **Date of Birth**, **Previous Reaction to Steaming?**, **Conditions to Inform the Therapist About**, **Risks and Side Effects Acknowledged**, **Consent Decision**, and both signature fields required in your publishing settings so the consent record is complete.
- Do not claim this form replaces a medical opinion, and do not use it to imply the treatment is suitable for clients with the listed conditions. The contraindication list is there to inform the therapist, not to authorize treatment.
