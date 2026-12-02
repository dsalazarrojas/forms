# Label Adhesion Quality Report Form - Help Guide

## Purpose
This form documents the results of a label adhesion quality test for a specific product and label combination. Quality technicians and packaging teams use it to record the product, label and surface materials, test method, outcome, and who performed the test so failures can be traced and corrected.

## How To Complete This Form
1. Identify the product and label — enter the product name, category, label size, and label and surface materials.
2. Select the test method used and record the overall result; add details about what was observed.
3. Enter the tester's name, test date, and department, then describe any corrective action and add comments if needed.

## Field-by-Field Explanation
* **Product Name** (`product_name`, text, required): Exact product name as printed on the label.
* **Product Category** (`product_category`, text, optional): General category such as beverage or cosmetic packaging.
* **Label Size** (`label_size`, text, required): Dimensions of the label, e.g., 50 x 80 mm.
* **Label Material** (`label_material`, text, optional): Substrate of the label itself, e.g., BOPP or paper.
* **Surface Material** (`surface_material`, text, required): Substrate the label is adhered to, e.g., glass or PET.
* **Test Method** (`test_method`, select_one, required): Peel Test, Cross-Cut Test, Loop Tack Test, Visual Inspection, or Other.
* **Test Result** (`test_result`, select_one, required): Pass, Fail, or Conditional Pass.
* **Result Details** (`result_details`, text, optional): Observed behavior such as edge lift, bubbling, or residue.
* **Tested By** (`tested_by`, text, required): Name of the tester for traceability.
* **Test Date** (`test_date`, date, required): When the test was conducted.
* **Department** (`department`, text, optional): Lab or department responsible.
* **Corrective Action Taken** (`corrective_action`, text, optional): Follow-up for failed or conditional results.
* **Additional Comments** (`comments`, text, optional): Extra context not captured above.

## Tips
* Record one label-product combination per submission so results stay traceable.
* Be specific in result details — "slight edge lift after 24 hours at 40 C" is more useful than "failed."

## Before Publishing
* **A Pass result is not a blanket certification.** It reflects only the tested sample, method, and conditions described — do not present it as a guarantee of adhesion across all batches, environments, or shelf lives.
* **Keep testing reproducible.** Define the test method, dwell time, temperature, and humidity in a separate procedure and reference it from this report rather than relying on the form alone.
* **Route failures, not just file them.** Require that Fail and Conditional Pass results trigger a documented corrective action and, where applicable, a hold on shipment until re-testing is complete.
