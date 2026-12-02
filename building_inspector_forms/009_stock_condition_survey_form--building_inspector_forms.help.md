# Stock Condition Survey Form - Help Guide

## Purpose
The Stock Condition Survey Form is used by building and warehouse inspectors to record the physical condition of stock, products, or goods during storage, handling, or before handover. Inspectors use it to log which areas were inspected, note any water, fire, mold, or pest damage found, and grade its severity so the owner can plan repairs or reject damaged goods. The form collects the inspection area, a condition checklist, damage details and grading, stock location, quantity inspected, and the inspector's identity.

## How To Complete This Form
To complete this form, follow these steps:

1. Select the area of the stock you inspected (General Inspections).
2. Tick every condition you checked for on the Condition Check List.
3. If you found damage, describe it, grade its severity, and add any extra notes.
4. Record any additional wear or surface conditions you checked for.
5. Enter where the stock was located, its date of purchase if known, and the quantity inspected.
6. Enter the name of the inspector and any final comments.
7. Review your answers and submit the form.

## Field-by-Field Explanation

* **General Inspections** (`1`, `select_one`, required): Choose which area of the stock you inspected. Options include Inspect the inventory, Inspect the stockroom, and Inspect the warehouse.
* **Condition Check List** (`2`, `select_multiple`, required): Select all conditions you checked for during the inspection. Options include Check for water damage, Check for fire damage, Check for mold growth, Check for pest infestation, and Check for other.
* **Damage Description** (`3`, `text`, optional): Briefly describe the damage found, including what was damaged and where.
* **Damage Grade** (`4`, `number`, optional): Rate the severity of the damage on a scale of 1 to 10, where 1 is minor and 10 is severe.
* **Damage Grade Note** (`5`, `text`, optional): Add any additional information that explains or supports the grade given.
* **Additional Condition Checks (Wear)** (`6`, `select_multiple`, optional): Select any further wear-related conditions you checked, such as stains or tears.
* **Additional Condition Checks (Surface)** (`7`, `select_multiple`, optional): Select any further surface conditions you checked, such as rust, scratches, dents, or discoloration.
* **Stock Location** (`8`, `text`, required): Enter where the stock was located, such as a shelf row or pallet number.
* **Date of Purchase** (`9`, `date`, optional): Enter the date the stock was purchased, if known.
* **Quantity** (`10`, `number`, required): Enter the number of items or units inspected.
* **Inspector Name** (`11`, `text`, required): Enter the full name of the person who performed the inspection.
* **Comments** (`12`, `text`, optional): Add any other observations about the condition of the stock.

## Before publishing

- Confirm that the condition checklist and damage grading scale match the standards your organization already uses for stock inspections, and adjust the 1-10 scale in the Damage Grade hint if your team uses a different one.
- Decide whether General Inspections, Stock Location, Quantity, and Inspector Name should stay mandatory. If this form is used for a quick walkthrough where location or quantity may not apply, make those fields optional.
- This form records damage observations only and is not a formal structural or safety assessment. If you intend to use its results for insurance claims or legal action, review the wording with the relevant professional before publishing.
