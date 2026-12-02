# Candidate Model Evaluation Form - Help Guide

## Purpose

This form is used by data and engineering teams to evaluate a candidate AI or machine learning model before deciding whether to adopt it. It collects the evaluator's details, the model name and version, the intended use case, and ratings for accuracy, speed, reliability, and ease of use, along with the evaluation methods applied and an overall recommendation. The completed form becomes the written record of the evaluation, supporting the rollout decision and any later review.

## How To Complete This Form

1. Enter your name and the evaluation date.
2. Identify the model you are evaluating, including its name, version, and the purpose it would serve.
3. Rate the model on accuracy, speed, reliability, and ease of use using the five-point scale.
4. Select the methods you used to test the model and record your overall recommendation.
5. Add any comments or follow-up actions, then submit the form.

## Field-by-Field Explanation

* **Evaluator Name**: Who completed the evaluation, so others can follow up.
* **Evaluation Date**: When the evaluation was performed.
* **Model Name**: The name or identifier of the model under review.
* **Model Version**: The specific version or build tested, if known.
* **Evaluation Purpose**: What the model would be used for, which frames which criteria matter most.
* **Accuracy Rating**: How correct the model's outputs were on your test cases.
* **Speed and Latency Rating**: Whether response speed meets the requirements of the use case.
* **Reliability Rating**: How consistently the model performed across repeated runs.
* **Ease of Use Rating**: How straightforward the model is to integrate, configure, and maintain.
* **Evaluation Methods Used**: The testing approaches behind your ratings, such as A/B testing or a benchmark dataset.
* **Overall Recommendation**: Your final call: production-ready, acceptable with improvements, or not recommended.
* **Comments and Findings**: Context on test conditions, strengths, and concerns.
* **Follow-Up Actions**: Fixes, retests, or additional work needed before a decision.

## Before Publishing

- Do not present a single evaluator's ratings as an official certification of the model — label the form as an internal evaluation record and require sign-off from a decision owner.
- Any accuracy or performance claims in the summary must be backed by the recorded evaluation methods and results; do not state benchmarks that were not actually run.
- If the model processes sensitive, personal, or regulated data, confirm data handling and privacy requirements are covered before testing or rollout.
- Keep completed evaluations on file as an audit trail and re-evaluate the model if the underlying data or requirements change.
