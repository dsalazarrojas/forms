# Export Documentation Checklist Form - Help Guide

## Purpose
This form helps exporters, logistics staff, and customs brokers verify that all required export and shipping documents are prepared before a shipment leaves. It is used by the person preparing the export to check off documents, confirm customs and carrier status, and flag outstanding items, and by a reviewer to confirm nothing is missing before handover to the carrier. The form captures shipment identification and the current status of each document group.

## How To Complete This Form
Enter the exporter name, contact email, shipment or invoice reference, destination, and planned export date, then check each document you have prepared in the Documents Prepared list. Set the status for customs, shipping, and certification groups to reflect where each stands, fill in invoice total and currency if applicable, and sign with your name and completion date.

## Field-by-Field Explanation
* **Exporter or Company Name** (`exporter_name`, text, required): Legal exporter of record.
* **Contact Email Address** (`contact_email`, email, required): Follow-up contact for document questions.
* **Shipment or Invoice Reference** (`shipment_reference`, text, required): Identifier linking this checklist to the shipment file.
* **Destination Country** (`destination_country`, text, required): Country of import for the consignment.
* **Planned Export Date** (`export_date`, date, required): Intended departure date.
* **Documents Prepared** (`documents_prepared`, select_multiple, required): Check all documents ready to include, such as commercial invoice and certificate of origin.
* **Customs Form Status** (`customs_form_status`, select_one, required): Current state of the customs declaration.
* **Shipping Documents Status** (`shipping_documents_status`, select_one, required): State of carrier documents such as bills of lading.
* **Commercial Invoice Total** (`invoice_amount`, number, optional): Invoice value if it helps match the file; leave blank if not needed for this checklist.
* **Invoice Currency** (`currency`, select_one, optional): Currency for the invoice total.
* **Certificates and Licenses Status** (`certification_status`, select_one, required): Whether required certificates or licenses are obtained, pending, or not required.
* **Additional Notes or Outstanding Items** (`additional_notes`, text, optional): Missing items, broker instructions, or special handling notes.
* **Checklist Completed By** (`checklist_completed_by`, text, required): Person verifying the checklist.
* **Checklist Completion Date** (`completion_date`, date, required): Date of last verification.

## Tips
* Treat this as a working checklist — update the status fields if documents move from In Preparation to Ready or Approved before the shipment departs.
* If a document group is not applicable to your destination or product, select the Not Required option rather than leaving the section blank.

## Before Publishing
This checklist is an internal working aid for document readiness; it does not itself satisfy customs, export control, or carrier requirements, and checking a box does not mean the contents are legally sufficient for your destination. Verify that the document list and status options reflect the actual requirements for your products and destination country — consult your freight forwarder, customs broker, or export counsel for jurisdiction-specific rules such as licenses, sanctions, or certificate of origin needs. Do not collect sensitive pricing or trade-secret detail beyond what your team needs to match the shipment, and keep the completed checklist with the shipment file for the retention period your policy requires.
