# Crews Shoes Order Form

## Purpose
Employees use this form to order work shoes through the company footwear allowance program — one pair per year, with payroll deduction available for upgrades or extra pairs. It collects who is ordering, the shoe style, size, and color wanted, how the order is paid for, and where it should ship. Facilities batches orders at the end of each month and confirms eligibility against each employee's ID number.

## How To Complete This Form
1. Enter your name, work email, employee ID, and today's date first.
2. Choose the order type — new annual-allowance pair, replacement, or size exchange.
3. Pick your shoe style, size, width, and preferred color and brand; "no preference" speeds up fulfillment on color and brand.
4. Select a payment method so payroll knows whether anything gets deducted.
5. Add supervisor approval and delivery details if you have them.

## Field-by-Field Explanation

*  **Your full name** (`employee_name`, `text`, **required**): Matched against the employee roster to verify eligibility.
*  **Work email** (`email`, `email`, **required**): Where confirmation and shipping updates are sent.
*  **Daytime phone number** (`phone`, `text`, optional): Used only if there's a question about fit or stock.
*  **Request date** (`date`, `date`, **required**): Determines which monthly batch your order joins.
*  **Special instructions** (`order_note`, `note`, optional): Fit history, orthotics, slip-resistance needs, or other specifics.
*  **Shoe width** (`shoe_width`, `select_one`, optional): Narrow, standard, or wide; choose standard if unsure.
*  **Order type** (`order_type`, `select_one`, **required**): New pair under the allowance, worn-out replacement, damaged-on-duty replacement, or an unworn size exchange.
*  **Payment method** (`payment_method`, `select_one`, **required**): Whether the company allowance covers it or payroll deducts part or all of the cost.
*  **Supervisor approval** (`supervisor_approval`, `note`, optional): Supervisor's name and approval date, if already obtained.
*  **Delivery location** (`delivery_location`, `text`, optional): Work site address, or hold-for-pickup at the main office.
*  **Other comments** (`order_comments`, `note`, optional): Anything about this order not captured above.
*  **Shoe style** (`shoe_type`, `select_one`, **required**): Slip-resistant sneakers, boots, service clogs, dress shoes, or athletic trainers.
*  **Preferred color** (`color`, `select_one`, optional): Black ships fastest; other colors can add weeks.
*  **Preferred brand** (`brand`, `select_one`, optional): Fulfilled from the program catalog subject to availability.
*  **Number of pairs** (`quantity`, `number`, **required**): One pair is covered by the annual allowance; additional pairs are paid through payroll deduction.
*  **Employee ID** (`employee_id`, `number`, **required**): From your badge or pay stub; used to check your allowance balance.
*  **Shoe size** (`shoe_size`, `number`, **required**): US sizing with half sizes (for example, 9.5).

## Before publishing
- Confirm the current subsidy amount and eligible styles match this year's vendor agreement before circulating; the form assumes one company-paid pair per year plus paid upgrade options.
- If your workplace requires safety-rated footwear (for example, steel toe or a specific slip-resistance standard), verify the chosen model meets that requirement before approving — this form does not certify any shoe as compliant with a safety standard.
- Damaged-on-duty replacements usually require an incident report; note your policy in the request announcement so employees don't pick that option expecting automatic approval.
- Decide whether supervisor approval is mandatory. If it is, make the supervisor_approval field required rather than leaving it optional as configured here.

## Tips
- Order early in the month — late-month requests wait for the next batch.
- If you are between sizes, order the larger size; thick work socks change most fits by roughly half a size.
