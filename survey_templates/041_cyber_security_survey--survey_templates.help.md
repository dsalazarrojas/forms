# Company Cyber Security Posture Survey - Help Guide

## Purpose
Use this survey to capture a snapshot of your company's current cyber security posture. It is filled out by a staff member who knows the company's setup, such as an IT manager or office manager, and it collects who is answering, the size and makeup of the workforce, and the authentication, training, and incident response practices already in place. The answers help your team spot gaps and plan security improvements.

## How To Complete This Form
1. Start with your own contact details so the results can be traced back to a person if anything needs clarification.
2. Describe the company as a whole rather than just your own department.
3. For each multi-choice question, select every option that applies to your company.
4. Answer the free-text questions in plain language; there is no minimum length.

## Field-by-Field Explanation
* **Full Name** (`respondent_name`, text, required): Your name as the person completing the survey.
* **Work Email** (`email`, email, required): A company email so results can be followed up.
* **Company Name** (`company`, text, required): The company the answers describe.
* **Job Title** (`job_title`, text, required): Your role, such as IT Manager or Office Manager.
* **Department** (`department`, text, optional): The department you work in.
* **Company Size** (`company_size`, select_one, required): Total headcount; choose the range that fits.
* **Primary Departments** (`employee_type`, select_multiple, optional): The departments that make up most of the workforce.
* **Staff Experience Levels** (`employee_level`, select_multiple, optional): The seniority levels most common at the company.
* **Authentication Methods** (`current_security_mechanism`, select_multiple, required): How staff log in, from passwords only to SSO.
* **Incident Response Capabilities** (`security_incident_response`, select_multiple, required): What exists for handling a security incident, or none.
* **Security Training Topics** (`security_training_program`, select_multiple, required): Training staff receive today, or none.
* **Top Security Concerns** (`security_concerns`, text, required): The risks your company is most worried about.
* **Current Security Measures** (`current_security_measures`, text, optional): Security controls already in place.
* **Planned Security Improvements** (`future_security_plans`, text, optional): Upgrades planned in the next 12 months.
* **Additional Comments** (`additional_comments`, text, optional): Anything else worth recording.

## Tips
* If you do not know the answer to a question, choose "Not sure" rather than guessing.
* Answer from the whole company's perspective, not just your own team's.
* Keep free-text answers specific; concrete examples are more useful than general statements.

## Before publishing
* This survey gathers a self-reported snapshot only; it does not perform a security assessment or audit, so results must not be presented as proof of compliance with any standard such as ISO 27001 or SOC 2.
* Decide who can see individual responses and add a short confidentiality note so staff answer honestly without fear of being identified.
* Let respondents know how the results will be used (for example, to plan training or improvements) and whether a summary will be shared company-wide.
