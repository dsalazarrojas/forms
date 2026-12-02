# Machine Commissioning Checklist - Help Guide

## Purpose

This checklist confirms that a new or serviced machine is correctly installed, tested, and handed over for use. It is completed by the commissioning engineer or site supervisor during installation and startup. The form records the machine identity, checks performed, test outcomes, and the final handover status so operations knows whether the equipment is ready.

## How To Complete This Form

1. Identify the machine and where and when commissioning was done, and who performed it.
2. Work through the three verification groups — safety, electrical, and functional tests — selecting the result for each.
3. Note any issues, confirm whether documentation was delivered, set the overall status, and add the reviewing supervisor's name and any handover comments.

## Field-by-Field Explanation

* **Machine Name and Model** (`machine_name`, text, required): Machine designation plus model and serial or asset number.
* **Commissioning Date** (`commissioning_date`, date, required): Day the checks were carried out.
* **Installation Location** (`location`, text, required): Building, line, or area of installation.
* **Commissioned By** (`commissioned_by`, text, required): Engineer or technician performing the work.
* **Safety Checks Passed** (`safety_checks_passed`, select_one, required): Guards, emergency stops, and lockout devices verified.
* **Electrical Checks Passed** (`electrical_checks`, select_one, required): Wiring, grounding, and power supply tests.
* **Functional Test Result** (`functional_test`, select_one, required): Passed, passed with observations, or failed.
* **Issues Found** (`issues_found`, text, optional): Defects or adjustments required.
* **Documentation Delivered** (`documentation_complete`, select_one, required): Manuals and certificates handed over.
* **Overall Commissioning Status** (`overall_status`, select_one, required): Ready for use, ready with conditions, or not commissioned.
* **Supervisor Name** (`supervisor_signature`, text, optional): Reviewing supervisor who accepted the result.
* **Additional Comments** (`comments`, text, optional): Follow-up actions or handover notes.

## Before publishing

This checklist records observations and test results — it does not by itself certify that a machine is safe, compliant, or warrantied. Ensure a qualified engineer signs off and that manufacturer instructions, local electrical and machinery safety regulations, and your organization's lockout-tagout procedures have actually been followed before marking a machine "Ready for Use." Attach the formal test reports, manuals, and certificates separately; do not rely on this form as the sole record. Keep signed commissioning records under your equipment-file retention policy and restrict editing after supervisor acceptance.
