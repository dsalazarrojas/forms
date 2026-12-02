# Neurosomatic Breath Client Evaluation Form - Help Guide

## Purpose
Practitioners at the neurosomatic breathwork studio use this form to evaluate each client before and after guided breathing sessions. It records the client's background and voluntary health summary, current respiratory symptoms, breathing habits, any devices or medications in play, and how the client responded to the session. The practitioner adds observations from the session, recommended next steps, and a preferred follow-up cadence. Both parties sign so there is a clear record of what was disclosed and agreed at each evaluation.

## How To Complete This Form
The client fills in their background, health summary, symptoms, daily breathing habits, devices, and medication questions, then types their name to acknowledge the form. The practitioner completes the observation, measurement, outcome, and recommendation fields during or right after the session. Required fields are marked on the form: current respiratory symptoms, observed breathing patterns, respiratory devices, signatures, date, time, and practitioner details. Everything else is optional — but the more accurate the health summary, the safer and more tailored the sessions can be.

## Field-by-Field Explanation

* **Client Background**
	+ (`general_information`, text, optional): Briefly cover your experience with breathwork or body-based practices and what brought you to the studio.
* **Health History Summary**
	+ (`medical_history`, text, optional): Voluntarily list conditions, injuries, medications, allergies, or past reactions to breathing exercises we should know about to keep sessions safe.
* **Current Respiratory Symptoms** *(required)*
	+ (`symptoms`, select_one, required): Select the one option that best describes your breathing today: No Respiratory Symptoms, Occasional Cough, Persistent Cough, or Shortness Of Breath At Rest.
* **Breathing Patterns Observed In Session** *(required)*
	+ (`breath_patterns`, select_multiple, required): Practitioner use - select every pattern observed during today's session:
		- Nasal Breathing
		- Mouth Breathing
		- Shallow Upper-Chest Breathing
		- Deep Diaphragmatic Breathing
* **Oxygen Saturation Reading (%)**
	+ (`oxygen_saturation`, number, optional): Practitioner use - record the pulse oximeter percentage if one was used today (typically 95–100). Leave blank otherwise.
* **Peak Flow Reading (L/min)**
	+ (`peak_flow_rates`, number, optional): Practitioner use - record only if a peak flow meter was used today.
* **Measured Lung Volume (Liters)**
	+ (`flow_volumes`, number, optional): Practitioner use - record only if calibrated measuring equipment was used.
* **Recent Lung Function Test Result**
	+ (`lung_function_tests`, select_one, optional): If the client has had a medically ordered lung function test, select Normal, Abnormal, or Not Tested when unknown.
* **Typical Daily Breathing Habits**
	+ (`breathing_patterns`, select_multiple, optional): Select every habit the client reports noticing in daily life:
		- Mouth Breathing During Sleep
		- Frequent Sighing
		- Breath Holding Under Stress
		- Waking Up Short Of Breath
		- None Of These
* **Respiratory Devices Used** *(required)*
	+ (`oxygen_flow_devices_used`, select_multiple, required): Select every device the client regularly uses: None, Inhaler, CPAP Machine, Oxygen Concentrator, or Pulse Oximeter At Home.
* **Currently Taking Medications?**
	+ (`medication_history`, select_one, optional): Answer Yes, No, or Prefer Not To Answer about current prescription or over-the-counter medications; details go in the Health History Summary.
* **Known Medication Allergies?**
	+ (`medication_allergies`, select_one, optional): Select Yes, No, or Not Sure. If yes, list them in the Health History Summary.
* **Medication Sensitivities?**
	+ (`medication_sensitivities`, select_one, optional): Select whether the client reports sensitivities or adverse reactions to medications: Yes, No, or Not Sure.
* **Past Reactions To Breathing Exercises?**
	+ (`medication_interactions`, select_one, optional): Record any strong reactions during breathwork such as dizziness, tingling, or panic: No Reactions, Dizziness Or Tingling, Anxiety Or Panic, Multiple Reactions, or Never Tried Breathwork Before.
* **Other Medical Conditions Disclosed?**
	+ (`other_medical_conditions`, select_one, optional): Select Yes, No, or Prefer Not To Answer about conditions beyond those already listed; describe them in the Health History Summary.
* **Outcomes Reported After Session**
	+ (`patient_outcomes`, select_multiple, optional): Practitioner use - select every reported outcome: Reduced Stress, Easier Breathing, Improved Sleep That Night, Emotional Release, or No Noticeable Change.
* **Preferred Follow-Up Frequency**
	+ (`follow_up_schedules`, select_one, optional): Select the session cadence going forward: Weekly, Every Two Weeks, Monthly, As Needed, or No Further Sessions.
* **Recommended Next Steps**
	+ (`treatment_plans`, select_multiple, optional): Practitioner use - select every recommendation made today: Continue Current Program, Add Daily Breathing Homework, Try A Different Session Format, or Consult A Physician Before Continuing.
* **Confidentiality Notice**
	+ (`client_comments`, note, optional): A notice displayed on the form explaining that answers are stored securely, seen only by your practitioner and studio management, and never shared without written permission except where the law requires it.
* **Client Acknowledgment** *(required)*
	+ (`client_signature`, text, required): Type your full legal name to confirm the information above is accurate to the best of your knowledge.
* **Practitioner Signature** *(required)*
	+ (`staff_signature`, text, required): Practitioner use - type your name to confirm you reviewed this evaluation with the client.
* **Evaluation Date** *(required)*
	+ (`date`, date, required): Enter the date this evaluation took place.
* **Evaluation Time** *(required)*
	+ (`time`, time, required): Enter the approximate start time of the session.
* **Practitioner Name** *(required)*
	+ (`staff_name`, text, required): Enter the full name of the practitioner conducting this evaluation.
* **Practitioner Title Or Certification** *(required)*
	+ (`staff_title`, text, required): Enter your role or certification level, for example Certified Breathwork Facilitator.

## Tips
- Clients: answer honestly rather than perfectly — an incomplete health summary is the biggest safety risk in breathwork.
- Practitioners: complete the observation and outcome fields within an hour of the session while impressions are fresh.
- If a client selects Shortness Of Breath At Rest or reports concerning conditions, discuss consulting a physician before continuing.

## Before Publishing
Breathwork is a wellness practice: this form is not a medical examination, it does not diagnose or treat any condition, and nothing in it should be presented as clinical care or a substitute for advice from a physician or other licensed provider. Keep the Consult-A-Physician pathway in the recommendations field active, and brief staff to encourage clients who are pregnant or have cardiovascular, respiratory, or psychiatric diagnoses to get medical clearance first. Because the form collects health information, confirm with legal counsel how submissions must be stored, retained, and protected under the privacy laws that apply to your jurisdiction before publishing — do not claim HIPAA or GDPR compliance unless counsel has verified it. Finally, make sure practitioner titles shown on the form reflect actual certifications, and never present facilitators as licensed medical professionals unless they hold such licenses.
