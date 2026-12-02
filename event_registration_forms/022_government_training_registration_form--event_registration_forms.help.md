# Government Training Registration Form - Help Guide
## Purpose
The Government Training Registration Form is used by people enrolling in a government-run training program to register their details in one place. It collects the participant's name, contact information, the training program they are joining, and their current certification status. The training office uses the details to confirm the registration, assign the correct program, and prepare any certificates or records.

## How To Complete This Form
1. Enter your full legal name and the email address you want the training office to use.
2. Enter the program title and the location where the training will take place.
3. Provide your date of birth, training hours, and your certification status.
4. If you are already certified, add your certification date and number.
5. Select the training program code, add any notes, then review and submit.

## Field-by-Field Explanation

* **Full Name** (`government_training_registration_form_1`, text, required): Your legal name as it appears on your government ID.
* **Email Address** (`government_training_registration_form_2`, email, required): Used for the registration confirmation and training materials.
* **Training Program Title** (`government_training_registration_form_3`, text, required): The name of the training you are enrolling in.
* **Additional Information** (`government_training_registration_form_4`, text, optional): Any details that help process the registration.
* **Training Location** (`government_training_registration_form_5`, text, required): Where the training will take place.
* **Emergency Contact** (`government_training_registration_form_6`, text, optional): Name and phone number of someone to reach in an emergency.
* **Do you already hold this certification?** (`government_training_registration_form_7`, select, required): Tells the office whether you are enrolling for the first time.
* **Comments** (`government_training_registration_form_8`, text, optional): Questions or comments for the training coordinator.
* **Date of Birth** (`government_training_registration_form_9`, date, required): Your date of birth as shown on your ID.
* **Training Hours** (`government_training_registration_form_10`, number, required): Total training hours, for example 40.
* **Training Hours Notes** (`government_training_registration_form_11`, text, optional): Context for the hours if needed.
* **Certification Date** (`government_training_registration_form_12`, date, optional): Issue date of your certification, if you have one.
* **Certification Number** (`government_training_registration_form_13`, text, optional): Your certification number, if you have one.
* **Training Program Code** (`government_training_registration_form_14`, select multiple, required): The code for the program you are enrolling in.
* **Registration Notes** (`government_training_registration_form_15`, text, optional): Anything else the training team should know.
* **Submit registration** (`submit`, submit, optional): Sends the registration to the training office.

## Before publishing
This form handles sensitive personal data — full name, date of birth, and emergency contact details — so store submissions securely, restrict access to the training office, and tell participants how long records are kept and who can see them. Confirm the training program codes and titles match your real course catalog before sharing the form. Registering for a training program does not grant a certification on its own: make it clear on the results page that certificates are issued only after participants complete and pass the program, and that this form does not replace any official registration process. If you collect certification numbers, treat them as personal data and never publish them.
