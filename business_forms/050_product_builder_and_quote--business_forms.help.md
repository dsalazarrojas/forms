# Custom Product Builder and Instant Quote Form - Help Guide

## Purpose

This form lets customers configure a product and request an instant price estimate without waiting for a sales call. It is used by sales teams and e-commerce sites to capture product choices, quantity, customization needs, and contact details so a tailored quote can be generated quickly. Responses provide everything needed to prepare a formal proposal.

## How To Complete This Form

Select your product category and model, choose the quantity range that matches your order, and describe any custom details like size, color, or artwork. Add your budget range and delivery timeline if you have them, then enter your name and email to receive the quote — phone is optional for faster follow-up.

## Field-by-Field Explanation

- **Build Your Product and Get a Quote** (`introduction`, note): Explains this is an instant estimate; final pricing is confirmed after sales reviews the specs.
- **Product Category** (`product_category`, select_one, required): Broad family of product. Choose the one closest to your need; select Other if none fit and explain in Customization Details.
- **Product Model or Style** (`product_model`, select_one, required): Tier or design level. Select Custom Design if you need bespoke work beyond the listed tiers.
- **Quantity Needed** (`quantity`, select_one, required): Volume bracket for pricing — larger quantities often reduce per-unit cost.
- **Customization Details** (`customization_details`, text): Free text for dimensions, materials, colors, finishes, or file references. Be specific: "24x36 inches, matte black aluminum, white vinyl lettering."
- **Estimated Budget Range** (`budget_range`, select_one): Helps sales suggest alternatives if your ideal spec exceeds budget.
- **Your Full Name** (`customer_name`, text, required): For the quote header and follow-up.
- **Email Address** (`customer_email`, email, required): Quote delivery address. Must be valid format.
- **Phone Number** (`customer_phone`, text): Optional. Provide if you prefer a call to discuss artwork or delivery.
- **Desired Delivery Timeline** (`delivery_timeline`, select_one): Urgency indicator so production can check feasibility before quoting.

## Before publishing

Replace the generic Product Category and Model lists with your actual catalog items, SKUs, and price tiers before publishing — placeholder categories produce inaccurate quotes. Add your tax, shipping, and validity disclaimer (e.g., "estimate valid 14 days, excludes shipping and installation") and clarify that submitting the form does not place an order. If you store personal data, include a privacy notice and link to your terms, and connect the form to your quoting or CRM system so quantity breaks trigger correct pricing.

## Tips

- Make quantity a bracket rather than a free number to keep initial estimates simple; collect exact counts at the proposal stage.
- Keep email required and phone optional to reduce abandonment while ensuring you can deliver the quote.
