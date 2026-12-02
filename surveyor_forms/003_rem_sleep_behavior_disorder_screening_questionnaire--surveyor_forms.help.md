# REM Sleep Behavior Disorder Screening Questionnaire - Help Guide

## Purpose
Use this questionnaire to screen for behaviors that may suggest REM sleep behavior disorder (RBD), in which a person acts out vivid dreams during REM sleep. It is completed by a patient or, when the patient cannot describe their own sleep, by a bed partner or caregiver, and it collects the dream themes, sounds, and movements seen during sleep along with their frequency and duration. A clinician uses the answers to decide whether a fuller evaluation or sleep study is warranted.

## How To Complete This Form
1. Answer about the patient's typical sleep over the past several months, not just one night.
2. For multi-choice questions, select every option that applies.
3. If a question does not apply at all, select "None of these" rather than leaving it blank.
4. Use the notes field for context such as medications, shift work, or when the behaviors started.

## Field-by-Field Explanation
* **Patient Name** (`patient_name`, text, required): Who the questionnaire describes.
* **Patient Age** (`patient_age`, number, required): Age, since RBD most often affects older adults.
* **Common Dream Themes** (`dream_content`, select_multiple, required): Recurring themes such as being chased or attacked.
* **Sounds During Sleep** (`vocalization_behavior`, select_multiple, required): Speaking, shouting, laughing, or moaning while asleep.
* **Movements During Sleep** (`movement_behavior`, select_multiple, required): Kicking, flailing, or getting out of bed during sleep.
* **How Often Behaviors Occur** (`frequency`, select_one, required): How frequently the behaviors happen.
* **How Long Behaviors Have Occurred** (`duration`, select_one, required): How long the behaviors have been present.
* **Injuries During Sleep** (`injuries`, select_one, required): Whether the patient or bed partner has been injured.
* **Overall Sleep Quality** (`sleep_quality`, select_one, required): The patient's general sense of sleep quality.
* **Additional Notes** (`notes`, text, optional): Anything else a clinician should know.

## Tips
* Answer truthfully even if a behavior seems minor; frequency and detail matter for screening.
* If the patient and bed partner disagree on an answer, note both views in Additional Notes.
* Be specific about timing in the notes, such as whether behaviors happen early or late in the night.

## Before publishing
* This is a screening questionnaire, not a diagnostic test. It cannot confirm or rule out REM sleep behavior disorder; diagnosis requires clinical evaluation and often an overnight sleep study, so results must not be presented as a diagnosis.
* Have a qualified clinician review the questions before use to make sure they fit your clinic's intake workflow and any validated instruments you rely on.
* Responses contain health information. Protect them according to your applicable privacy and health-record requirements, and confirm with your compliance team how the data is stored and who can access it.
