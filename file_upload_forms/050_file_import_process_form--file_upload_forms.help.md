# File Import Process Form - Help Guide

## Purpose

The File Import Process Form requests that a data file be loaded into the organization's system, for example a batch of customer, product, or order records. It is filled out by the employee or analyst who prepared the data and needs it imported. The form captures the requester's contact details, what the file contains and its format, the preferred import date, and a confirmation that the file has been reviewed and approved.

## How To Complete This Form

1. Enter your name, email, and department if applicable.
2. Select the import type and what the file contains.
3. Give the exact file name and format, plus the approximate record count.
4. Choose a preferred import date if timing matters, and add any notes about how the file was prepared.
5. Confirm you have reviewed the file and that you understand the import will run as submitted.

## Field-by-Field Explanation

* **Your Full Name** (required): Your first and last name.
* **Email Address** (required): We'll use this email to confirm the import.
* **Department or Team** (optional): Your team or department, if applicable.
* **Import Type** (required): What kind of import this is (one-time, recurring, or a bulk data correction).
* **What the File Contains** (required): Select the type of data in the file.
* **File Name** (required): The exact name of the file to import, including its extension.
* **File Format** (required): The format of the file being imported.
* **Approximate Record Count** (optional): The rough number of rows or records in the file.
* **Preferred Import Date** (optional): When you would like the import to run, if timing matters.
* **Import Notes** (optional): Anything the team should know, such as how the file was prepared.
* **File Reviewed** (required): Confirm you have reviewed the file before requesting the import.
* **Import Acknowledgement** (required): Confirm you understand the import will run as submitted.

## Before Publishing

- This form captures the file name and details, not the file itself, because it has no file-upload control. If you need the actual file, add an upload step to your pipeline or have submitters deliver the file by link or email and reference the file name here.
- If an import can update or overwrite existing records, say so in the form instructions and make sure your import tooling has a review step and rollback plan before the import runs.
- Uploaded data may be sensitive. Confirm the submission storage location has access controls and a retention policy, and only allow authorized staff to see submissions.
- Check that the file formats and data categories listed here match what your import tool actually accepts.
- Treat this form as a request, not an authorization: whoever receives a submission should verify the file and approve the import before it runs.
