# Seint Beauty Color Match Request - Help Guide

## Purpose

This form requests a personalized Seint color match from a makeup artist. You describe your skin tone, undertone, skin type, and the products you want matched, and your artist replies by email with recommended shades. It is used by new and returning customers who want shade guidance before ordering, without having to guess from product photos.

## How To Complete This Form

1. Enter your name and email so your results reach the right place.
2. Select every product you want matched - foundation, blush, lip color, and so on.
3. Describe your skin tone in natural daylight, plus your undertone and skin type if you know them.
4. Add your current foundation brand and shade if you have one; it is the single most useful clue for finding your closest match.
5. Submit, then follow the photo instructions at the end of the form.

## Field-by-Field Explanation

* **Full Name** (`name`, text, required): How your artist addresses your results.
* **Email Address** (`email`, email, required): Where your shade recommendations are sent.
* **Phone Number** (`phone`, text, optional): For customers who prefer a call or text over email.
* **Products To Color Match** (`color_match_seint_type`, select_multiple, required): Everything you want recommendations for, from foundation to eyeshadow.
* **Skin Tone Family** (`color_match_seint_color`, select_one, required): Fair, light, medium, tan, or deep - judge in daylight, not indoor lighting.
* **Undertone** (`color_match_undertone`, select_one, optional): Cool (pink/red), warm (yellow/golden), neutral, or not sure. Check the veins on your wrist: blue-ish suggests cool, green-ish suggests warm.
* **Current Foundation Brand And Shade** (`current_makeup_shades`, text, optional): Your existing brand and shade name, which lets your artist anchor the match to something known.
* **Skin Type** (`skin_type`, select_one, optional): Dry, oily, combination, sensitive, or normal. This steers finish recommendations (dewy versus matte).
* **Skin Concerns Or Notes** (`user_input`, text, optional): Allergies, texture concerns, or anything else worth knowing before shades are chosen.
* **After You Submit** (`color_match_seint_image`, note, optional): Instructions for sending a bare-face daylight selfie so your artist can fine-tune the match.

## Tips

* Judge your skin tone near a window in daylight; bathroom lighting skews everything yellow.
* If you do not know your undertone, say "not sure" rather than guessing - your artist can tell from your selfie.
* List allergies in the notes field, especially reactions to cosmetic ingredients.

## Before publishing

* State your actual turnaround time for matches in the page copy (for example "results within 2 business days") and keep it current - this is the top customer expectation the form sets.
* Decide how selfies are received, stored, and deleted before publishing: photos of faces are personal data, and your privacy notice should say who sees them and how long they are kept.
* Avoid publishing guarantees like "perfect match every time" - screen colors and lighting vary, so promise a recommended match with a swap or adjustment policy instead.
* If you change the field list, regenerate the Excel export from this yaml instead of editing the spreadsheet directly.
