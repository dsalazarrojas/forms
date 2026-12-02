# Image To PDF Converter Form - Help Guide

## Purpose
This form turns image files into PDF documents for anyone who needs a printable or shareable version of a photo, scan, or graphic. It is used by people preparing documentation, reports, invoices, or presentations. It collects the image file, color mode, page size, save destination, and a contact email for delivery.

## How To Complete This Form
1. Start with the image you want to convert, and paste its link or file path into the Image File field.
2. If several images should become one PDF, add them in the Additional Images field.
3. Choose a color mode: Color to keep the image as it is, or Black And White for a grayscale PDF.
4. Pick a page size, or leave Original to match each image's dimensions.
5. Choose where you want the finished PDF saved, name the file, and provide the email where the result should be sent.

## Field-by-Field Explanation

* **Image File** (`upload_image`, text, required): Link or file path to the image to convert (JPEG, PNG, BMP, or TIFF).
* **Additional Images** (`upload_additional_images`, text, optional): More images to combine into a single PDF.
* **Color Mode** (`convert_pdf`, select_one, required): Color or Black And White.
* **Page Size** (`page_size`, select_one, optional): Letter, A4, Legal, or Original.
* **Save Destination** (`save_to_file`, select_one, required): Where the PDF should be saved, such as a folder, Dropbox, Google Drive, OneDrive, Box, iCloud, or Evernote.
* **Output File Name** (`output_name`, text, optional): A clear name for the finished PDF.
* **Email Address** (`contact_email`, email, required): Where the finished PDF or a download link is sent.

## Tips

* Make sure the link or file path you paste is accessible to the tool, or the conversion cannot start.
* Use a descriptive output file name so the PDF is easy to find later.
* Check the page size before converting if the PDF is for printing, since Letter and A4 differ.

## Before publishing

* Confirm which image formats your converter actually accepts, and only list those in the Image File field's hint so users do not try unsupported files.
* Verify that every save destination option (Dropbox, Google Drive, OneDrive, Box, iCloud, Evernote) is one your system can genuinely deliver to, and remove any you cannot support.
* Test the delivery flow end to end: users expect the PDF to arrive at the email they enter, so confirm email sending works and the link does not expire too quickly.
* Decide how long converted files are kept on your servers and state it, especially if users are uploading personal photos or scans.
