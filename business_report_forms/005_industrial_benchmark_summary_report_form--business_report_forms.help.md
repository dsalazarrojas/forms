# Industrial Benchmark Summary Report - Help Guide

## Purpose
This form submits one measured industrial performance benchmark — such as overall equipment effectiveness, energy per unit, or cost per unit — for a defined reporting period. It is used by operations analysts, plant managers, and continuous improvement teams to log results against a prior period, target, or peer group. The form captures the benchmark value and unit, company and facility context, measurement methodology, comparison figures, and the preparer's contact details so reviewers can follow up with questions.

## How To Complete This Form
1. Enter the Benchmark Title, your Company Name, and select the Industry that best fits the benchmark context.
2. Select the Benchmark Period Date, then enter the Current Benchmark Value and choose the Benchmark Unit it is measured in.
3. Optionally add the Benchmark Type, Measurement Frequency, Prior Period Value, Target or Industry Average Value, and Comparison Source or Peer Group for trend context.
4. Describe how the figure was calculated under Methodology and Data Source, add any exclusions or adjustments under Benchmark Notes, and complete the preparer and submission details before sending.

## Field-by-Field Explanation
* **Benchmark Title** (`benchmark_title`, text, required): Enter the name of the benchmark being reported, such as Overall Equipment Effectiveness or Energy per Unit.
* **Company Name** (`company_name`, text, required): Enter the legal name of the company submitting this report.
* **Industry** (`industry`, select_one, required): Choose Manufacturing, Energy and Utilities, Mining and Materials, Construction, Transportation and Logistics, or Other.
* **Benchmark Period Date** (`benchmark_date`, date, required): Select the end date of the period this benchmark covers.
* **Current Benchmark Value** (`benchmark_value`, number, required): Enter the measured value for this period, numbers only (for example, 87.5).
* **Benchmark Type** (`benchmark_type`, select_one, optional): Categorize the benchmark as Operational Efficiency, Quality, Safety, Cost or Financial, Environmental, or Other.
* **Benchmark Unit** (`benchmark_unit`, select_one, required): Select Percent (%), Units per Hour, Cost per Unit, Hours, or Other (specify in notes).
* **Measurement Frequency** (`benchmark_frequency`, select_one, optional): Select how often this benchmark is measured: Daily, Weekly, Monthly, Quarterly, or Annually.
* **Company Contact Email** (`company_email`, email, optional): Enter a company email for questions about this submission.
* **Company Phone Number** (`company_phone`, text, optional): Enter a phone number for follow-up on this report.
* **Company Website** (`company_website`, text, optional): Enter the company website URL, for example https://example.com.
* **Facility or Division Name** (`facility_name`, text, optional): Enter the plant, facility, or division the benchmark applies to if it is not company-wide.
* **Methodology and Data Source** (`methodology_notes`, note, optional): Briefly describe how the benchmark was calculated and which source system was used, such as MES, ERP, or manual count.
* **Benchmark Notes** (`benchmark_notes`, note, optional): Add context such as exclusions, adjustments, or events that affected this period.
* **Report Prepared By** (`contact_name`, text, required): Enter the full name of the person who prepared this report.
* **Preparer Email Address** (`contact_email`, email, required): Enter the preparer's email in case reviewers need clarification.
* **Preparer Phone Number** (`contact_phone`, text, optional): Enter a phone number for the report preparer.
* **Preparer Job Title** (`contact_title`, text, optional): Enter the preparer's job title, for example Operations Analyst.
* **Reporting Organization** (`reporting_organization`, text, optional): Enter the organization or department submitting the report if different from the Company Name.
* **Report Submission Date** (`report_date`, date, required): Select the date this report is being submitted.
* **Report Submission Time** (`report_time`, time, optional): Enter the time of submission for audit tracking.
* **Report Location** (`report_location`, text, optional): Enter the location where the report was prepared or the facility location.
* **Comparison Source or Peer Group** (`comparison_source`, text, optional): Enter the peer, baseline, or external source used for comparison, such as Industry Average 2024.
* **Prior Period Value** (`prior_period_value`, number, optional): Enter the benchmark value for the prior comparable period to give reviewers trend context.
* **Target or Industry Average Value** (`target_or_average_value`, number, optional): Enter the target, goal, or industry-average figure you are benchmarking against.

## Before Publishing
Decide whether submissions stay internal or are shared in a peer group, and say so on the page where you embed this form — respondents will assume external sharing unless told otherwise. Values entered here are self-reported: this form does not verify calculations, audit source data, or certify that figures from different companies or facilities are methodologically comparable, so state any verification steps your team performs separately. Review the Industry, Benchmark Unit, and Benchmark Type option lists and trim them to match your program, and link to your privacy notice explaining how company contact details are stored and who can see submitted figures.
