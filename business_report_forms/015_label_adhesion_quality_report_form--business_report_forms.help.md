# Label Adhesion Quality Report Form - Help Guide
## Purpose
This form records the results of label adhesion quality-control tests, typically performed by a production or quality team on the manufacturing floor. It captures the label or batch tested, the surface and environmental conditions, the test method used, and the pass/fail outcome so results can be tracked for quality control and analysis.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the label or batch number being tested and, if applicable, the customer or account it belongs to.
2. Record the date and time the test was performed.
3. Describe the surface material the label was applied to and the location (test area) on the product or panel.
4. Record the environmental conditions: temperature, humidity, and pressure (if measured).
5. Select the adhesion test method used, then the final result (Pass, Fail, or N/A).
6. Add any remarks or notes about the test or follow-up actions.

## Field-by-Field Explanation

* **Label or Batch Tested** (`label_adhesion_test`, text, required): The label or batch number being tested, so the record can be traced back to production.
* **Customer** (`customer_name`, text, optional): The customer name or account this test belongs to, if the label is produced for a specific customer.
* **Date of Test** (`date_of_test`, date, required): The date the test was performed.
* **Time of Test** (`time_of_test`, time, optional): The time the test was performed.
* **Surface Material** (`surface_material`, text, required): The material the label was applied to (for example, HDPE, glass, or corrugated board).
* **Temperature** (`temperature_test_area`, number, required): The ambient temperature at the test area.
* **Humidity** (`humidity_test_area`, number, required): The relative humidity at the test area, in percent.
* **Pressure** (`pressure_test_area`, number, optional): The applied pressure during the test, if it was measured.
* **Test Area** (`test_area`, text, required): The location on the product or panel where the label was applied and tested.
* **Adhesion Test Area** (`adhesion_test_area`, select_one, required): The method used to assess label adhesion, such as a tape test, cross-hatch test, or peel test.
* **Result** (`result`, select_one, required): The final outcome of the adhesion test: Pass, Fail, or N/A.
* **Remarks** (`remarks`, text, optional): Any remarks about the test or its outcome.
* **Notes** (`notes`, text, optional): Additional notes or follow-up actions.

## Before publishing

- A "Pass" result records that a label met the adhesion criteria applied in this test; it does not certify the label for all substrates, conditions, or customer requirements. Record the specific test method and conditions so the result is reproducible.
- Include the test method and environmental conditions (temperature, humidity, pressure) in any report shared with customers, because the same label can pass or fail depending on how it was applied and where.
- If this form feeds a quality-management or compliance system, confirm who is authorized to enter a final "Pass" result and that failures are routed to the correct review process.