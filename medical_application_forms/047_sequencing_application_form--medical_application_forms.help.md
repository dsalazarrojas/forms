# Sequencing Application Form - Help Guide

## Purpose
This form is used to apply for DNA or RNA sequencing services. It is for researchers, clinicians, and laboratory staff requesting sequencing for a research project or clinical study. The form collects the applicant's contact details, their institution, the type of sequencing needed, the number of samples, a short project summary, and confirmation of the application terms so the sequencing facility can review and schedule the work.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter a title for your sequencing project.
2. Provide your name, email, and (optional) phone number, plus the institution you are applying on behalf of.
3. Select the sequencing type and describe your research area.
4. Enter the number of samples and, if known, the requested start date.
5. Write a short summary of the project and how the sequencing data will be used.
6. Confirm that you agree to the application terms and type your name as your electronic signature.

## Field-by-Field Explanation

* **Project Title** (`project_title`, `text`, required: true): Enter a short title for your sequencing project or application.
* **Applicant Name** (`applicant_name`, `text`, required: true): Enter your full name.
* **Applicant Email** (`applicant_email`, `email`, required: true): We will send application updates to this address.
* **Applicant Phone** (`applicant_phone`, `text`, required: false): Optional. Provide a phone number in case we need to reach you.
* **Institution or Organization** (`institution`, `text`, required: true): Enter the institution, lab, or organization you are applying on behalf of.
* **Sequencing Type** (`sequencing_type`, `select_one`, required: true): Select the type of sequencing you are requesting:
	+ Whole genome
	+ Whole exome
	+ RNA sequencing
	+ Targeted panel
	+ Other
* **Research Area** (`research_area`, `text`, required: true): Describe the scientific area or clinical focus of your project (e.g., oncology, rare disease, microbiology).
* **Number of Samples** (`sample_count`, `number`, required: true): Enter how many samples you plan to submit.
* **Requested Start Date** (`requested_start_date`, `date`, required: false): Optional. Enter the date you would like sequencing to begin.
* **Project Summary** (`project_summary`, `text`, required: true): Briefly describe the aims of your project and how the sequencing data will be used.
* **I Agree to the Application Terms** (`agree_to_terms`, `select_one`, required: true): Confirm that you agree to the application and data-handling terms:
	+ Yes
	+ No
* **Applicant Signature** (`signature`, `text`, required: true): Type your name as your electronic signature.

## Tips

* Be specific in the **Project Summary** so reviewers can understand the aims of your work and how the data will be handled.
* Confirm that the number of samples matches your sample submission plan before submitting.
* Save a copy of the completed application for your records, along with the reference you receive after submission.

## Before Publishing

Before you publish this form, review the following:

* **Regulatory scope**: Completing this form is a request for sequencing services and is not itself an approval for research or clinical use. Do not claim the form ensures ethical, institutional, or regulatory clearance — research involving human samples must still go through the appropriate ethics review (for example, an institutional review board or ethics committee) at the applicant's institution.
* **Clinical results**: If the sequencing is used for clinical purposes, do not present the service as producing diagnostic or clinical-interpreted results unless your laboratory holds the applicable certifications (for example, CLIA or CAP) and can legally report them. Confirm with your legal or compliance team what language the application and consent materials must include.
* **Data handling and consent**: The **I Agree to the Application Terms** field collects consent to application and data-handling terms. Make sure the terms themselves are available to the applicant before they submit, and that they cover sample storage, data access, and data sharing.
* **Sample and contact accuracy**: Sequencing schedules depend on the **Number of Samples** and the contact information provided. Verify that the sample count and the **Applicant Email** reach the team that handles intake, and that no sample is processed without a signed application.
