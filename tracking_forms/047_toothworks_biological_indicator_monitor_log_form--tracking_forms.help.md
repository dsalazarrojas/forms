# Toothworks Biological Indicator Monitoring Log - Help Guide
## Purpose
This log records the biological indicator (BI) test result for each sterilization cycle run on the clinic's sterilizers. For every cycle it captures the staff member who ran the test, the sterilizer and cycle number, the method used, the indicator result, and any corrective action if the test failed. Keeping a consistent, dated record of BI results supports the clinic's routine monitoring of sterilization equipment and gives the team a searchable history for review.

## How To Complete This Form
1. Enter your name, then identify the sterilizer, cycle number, and sterilization method for the cycle you are logging.
2. Enter the cycle date and, once the indicator has incubated, record the result as pass or fail.
3. If the result was a fail, describe the corrective action taken and note the next scheduled check before submitting.

## Field-by-Field Explanation
* **Staff Member** (`logged_by`, text, required): Enter the name of the staff member completing this log entry.
* **Sterilizer** (`sterilization_device`, select_one, required): Choose which sterilizer this entry belongs to, so results can be tracked per machine.
* **Cycle Number** (`cycle_number`, text, required): Enter the cycle number from the sterilizer's printout or display.
* **Sterilization Method** (`sterilization_method`, select_one, required): Choose the method used for this cycle, such as steam or dry heat.
* **Cycle Date** (`sterilization_date`, date, required): Enter the date the cycle ran and the biological indicator was placed.
* **Indicator Result** (`test_result`, select_one, required): Record the result of the biological indicator once it has been read. Choose Fail for any result that does not indicate complete sterilization.
* **Reading Time** (`test_reading_time`, time, optional): Enter the time the indicator was read and the result was recorded.
* **Corrective Action** (`corrective_action`, text, optional): If the result was a fail, describe the action taken, such as quarantining instruments or rerunning the cycle.
* **Notes** (`notes`, text, optional): Add any additional details worth recording for this cycle.
* **Next Scheduled Check** (`next_check_date`, date, optional): Enter the date the next biological indicator test is scheduled for this sterilizer.

## Before publishing
This log records test results but is not, on its own, proof of compliance with sterilization standards or regulations; follow your clinic's infection control procedures and any applicable requirements when acting on results. Only staff trained in your sterilization and biological indicator testing procedure should complete entries. A failed indicator must be escalated to the person responsible for equipment and patient safety per your protocol, not simply logged, and any corrective action should be recorded in this same entry.
