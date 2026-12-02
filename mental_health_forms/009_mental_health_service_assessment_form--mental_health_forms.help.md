# Mental Health Service Needs Assessment - Help Guide

## Purpose
This form is for mental health professionals to record a structured needs assessment for a client at intake or when services change. It captures the client's identity, current presenting concerns, overall mental status, recommended services, and the frequency and duration of treatment planned. It also records treatment goals, service history, and the follow-up plan so the care team can track the assessment outcome and reassess progress.

## How To Complete This Form
1. Enter the client's name and reference number, along with your name and role, and the assessment date.
2. Summarize the client's current concerns in the Presenting Concerns field.
3. Select the descriptor that best matches the client's overall mental status.
4. Select the services you recommend and how often and how long the client should receive them.
5. Record the treatment goals you agree on, plus any relevant service history and support system.
6. Finish with the reassessment frequency, follow-up plan, and any additional clinician notes.

## Field-by-Field Explanation
* **Client Name** (`client_name`, `text`, required): Full name of the client being assessed.
* **Client Reference Number** (`client_reference`, `text`, required): The client's unique reference or ID used by your organization.
* **Assessor Name** (`assessor_name`, `text`, required): Name of the professional completing this assessment.
* **Assessor Role** (`assessor_role`, `text`, required): Your role or license type, such as psychologist, social worker, or counselor.
* **Assessment Date** (`assessment_date`, `date`, required): The date the assessment is completed.
* **Presenting Concerns** (`presenting_concerns`, `text`, required): A summary of the client's current concerns, symptoms, or reasons for seeking services.
* **Overall Mental Status** (`mental_status`, `select_one`, required): The descriptor that best reflects the client's current presentation.
* **Recommended Services** (`recommended_services`, `select_multiple`, required): All services recommended for this client.
* **Service Frequency** (`service_frequency`, `select_one`, required): How often the client should receive services.
* **Expected Service Duration** (`service_duration`, `select_one`, required): The expected length of the treatment period.
* **Treatment Goals** (`treatment_goals`, `text`, required): The goals the client and clinician agree on for treatment.
* **Service History** (`service_history`, `text`, optional): Any relevant prior mental health services the client has received.
* **Support System** (`support_system`, `text`, optional): Family, community, or other supports available to the client.
* **Reassessment Frequency** (`assessment_frequency`, `select_one`, optional): How often the client's progress should be reassessed.
* **Follow-Up Plan** (`follow_up_plan`, `text`, optional): The planned next steps after this assessment.
* **Clinician Notes** (`clinician_notes`, `text`, optional): Additional observations or recommendations not captured above.

## Before publishing
- This is a record-keeping and care-coordination tool, not a diagnostic instrument. It does not diagnose, and it does not prove or certify any treatment plan or level of care. Only qualified professionals should make clinical decisions from it.
- If this form collects health information, you are likely subject to privacy and data-protection rules that apply in your jurisdiction (such as HIPAA in the United States). Confirm the form, its storage, and its access controls meet those requirements before collecting client data, and never ask for or store more identifying detail than you need.
- Make sure the person completing the form understands that responses may be shared with the care team. Keep clinician notes separate from anything shared directly with the client if your workflow requires it.
- Do not present the form as offering emergency mental health support. If a client is in crisis, route them to emergency services or a crisis line instead of relying on this form.
- Decide who may submit and who may view responses before going live, and review completed assessments promptly.
