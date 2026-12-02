# MVP Review Checklist - Help Guide
## Purpose
This checklist lets a product owner or reviewer evaluate whether a minimum viable product is ready to launch. It is completed by whoever owns the review - typically the product manager, tech lead, or the stakeholder responsible for the release decision. It collects ratings for usability, reliability, and performance, notes on security concerns and launch blockers, and an overall go/no-go recommendation.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Reviewer Name**, the **Product Name**, and the **Review Date**.
2. Note the **Scope of This MVP** so the review is judged against what was actually in scope.
3. Select the **Core Features That Work** from the list.
4. Indicate whether there are **Blocking Issues** that prevent shipping.
5. Rate the product on **Usability**, **Reliability**, **Performance**, and **Data Accuracy**.
6. Add any **Security Concerns** and **Launch Blockers** in your own words.
7. Suggest **Priorities for the Next Iteration**, then make an **Overall Recommendation**.
8. Add **Additional Comments** if needed and submit.

## Field-by-Field Explanation
* **What This Checklist Is For** (`introduction`, `note`, optional): Introductory text that explains the review process.
* **Reviewer Name** (`reviewer_name`, `text`, optional): Who is completing this review.
* **Product Name** (`product_name`, `text`, required): The name of the MVP being reviewed.
* **Review Date** (`review_date`, `date`, optional): The date this review is completed.
* **Scope of This MVP** (`mvp_scope`, `text`, optional): Which features were in scope for this MVP round.
* **Core Features That Work** (`core_features_status`, `select_multiple`, optional): Every core feature that functioned correctly in your test.
* **Blocking Issues** (`blocking_issues`, `select_one`, optional): Whether any issue prevents the MVP from shipping.
* **Usability Rating** (`usability_rating`, `select_one`, required): How easy the product was to use, 1 to 5.
* **Reliability Rating** (`reliability_rating`, `select_one`, required): How stable the product felt, 1 to 5.
* **Performance Rating** (`performance_rating`, `select_one`, required): Load times and responsiveness, 1 to 5.
* **Data Accuracy Rating** (`data_accuracy_rating`, `select_one`, optional): How accurate the data shown to users was, 1 to 5.
* **Security Concerns** (`security_concerns`, `text`, optional): Security issues you noticed during testing.
* **Launch Blockers** (`launch_blockers`, `text`, optional): Anything that must be fixed before launch.
* **Priorities for the Next Iteration** (`next_iteration_priorities`, `text`, optional): What to build or improve in the next round.
* **Overall Recommendation** (`overall_recommendation`, `select_one`, required): The go/no-go recommendation for this MVP.
* **Additional Comments** (`additional_comments`, `text`, optional): Anything else the team should know.

## Tips

* Complete the review against the features that were in scope - do not penalize the MVP for features that were deliberately left out.
* Take a few minutes to actually test the core task flow before rating usability and reliability.
* Be specific in the Launch Blockers field so the team can act on the review.

## Before publishing

* Decide who should fill this out (product owner, reviewers, or both) and whether multiple reviews per product should be allowed.
* If reviews are collected from external testers, be clear that a high rating here does not guarantee a launch date - this is an internal assessment tool.
* Consider whether you want to track review dates and reviewer names for a sign-off trail; make those fields required if you do.
* If the form is used for a real release gate, pair it with the team's actual checklist of acceptance criteria rather than replacing it.
