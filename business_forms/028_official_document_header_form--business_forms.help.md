# Official Document Header Form - Help Guide

## Purpose
This form captures the header information that appears at the top of controlled business documents. It is used by staff who create or update official documents and need a consistent title block for identification, version control, and routing. The form collects the document's title and number, its type and version, issue date, author and owning department, handling level, and approval.

## How To Complete This Form
Enter the exact title and controlled number as they should appear on the document, select the document type that best describes its purpose, and provide the version and issue date that reflect the current state. Fill in who prepared the document and which department owns it, choose the confidentiality level that matches your information classification policy, and add a brief description and approver only if that information is known at this stage.

## Field-by-Field Explanation

* **Document Title** (`document_title`, text, required): Official title for the header. Use the approved title — do not add draft language here if the version field already says Draft.
* **Document Number** (`document_number`, text, required): Controlled identifier from your document register. Follow your numbering convention exactly.
* **Document Type** (`document_type`, select_one, required): Category such as Policy, Procedure, Form/Template, Report, Contract/Agreement, Correspondence, or Other.
* **Version** (`version`, text, required): Version string the header will show. Keep the format your system expects (e.g., "1.0" for approved versions, "Draft 0.3" for working drafts).
* **Issue Date** (`issue_date`, date, required): Date the document was issued or last revised. This is the date readers will see in the header, not the date you are filling out the form.
* **Prepared By** (`created_by`, text, required): Full name of the author or preparer. This is for traceability, not an electronic signature.
* **Owning Department** (`department`, text, required): Department accountable for keeping the document current and authorizing changes.
* **Confidentiality Level** (`confidentiality`, select_one, optional): Handling level — Public, Internal Only, Confidential, or Strictly Confidential. Leave blank if the document is not yet classified.
* **Brief Description** (`document_description`, text, optional): One-sentence purpose statement to help readers and search. Example: "Procedure for handling vendor onboarding."
* **Approved By** (`approved_by`, text, optional): Name and title of the approver, if approval has been obtained. Leave blank for drafts awaiting approval.

## Before Publishing

A header makes a document identifiable and traceable — it does not by itself make the document official, approved, or compliant with any standard. Before publishing, ensure the number, version scheme, and confidentiality options match your document-control procedures, and that the issue date reflects the actual issuance or revision date rather than the form-submission date. Clarify who may assign numbers and approve handling levels, and store header submissions with appropriate access controls. Do not present the typed "Prepared By" or "Approved By" fields as a legally sufficient signature where a wet or qualified electronic signature is required.

## Tips

* Check the document register before entering a number — duplicate numbers break traceability and search.
* If you are updating an existing document, increase the version and update the issue date rather than reusing the old header.
* Use the confidentiality field consistently with your information classification policy; when in doubt, choose the more restrictive level and confirm with the owning department.
