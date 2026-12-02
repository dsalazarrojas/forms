# Electrical Safety Test Report Form - Help Guide

## Purpose
This form documents the results of an electrical safety test on a specific asset or system. It is used by qualified electricians, technicians, or safety officers to record where and how testing was done, what was found, and whether follow-up work is needed. The report supports internal tracking and handoff to maintenance, not a regulatory filing by itself.

## How To Complete This Form
Start with the location and equipment description so the asset can be identified later. Record the test date, the name and qualification of the person who performed the test, and the methods you applied. Summarize results, choose an overall status, note any hazards and their risk level, and list corrective actions. Complete the report date and reviewer fields before submitting.

## Field-by-Field Explanation
* **Test Location** (`test_location`, text, required): Building, floor, or asset location.
* **Equipment or System Tested** (`equipment_description`, text, required): Specific system or device tested.
* **Test Date** (`safety_test_date`, date, required): When testing occurred.
* **Tested By** (`test_conducted_by`, text, required): Qualified performer’s name.
* **Tester Qualification or Title** (`test_conducted_by_title`, text, optional): License or role.
* **Test Method Used** (`test_method`, select_multiple, required): Visual, insulation resistance, earth continuity, polarity, functional.
* **Test Frequency** (`test_frequency`, select_one, optional): Scheduled interval.
* **Test Results Summary** (`test_results_summary`, text, required): Key measurements and observations.
* **Overall Test Status** (`test_status`, select_one, required): Pass, fail, conditional pass, or not tested.
* **Hazards or Defects Identified** (`hazards_identified`, text, optional): Defects or "None."
* **Risk Level** (`risk_level`, select_one, optional): Low through critical.
* **Corrective Actions Required** (`corrective_actions`, text, optional): Repairs or retests.
* **Certification or Re-test Required** (`certification_required`, select_one, optional): Whether formal follow-up is needed.
* **Report Date** (`test_report_date`, date, required): When the report was written.
* **Reported By** (`reported_by`, text, optional): Author if different from tester.
* **Reviewed By** (`reviewed_by`, text, optional): Supervisor or safety officer.
* **Additional Notes** (`additional_notes`, text, optional): Instrument IDs, references, evidence locations.

## Before publishing
This report is an internal record and does not by itself certify compliance with electrical codes, OSHA, or insurer requirements. Testing must be performed by a qualified person using calibrated equipment, with lockout/tagout where applicable. Do not imply that a "Pass" in this form equals code compliance or that it authorizes continued use of faulty equipment — route failures through your formal work-order and de-energization process. Customize test methods and frequency options to match your assets, and retain reports per your safety-record retention schedule. Keep evidence photos and calibration records linked outside the form.

## Tips
* Be specific in the equipment field — include asset tags or panel numbers.
* If status is Fail or Conditional Pass, file a separate maintenance request and reference this report number.
