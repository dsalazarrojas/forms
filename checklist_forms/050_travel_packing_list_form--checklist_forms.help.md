# Travel Packing List Planner - Help Guide

## Purpose
This planner helps you build a packing list that actually matches your trip before you zip the suitcase shut. You enter where you are going, when, and for how long, pick the trip style, then work through essentials and category-by-category items so nothing important stays on the hotel bathroom counter. It works equally well for a family vacation or a two-day business hop.

## How To Complete This Form
1. Enter your destination, departure date, and trip length first - these shape every other answer.
2. Pick the Trip Type that best matches your plans.
3. Tick off the Everyday Essentials as you pack them.
4. Use the Clothing, Shoes, Accessories, Documents, Electronics, and Miscellaneous fields to list anything specific to this trip.
5. Revisit the list the day before departure and remove what you decided against so the record stays honest.

## Field-by-Field Explanation

* **Destination** (`destination`, text, required) - Where you are headed; climate and planned activities here drive the whole list.
* **Departure Date** (`travel_date`, date, required) - The day you leave.
* **Trip Length** (`trip_duration`, text, required) - Days and nights away; use it to size clothing, medication, and toiletry quantities.
* **Trip Type** (`trip_type`, select_one, required) - Beach, city, business, outdoors, winter sports, or other - the frame for everything else.
* **Everyday Essentials** (`items_to_pack`, select_multiple, optional) - The near-universal items: toiletries, chargers, medications, sun protection, documents wallet, and similar.
* **Clothing Plan** (`clothing`, text, optional) - The pieces you plan to bring, roughly one outfit per day plus a spare.
* **Shoes** (`shoes`, text, optional) - Which pairs are coming and how they are packed.
* **Accessories** (`accessories`, text, optional) - Seasonal extras like hats, sunglasses, or an umbrella.
* **Documents** (`documents`, text, optional) - ID, tickets, reservations, insurance, and any health paperwork your destination requires.
* **Electronics** (`electronics`, text, optional) - Devices plus their chargers, adapters, and spare batteries.
* **Miscellaneous** (`miscellaneous`, text, optional) - Snacks, first-aid extras, gifts, or trip-type gear.

## Tips
* Check the weather forecast for your destination the week you pack, not the week you book.
* Lay everything on the bed before packing - if it does not fit the bag or the plan, cut it.
* Keep documents and electronics in your carry-on, not checked luggage.

## Before publishing
* Edit the Everyday Essentials options to match your audience - a ski-trip version needs goggles and base layers; a business version needs presentation attire and a laptop kit.
* Baggage rules, size limits, and restricted items (batteries, liquids, blades) vary by carrier and change over time - point users at their airline's current policy rather than encoding rules in the form.
* If travelers will save completed lists, decide where they are stored and whether past lists can be duplicated as a starting point for the next trip.
