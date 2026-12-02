# Driver Medical Evaluation Form - Help Guide

## Purpose
This form collects information about a driver's medical evaluation for fitness to drive, including license details, examination outcome, and any restrictions or follow-up noted by the examining clinician. It is used by drivers, employers, or fleet managers to keep a consistent administrative record of evaluations. The form itself does not determine fitness to drive — that is determined by the qualified examiner and the licensing authority.

## How To Complete This Form
Enter the driver's legal name, date of birth, and license information, then record the evaluation date, examiner name, and facility. Select the outcome documented by the examiner and add certificate details if a certificate was issued. Complete the vision and hearing sections as documented in the exam, disclose relevant conditions and medications accurately, and note any restrictions or required follow-up. The driver should review the entries and type their name to acknowledge the information provided is correct.

## Field-by-Field Explanation
- **Information About This Form** (`introduction`, note, optional): Explains that this is an administrative record, not a medical certification.
- **Driver Full Name** (`driver_full_name`, text, required): Legal name as on the license.
- **Date of Birth** (`date_of_birth`, date, required): For identification.
- **Driver License Number** (`license_number`, text, required): License identifier.
- **License Class or Category** (`license_class`, select_one, required): Class of license held.
- **Evaluation Date** (`evaluation_date`, date, required): Date the medical evaluation occurred.
- **Examining Clinician or Provider Name** (`examiner_name`, text, required): Medical professional who conducted the evaluation.
- **Examination Facility** (`exam_location`, text, optional): Clinic or practice location.
- **Evaluation Outcome (Per Examiner)** (`certification_outcome`, select_one, required): Outcome as recorded by the examiner; do not alter a clinical determination.
- **Medical Certificate Number** (`certificate_number`, text, optional): Number from any certificate issued at the visit.
- **Certificate Expiry Date** (`certificate_expiry`, date, optional): Expiry date shown on the certificate.
- **Vision Assessment** (`vision_assessment`, select_one, optional): Vision finding as documented in the exam.
- **Hearing Assessment** (`hearing_assessment`, select_one, optional): Hearing finding as documented in the exam.
- **Relevant Medical Conditions Disclosed** (`medical_conditions`, text, optional): Conditions disclosed or documented for review. Be factual.
- **Current Medications** (`current_medications`, text, optional): Medications that may affect driving, or "None."
- **Restrictions or Follow-Up Required** (`restrictions_or_followup`, text, optional): Restrictions, re-evaluation date, or referrals noted by the examiner.
- **Driver Acknowledgment (Type Full Name)** (`driver_acknowledgment`, text, required): Typed name confirms the driver's entries are accurate to their knowledge. This is not a legal e-signature unless your system meets applicable requirements.

## Before publishing
This form is an information-collection tool, not a medical certification, diagnosis, or regulatory-compliance document — do not describe it as certifying fitness to drive or as meeting any specific DOT, DVLA, or other authority's requirements without qualified legal review. Have a licensed medical professional conduct the actual fitness determination and ensure any certificate issuance follows the correct jurisdictional process. Because the form handles sensitive health and license data, restrict access to authorized personnel, encrypt stored submissions, and publish a retention and deletion schedule. Allow drivers to request corrections to factual errors and do not use a typed name as a substitute for a legally required handwritten or qualified electronic signature.
