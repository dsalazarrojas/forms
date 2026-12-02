# Data Schema Assessment Questionnaire - Help Guide

## Purpose

This questionnaire is used by data owners, engineers, or analysts to record a point-in-time assessment of a data schema — what it models, where its data comes from, how often it changes, its current quality and lifecycle status, and what should happen next. Each submission assesses one schema so reviews can be compared over time.

## How To Complete This Form

Enter the schema's name, version, and a brief description of what it models, then select its type, data source, update frequency, quality, owner, and status. Add the last and next review dates if known, and use the findings and recommendations fields to record what the assessment concluded and what actions should follow.

## Field-by-Field Explanation

* **Schema Name** (`schema_name`, text, required): The name or identifier of the schema being assessed.
* **Schema Version** (`schema_version`, text, required): The current version, for example 2.1.
* **Brief Description of the Schema** (`schema_description`, text, required): What the schema models and where it is used.
* **Schema Type** (`schema_type`, select_one, required): Relational, API or message, warehouse or analytics, or other.
* **Primary Data Source** (`data_source`, text, required): Where the data comes from.
* **How often does the data change?** (`update_frequency`, select_one, required): Real-time, daily, weekly, monthly, or on demand.
* **Overall Data Quality** (`data_quality`, select_one, required): High, moderate, or low.
* **Schema Owner or Owning Team** (`schema_owner`, text, required): The responsible person or team.
* **Current Status** (`schema_status`, select_one, required): Active, draft, deprecated, or retired.
* **Last Review Date** (`review_date`, date, optional): When the schema was last reviewed.
* **Next Planned Review Date** (`next_review_date`, date, optional): When the next review is scheduled.
* **Key Findings From This Assessment** (`assessment_findings`, text, optional): Main findings — what is working and what needs attention.
* **Recommendations and Next Steps** (`recommendations`, text, optional): Concrete actions or decisions from the assessment.

## Before Publishing

This form supports internal data governance; it does not by itself certify that a schema is correct, compliant, or production-ready. Make clear who will see the assessments and how they feed into change control, and do not promise downstream guarantees from a single questionnaire. The Yes and No placeholders that previously appeared for type, frequency, and status have been replaced with real categories — verify they match the types and statuses your organization actually uses before publishing, and adjust the option lists if needed.

## Tips

* Complete one form per schema version so the version field remains a reliable audit trail.
* Schedule the next review date at the time you submit the assessment — overdue reviews are a common source of schema drift.
