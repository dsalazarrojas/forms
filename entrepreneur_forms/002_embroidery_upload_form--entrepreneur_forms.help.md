# Embroidery Upload Form - Help Guide

## Purpose
This form collects embroidery design files and the details needed to review, digitize, and stitch them. It is used by customers and staff sending embroidery, monogram, or logo designs to an embroidery business. It gathers the design file, type, name, description, and tags, along with the uploader's contact details and any deadline.

## How To Complete This Form
1. Start with your embroidery design file ready, plus a link or file path you can paste into the Embroidery File field.
2. Choose the upload type that matches your design: Embroidery, Monogram, or Logo.
3. Give the design a name and describe it, including colors, placement, and any special details.
4. Add search tags and a category so the design is easy to find later in the library.
5. Leave the status as New unless your team has already started work on it.
6. If the finished design is needed by a specific date, use the Date Needed By and Time Needed By fields.

## Field-by-Field Explanation

* **Full Name** (`uploader_name`, text, required): Your name so the team can contact you about this upload.
* **Email Address** (`upload_email`, email, required): Where we send confirmation and status updates.
* **Phone Number** (`upload_phone`, text, optional): Use only if you prefer to be reached by phone.
* **Embroidery File** (`upload_file`, text, required): Link or file path to your embroidery design file (e.g. .pes, .dst, .exp, .zip).
* **Upload Type** (`upload_type`, select_one, required): Embroidery, Monogram, or Logo.
* **Design Name** (`upload_design`, text, required): The name or reference you want to call this design.
* **Design Preview Image** (`upload_image`, text, optional): A link to a preview image so the design can be seen at a glance.
* **Design Description** (`upload_description`, text, optional): Colors, placement, and any special details.
* **Search Tags** (`upload_tags`, text, optional): Comma-separated tags to make the design easy to find.
* **Categories** (`upload_categories`, text, optional): Group the design under a category such as Apparel, Hats, or Home.
* **Special Instructions** (`upload_notes`, text, optional): Thread color preferences, digitizing instructions, or anything else the team should know.
* **Status** (`upload_status`, select_one, optional): New, In Progress, Completed, or Waiting. The team updates this as the upload is processed.
* **Date Needed By** (`upload_date`, date, optional): The date the finished design is needed.
* **Time Needed By** (`upload_time`, time, optional): A specific deadline time, used with the date above.

## Tips

* Double-check that the file link or path you paste is one the team can actually open.
* Be specific in the description: stitch colors, fabric type, and placement make a big difference.
* Use tags and categories consistently so designs are easy to search and reuse.

## Before publishing

* Confirm the exact file formats your production software accepts (for example .pes, .dst, .exp, or .zip) and the maximum size you can receive, and state them clearly in the Embroidery File field before going live.
* Make sure uploads actually reach you: if this form only captures a link or file path rather than attaching a file, decide whether that is acceptable or switch to a field that accepts an uploaded file, or submissions will arrive incomplete.
* Ask uploaders to confirm they have the right to submit the design; if you plan to reuse designs in your library, publish your ownership and licensing terms so customers know what they are agreeing to.
* Only advertise a turnaround time you can meet, since the Date Needed By field sets an expectation customers will rely on.
