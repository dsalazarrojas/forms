# Healthcare Provider Review Form - Help Guide
## Purpose
This form is for patients to rate the care and service they received during a visit with a doctor or other healthcare provider. The practice uses the feedback to understand what patients value and where the experience can improve. It collects satisfaction ratings, comments, and optional contact details for follow-up — it is not a medical questionnaire or a way to report a clinical concern.
## How To Complete This Form
1. Tell us which provider and location you are reviewing, and the date of your visit.
2. Rate the care, communication, wait time, and how likely you are to recommend the provider.
3. Add any comments or suggestions about what went well and what could improve.
4. Enter your name and contact details only if you want a follow-up — these are optional.
5. Confirm that your review may be shared with the practice, enter today's date, and submit.

## Field-by-Field Explanation

* **Provider Name** (`provider_name`, text, required): Enter the doctor or practitioner you saw.
* **Practice Location** (`practice_location`, text, optional): Enter the clinic or office location, if the practice has more than one.
* **Visit Date** (`visit_date`, date, required): Enter when your visit happened.
* **Overall Quality of Care** (`quality_of_care`, select_one, required): Rate the care you received: Excellent, Good, Fair, or Poor.
* **Communication With Provider** (`communication_rating`, select_one, required): Rate how well the provider explained things and listened.
* **Wait Time** (`wait_time_rating`, select_one, optional): Rate how you felt about the wait.
* **How Likely Are You to Recommend This Provider?** (`recommend_likelihood`, select_one, required): Choose the option that matches your overall experience.
* **Comments or Suggestions** (`feedback_comments`, text, optional): Share what went well and what the practice could improve.
* **Patient Name** (`patient_name`, text, optional): Leave blank to stay anonymous.
* **Patient Email** (`patient_email`, email, optional): Enter only if you would like the office to reply.
* **Patient Phone** (`patient_phone`, text, optional): Enter only if you prefer a phone follow-up.
* **I agree my review may be shared with the practice for quality improvement** (`consent_share_review`, select_one, required): Select "Yes" to allow the practice to use your feedback.
* **Date of Review** (`review_date`, date, required): Enter today's date.

## Before publishing
This form can collect personal details (name, email, phone) that may identify a patient, so confirm with your practice's privacy or compliance contact that collecting these responses is consistent with HIPAA and your state's health privacy rules, and store submissions securely with restricted access. Make clear to reviewers that this is a satisfaction survey and not a substitute for medical advice or for reporting a medical concern, and provide a separate channel for patients with clinical questions or complaints. If you plan to post reviews publicly or use them in marketing, establish a consent and verification process for that before publishing. Also decide in advance who will read the responses and how the practice will act on feedback, so the reviews are actually used for quality improvement.
