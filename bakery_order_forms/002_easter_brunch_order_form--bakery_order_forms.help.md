# Easter Brunch Order Form - Help Guide

## Purpose

This form collects Easter weekend brunch orders for a bakery, so customers can reserve a package or a la carte items for pickup. It is used by individuals and families planning a holiday brunch who want pastries, mains, sides, desserts, and beverages prepared for a specific date and time. The form captures contact details, party size, and menu choices so the bakery can schedule production and confirm pickup.

## How To Complete This Form

1. Enter your full name, email, and phone, then select the pickup date and time window that works for your Easter plans.
2. Tell us how many guests you are serving and choose a brunch package or select "a la carte only" if you prefer to build your own order.
3. Pick pastries, a main dish, sides, desserts, and beverages you want included; you can mix package items and add-ons.
4. Note any allergies or dietary restrictions and add special instructions such as how you want items cut or packaged or what to write on a greeting card.
5. Review your selections before submitting. You will receive a confirmation email, and we will contact you if a substitution is needed.

## Field-by-Field Explanation

* **Full Name** (`customer_full_name`, text, required): Name the order will be held under at pickup.
* **Contact Email** (`contact_email`, email, required): Where we send the confirmation and pickup reminder.
* **Contact Phone** (`contact_phone`, text, required): For same-day questions about substitutions or pickup.
* **Pickup Date** (`pickup_date`, date, required): Easter weekend date you want to collect the order.
* **Pickup Time** (`pickup_time`, select_one, required): One-hour pickup window you prefer. Arrive within that window to keep items fresh.
* **Number of Guests** (`guest_count`, number, required): Helps us portion pastries and sides correctly.
* **Brunch Package** (`brunch_package`, select_one, required): Bundled menus sized for 4, 8, or 12, or choose a la carte to order only individual items.
* **Pastry Selection** (`pastry_selection`, select_multiple, optional): Hot cross buns, croissants, scones, and other bakery pastries.
* **Main Dish Add-On** (`main_dish`, select_one, optional): Quiche, bake, or salmon platter if not already included in your package.
* **Sides** (`side_selection`, select_multiple, optional): Potatoes, fruit, salad, bacon/sausage, or yogurt.
* **Dessert Add-On** (`dessert_add_on`, select_multiple, optional): Cookies, carrot cake, tartlets, or chocolate eggs.
* **Beverages** (`beverage_add_on`, select_multiple, optional): Juice, coffee, hot chocolate, or a mimosas kit (alcohol component requires 21+ ID at pickup and may not be available in all locations).
* **Dietary Restrictions or Allergies** (`dietary_notes`, text, optional): List nuts, gluten, dairy, or other allergies so staff can flag safe substitutions. This does not guarantee an allergen-free kitchen.
* **Special Instructions** (`special_instructions`, text, optional): Packaging, slicing, or card-message requests.
* **Anything Else We Should Know** (`order_notes`, note, optional): Extra context that does not fit above.

## Before publishing

Replace the sample menu, package sizes, and pickup windows with your real Easter offerings, prices, and ordering deadline, and link to your current allergen information. Orders are confirmed only after you send a confirmation with the total and pickup details; the form alone does not charge a card or lock inventory, so route payment through your normal checkout and do not collect card numbers here. If you offer the mimosas kit, confirm local alcohol-sale rules and ID-at-pickup requirements before listing it, and remove it where it cannot be sold. Keep customer contact details only for order fulfillment and required records.
