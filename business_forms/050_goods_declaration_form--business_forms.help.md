# Goods Declaration Form - Help Guide

## Purpose

This form collects the details needed to declare goods being imported or exported to customs or a freight broker. It is used by business owners, importers, or their agents to describe goods, origin, value, and import date so the declaration can be prepared accurately.

## How To Complete This Form

1. Enter the declarant name and, if applicable, the registered business name.
2. Describe the goods in detail, select a goods category, and enter the country of origin.
3. Provide the declared value, currency, and date of import; add a customs reference number if you already have one and any additional details before submitting.

## Field-by-Field Explanation

* **Declarant Name** (`declarant_name`, text, required): Person or entity responsible for the declaration.
* **Business Name** (`business_name`, text, optional): Registered business name when the declarant is acting for a company.
* **Goods Description** (`goods_description`, note, required): What the goods are, including type, quantity, and packaging.
* **Goods Category** (`goods_category`, select one, required): Commercial Merchandise, Personal Effects, Samples, Raw Materials, or Other.
* **Country of Origin** (`country_of_origin`, text, required): Where the goods were made or produced.
* **Customs Reference Number** (`customs_reference`, text, optional): Prior reference or entry number if already issued.
* **Declared Value** (`declared_value`, number, required): Total monetary value of the goods.
* **Currency** (`currency`, select one, required): Currency for the declared value (USD, EUR, GBP, MXN, Other).
* **Date of Import** (`import_date`, date, required): Expected or actual border-crossing date.
* **Additional Details** (`additional_details`, note, optional): Broker notes, HS code hints, or handling instructions.

## Before Publishing

This form captures information to *prepare* a declaration — it does not file with any customs authority and does not guarantee clearance, duty calculation, or legal compliance. Replace generic currency options with the currencies you actually accept, and add the tariff/HS code and Incoterms fields your broker requires if this will be used operationally. Verify all values against commercial invoices, packing lists, and origin certificates before submission, and ensure data handling meets your privacy obligations for trade data. Route submissions securely and retain them per your record-keeping policy; declarants remain responsible for accuracy.
