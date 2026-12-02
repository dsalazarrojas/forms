# Automatic Thought Observation Form - Help Guide

## Purpose

This form is used by clients working with a therapist or coach to record automatic thoughts as part of cognitive behavioral therapy (CBT) work. It guides the client through noting the triggering situation, the exact automatic thought, the emotional response, and the evidence for and against the thought. It is a structured thought record that helps the client and therapist spot unhelpful thinking patterns and practice more balanced perspectives.

## How To Complete This Form

To complete this form, follow these steps:

1. Fill in the client name, the date and time of the observation, and the therapist or coach who will review the record.
2. Describe what triggered the thought, the emotions present, and where it happened.
3. Write down the automatic thought exactly as it occurred, rate how clear it was, and rate how much you believed it at the time.
4. Select the primary emotion and rate its intensity from 0 to 10, then note any physical sensations.
5. Write down the evidence that supports the thought and the evidence against it.
6. Suggest one or two more balanced alternative thoughts.
7. Rate the emotion intensity again after the analysis, and note what you learned.

## Field-by-Field Explanation

* **Client Name** (`client_name`, text, required): Name of the client completing the thought record.
* **Date of Observation** (`observation_date`, date, required): Date the thought or situation occurred.
* **Time of Observation** (`observation_time`, time, optional): Approximate time the thought occurred.
* **Therapist or Coach Name** (`therapist_name`, text, optional): Name of the therapist or coach who will review the record.
* **Triggering Event or Situation** (`triggering_event`, text, required): What happened that sparked the thought.
* **Emotional Context** (`emotional_context`, text, required): What emotions were present.
* **Where Did This Occur** (`location`, text, optional): Where you were when the thought happened.
* **Automatic Thought** (`automatic_thought`, text, required): Record the exact thought as it occurred.
* **Thought Clarity** (`thought_clarity`, select_one, required): How clear the thought was - Crystal Clear, Clear, Somewhat Clear, Vague, or Fleeting.
* **Initial Belief in Thought (0-100%)** (`thought_accuracy`, number, required): How much you believed this thought when it happened.
* **Primary Emotion** (`primary_emotion`, select_one, required): The strongest emotion felt in the moment - Anxiety, Sadness, Anger, Fear, Shame, Guilt, Frustration, or Other.
* **Emotion Intensity (0-10)** (`emotion_intensity`, number, required): How strong the emotion was.
* **Physical Sensations** (`physical_response`, text, optional): Any physical reactions you noticed.
* **Evidence Supporting the Thought** (`evidence_for`, text, required): What supports this thought.
* **Evidence Against the Thought** (`evidence_against`, text, required): What contradicts this thought.
* **Alternative Thought 1** (`alternative_thought_1`, text, required): A more balanced way to view the situation.
* **Alternative Thought 2** (`alternative_thought_2`, text, optional): Another way to view the situation.
* **Emotion Intensity After Analysis (0-10)** (`revised_emotion_intensity`, number, required): How strong the emotion feels after working through the record.
* **Key Insights and Learning Points** (`insights_and_learning`, text, optional): What you took away from this thought record.

## Before Publishing

This form is a self-monitoring tool used within a therapeutic relationship, not a clinical diagnostic instrument. Do not present it as a medical assessment, and do not claim that completing it diagnoses or treats any mental health condition. It collects personal and sensitive emotional information, so it should be kept within the therapist-client workflow and handled in line with your practice's privacy obligations. Note in your intake materials that this form is a guide and clients should discuss their thought records with their therapist or coach rather than using them to make health decisions on their own.
