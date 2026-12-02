# In-Flight Meal Options Voting Form - Help Guide

## Purpose
This voting form lets passengers choose their preferred in-flight meal from the options offered on the flight, so the airline can plan meal quantities and selections. Passengers use it to record their meal choice, dietary restrictions, preferred serving time, and any special requests. The cabin and catering teams use the results to prepare the right meals and to note allergy or dietary information for service.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your name as it appears on your boarding pass or ID.
2. Select your preferred meal option from the Meal Preference list (Chicken, Beef, or Fish).
3. If you have a dietary restriction, select it from the Dietary Restrictions list (None, Vegetarian, or Vegan).
4. Add any Special Requests, and use Passenger Comments for details such as allergy specifics.
5. If you want a specific serving time, set your Preferred Meal Time.
6. Optionally add your email, then review and submit.

## Field-by-Field Explanation
* **Passenger Name** (`passenger_name`, text, required): Enter your name as it appears on your boarding pass or ID.
* **Meal Preference** (`meal_preference`, select_one, required): Choose your preferred meal option from what this flight will serve — Chicken, Beef, or Fish.
* **Dietary Restrictions** (`dietary_restrictions`, select_one, optional): Select your dietary restriction, if any — None, Vegetarian, or Vegan.
* **Feedback** (`feedback`, text, optional): Share any feedback about the meal options offered on this flight.
* **Preferred Meal Time** (`preferred_meal_time`, time, optional): Preferred time for your meal to be served, if you have one.
* **Special Requests** (`special_requests`, select_multiple, optional): Select any special requests, such as a food allergy or dietary restriction. If you have a food allergy, also describe it in Passenger Comments.
* **Passenger Comments** (`passenger_comments`, text, optional): Add comments for the cabin crew, such as allergy details or meal timing.
* **Passenger Email** (`passenger_email`, email, optional): Contact email, if the airline needs to reach you about your meal.

Note that all fields with an asterisk (\*) mark are required fields.

## Before publishing
* Treat allergy declarations with care: route any Food allergy special request (and related comments) to the catering team before the flight, and do not claim meals are prepared in allergen-free conditions unless your kitchen can verify it.
* Remind passengers that choosing a meal here does not replace notifying the airline of an allergy through the booking process.
* Close voting early enough for the catering team to act on the results before the flight.
* Make sure the meal options listed match what the flight will actually serve, and explain how the responses will be used.

## Tips
* Select your meal as early as possible so the airline can plan quantities.
* If you have a food allergy, mention the specific allergen in Passenger Comments even if you also select Food allergy as a special request.
* Double-check your email if you provide it, in case the airline needs to confirm your meal.
* Contact the airline directly for any meal request that needs special handling or medical approval.
