# Physics Formula Calculator - Help Guide

## Purpose
This calculator works out a physics quantity from the values you already know, such as force, speed, work, or energy. Students, teachers, and anyone doing a quick mechanics check use it by entering the known values and selecting the quantity they want. It collects the inputs for the common Newtonian mechanics formulas in SI units and produces the result on the generated spreadsheet.

## How To Complete This Form
1. Choose the quantity you want to calculate in the first field.
2. Enter only the values you have for that calculation. For example, to find force you need mass and acceleration; to find work you need force and distance.
3. Use SI units throughout (meters, seconds, kilograms, newtons) so the result is correct.
4. Add a note if you want to keep context about the problem, then submit.

## Field-by-Field Explanation

* **About This Calculator** (`1`, `note`): Read this guidance before entering values.
* **Quantity to Calculate** (`2`, `select_one`, required): Force, Speed, Acceleration, Work, Power, Kinetic energy, Potential energy, or Momentum.
* **Mass** (`3`, `number`, required): The mass in kilograms (kg). Feeds F = m x a, momentum (p = m x v), and kinetic energy (KE = 1/2 m v^2).
* **Acceleration** (`4`, `number`): Acceleration in meters per second squared (m/s^2).
* **Distance** (`5`, `number`): Distance in meters (m). Feeds work (W = F x d) and gravitational potential energy (PE = m x g x h).
* **Time** (`6`, `number`, required): Time in seconds (s). Feeds speed (v = d / t), acceleration (a = (v2 - v1) / t), and power (P = W / t).
* **Initial Velocity** (`7`, `number`): Starting velocity in meters per second (m/s).
* **Final Velocity** (`8`, `number`): Final velocity in meters per second (m/s).
* **Force** (`9`, `number`): Force in newtons (N).
* **Height** (`10`, `number`): Height above the reference point in meters (m).
* **Gravitational Acceleration** (`11`, `number`): Use 9.8 m/s^2 for problems on Earth.
* **Spring Constant** (`12`, `number`): Spring constant in newtons per meter (N/m).
* **Spring Displacement** (`13`, `number`): How far the spring is stretched or compressed, in meters (m).
* **Calculation Notes** (`14`, `text`): Optional context about the problem or where the values came from.

## Before Publishing
- **Confirm the spreadsheet computes each result**: This form collects inputs; the generated spreadsheet must actually contain the formulas (for example, F = m x a). Before publishing, test each quantity in the list and confirm a result comes out.
- **State the unit expectations clearly**: The hints assume SI units. Add a visible note in the intro if your users commonly work in different units, since a unit mismatch makes every result wrong.
- **This is a learning and quick-check tool**: Results are for homework, study, and rough checks. Do not present it as engineering-grade or safety-critical calculation software; verify important values independently.
- **Update the formula list as needed**: The quantity list covers common mechanics problems. Add or remove quantities so the form matches the formulas your users actually need.
