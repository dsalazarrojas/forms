# Biotech Lab Results Upload Form - Help Guide
## Purpose
This form records and uploads the results of a biotech or research laboratory analysis, together with the information needed to trace the result: which lab produced it, what sample and test were involved, whether quality control passed, and who interpreted and reviewed the findings. It is used by lab staff, analysts, and scientists when a completed result needs to be logged, archived, or handed to a reviewer in a consistent, structured format.

## How To Complete This Form
1. Enter the date (and optionally the time) of submission.
2. Provide the laboratory's name, facility code or ID, and the primary contact's details.
3. Describe the sample: its ID, type, collection date, quantity, and storage condition.
4. Describe the test: type of analysis, method or protocol, and the start and completion dates.
5. Record whether quality control standards were met and any QC notes.
6. Summarize the results, set the results status, and attach any raw data, analysis, or supporting files.
7. Name the person who interpreted the results and the reviewer who approved them, with dates.
8. Certify that the information is accurate and complete.

## Field-by-Field Explanation

* **Submission Date** (date, required): The date this result record is submitted.
* **Submission Time** (time, optional): The time of submission, if your process tracks it.
* **Laboratory Name** (text, required): The name of the laboratory that produced the results.
* **Lab Facility Code or ID** (text, required): The unique identifier for the facility, used to trace the record back to the lab.
* **Lab Contact Person** (text, required): The primary contact at the lab.
* **Contact Email** (email, required): The email address for correspondence with the lab.
* **Contact Phone** (text, required): The phone number for the lab contact.
* **Sample ID** (text, required): The unique identifier for the sample — make sure it matches the label on the sample itself.
* **Sample Type** (select_one, required): Blood, Tissue, DNA, RNA, Protein, Cell Culture, Environmental, or Other.
* **Sample Collection Date** (date, required): When the sample was collected.
* **Sample Quantity** (text, optional): The amount or volume of the sample analyzed.
* **Storage Condition** (select_one, required): Room Temperature, Refrigerated (2-8C), Frozen (-20C), Frozen (-80C), Liquid Nitrogen, or Other.
* **Test Type or Analysis Performed** (select_one, required): Sequencing, PCR Analysis, Protein Analysis, Gene Expression, Pathology, Chemical Analysis, Microbiology, or Other.
* **Testing Method or Protocol** (text, required): The specific method or protocol used (e.g. "RNA-seq with poly-A selection", "qPCR SYBR Green").
* **Test Start Date** (date, required): When testing began.
* **Test Completion Date** (date, required): When testing was completed.
* **Quality Control Standards Met** (select_one, required): Yes - Passed, No - Failed, or Partial Pass.
* **QC Notes or Issues** (text, optional): Any quality-control issues or remarks, e.g. degraded sample or failed control well.
* **Results Summary** (text, required): A brief summary of the findings from the analysis.
* **Results Status** (select_one, required): Preliminary, Final, Amended, or Reviewed and Approved.
* **Raw Data File** (text, optional): The raw data file, if one exists (e.g. instrument output).
* **Analysis or Report File** (text, optional): The analysis document or report PDF.
* **Additional Supporting Files** (text, optional): Any other relevant files.
* **Results Interpreted By** (text, required): The name of the scientist or analyst who interpreted the results.
* **Interpretation Date** (date, required): The date the results were interpreted.
* **Reviewed and Approved By** (text, required): The name of the reviewer who approved the results.
* **Review Date** (date, required): The date of review and approval.
* **I certify that all information in this report is accurate and complete** (select_one, required): I Certify or I Do Not Certify.

## Before publishing

- **Not a compliance tool:** this form records results but does not by itself make the lab or the data compliant with regulations such as GLP, CLIA, CAP, FDA, or ISO 15189. Confirm that the actual workflow behind it (sample tracking, instrument records, validation, reviewer sign-off) meets your lab's regulatory obligations before relying on the form for regulated work.
- **Sensitive data handling:** results can contain personal or confidential research data. Decide who can see the uploaded files and the free-text results summary, how files are stored and retained, and how long records are kept, so you don't store regulated or personal data longer than allowed.
- **File fields are text inputs:** the raw data, analysis, and supporting file fields currently take a file name or path as text, not an actual upload. If you expect users to attach real files, connect these fields to a real upload and storage mechanism and make sure file types and sizes are validated.
- **Certification wording:** the accuracy certification asks the submitter to vouch for the record. Make sure the person signing is actually authorized to do so in your workflow, and that a "Do Not Certify" submission is routed for review rather than silently accepted.