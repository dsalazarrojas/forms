# Coronavirus Screening Form - Help Guide

## Purpose

This form collects self-reported screening information related to coronavirus exposure and symptoms. It is used by visitors, patients, employees, or event attendees to report recent symptoms, travel, contact history, and test status before entry or care, and by staff to decide on next steps such as additional screening or rescheduling. The form captures only what the person chooses to report.

## How To Complete This Form

1. Enter the name of the person being screened and a phone number and email for follow-up.
2. Describe any current symptoms or write "No symptoms" if you have none.
3. Provide recent travel history and indicate whether you have had close contact with a confirmed case, adding details if applicable.
4. Enter your last test date and result if you have been tested, confirm the information is accurate, and submit.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Person being screened.
* **Contact Phone** (`contact_phone`, text, required): Phone for follow-up about the screening.
* **Contact Email** (`contact_email`, email, optional): Email for additional communication.
* **Current Symptoms** (`symptoms`, text, required): Fever, cough, shortness of breath, or "No symptoms."
* **Recent Travel History** (`recent_travel`, text, required): Travel in the past 14 days or "No recent travel."
* **Contact with Confirmed Cases** (`contact_history`, select_one, required): Yes, No, or Unsure.
* **Contact Details** (`contact_details`, text, optional): When and where the contact occurred.
* **Last Test Date** (`test_date`, date, optional): Date of the most recent test, if any.
* **Last Test Result** (`test_result`, select_one, optional): Positive, Negative, Pending, or Not Tested.
* **Information Accuracy Confirmation** (`consent`, select_one, required): Confirms the information is accurate to your knowledge.

## Before publishing

* **This is a self-report screening, not a medical diagnosis.** Make clear that the form does not test, diagnose, or clear anyone — staff will determine next steps based on current public-health guidance, which changes over time.
* **Align questions with current guidance.** Review symptom lists, exposure windows, and travel questions against your local health authority's latest recommendations before publishing, and plan to update them as guidance changes.
* **Protect health data.** Screening responses are sensitive personal information — limit access to staff who need it, encrypt or restrict stored data, and define a retention and deletion period.
* **Provide a next-step path.** Tell submitters what happens after they submit (who reviews, how quickly they will be contacted, and what to do if symptoms worsen or an urgent need arises).
