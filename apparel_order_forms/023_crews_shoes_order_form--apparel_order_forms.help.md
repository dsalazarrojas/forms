# Crew Shoes Order Form - Help Guide

## Purpose

This form collects crew shoe orders so a coordinator can purchase and distribute the correct sizes and models. It is used by employees to request work-appropriate non-slip shoes and by supervisors or purchasing staff to consolidate orders and track fulfillment.

## How To Complete This Form

Check the approved shoe list and sizing chart before you order, then complete one submission per person or consolidated order per location according to your manager's instructions. Select the exact model, size, and color, double-check the quantity, and add any delivery or billing notes so the coordinator does not need to follow up.

## Field-by-Field Explanation

- **Employee Full Name** (`employee_name`, text, required): Person the shoes are for, as listed on the schedule.
- **Work Email** (`employee_email`, email, required): Receives the order confirmation and any follow-up questions.
- **Department or Location** (`department`, text, optional): Helps sort bulk orders by team or site.
- **Shoe Model** (`shoe_model`, select_one, required): Approved non-slip model for your role.
- **Shoe Size** (`shoe_size`, select_one, required): US shoe size. Use the chart to convert from other sizing systems.
- **Shoe Width** (`shoe_width`, select_one, optional): Leave at Regular if you have no width preference.
- **Color** (`shoe_color`, select_one, required): Allowed color per dress code.
- **Quantity** (`quantity`, number, required): Pairs requested now, typically one unless a replacement pair is authorized.
- **Order Date** (`order_date`, date, required): Date of this request for cutoff tracking.
- **Special Instructions** (`special_notes`, text, optional): Half-size conversions, delivery location, or cost-center information.

## Before Publishing

Replace the sample shoe models, colors, and sizes with your actual catalog and sizing chart, and clarify who pays, return or exchange rules, and delivery timelines. Set an order cutoff and confirm fulfillment responsibility so employees know when to expect shoes. Keep payment information out of this form and route it through your approved purchasing workflow instead.
