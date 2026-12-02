# Arcsine And Arccosine Calculator - Help Guide

## Purpose
This calculator form finds the two inverse trigonometric angles for a single ratio value: the arcsine (the angle whose sine equals the value) and the arccosine (the angle whose cosine equals the same value). It is meant for students checking homework, engineers and technicians doing quick trig work, and anyone who needs both inverse angles without opening a full math package. You supply one value between -1 and 1, pick degrees or radians, and the form records the two resulting angles at your preferred precision.

## How To Complete This Form
1. Type your ratio value into **Input Value**. It must be between -1 and 1.
2. Choose **Degrees** or **Radians** under **Angle Unit**.
3. Optionally pick how many decimal places you want under **Decimal Places**.
4. Read the computed angles from **Arcsine Result** and **Arccosine Result**.

## Field-by-Field Explanation

* **Input Value** (`input_value`, number, required): The ratio between -1 and 1 that you want to invert.
* **Angle Unit** (`angle_unit`, select_one, required): Whether results are expressed in degrees or radians.
* **Decimal Places** (`decimal_places`, select_one, optional): Rounding preference applied to both results.
* **Arcsine Result** (`arcsine_result`, number, optional): The angle whose sine equals the input value.
* **Arccosine Result** (`arccosine_result`, number, optional): The angle whose cosine equals the input value.

## Tips
* Values outside -1 to 1 have no real arcsine or arccosine; double-check your entry if a result looks wrong.
* Degrees and radians differ by a factor of about 57.3, so make sure the unit matches the rest of your work.
* For exact symbolic answers or complex-number inputs, use a full computer algebra tool instead.

## Before Publishing
* This form performs display-level rounding only; confirm the decimal-place setting meets the precision needs of your workflow before relying on the output.
* Results assume real-valued inputs between -1 and 1; add an input validation rule on your form platform to reject out-of-range entries before publishing.
* If you embed this calculator on an educational site, pair it with your own curriculum guidance rather than presenting it as a substitute for learning the underlying math.
