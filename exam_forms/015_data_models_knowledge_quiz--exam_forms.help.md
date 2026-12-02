# Data Models Knowledge Quiz - Help Guide
## Purpose
This quiz tests a learner's understanding of core data modeling concepts, including entities, relationships, keys, and normalization. Instructors or course admins share it with students to check comprehension after a data modeling lesson. The form collects the student's name and email (optional), their answers to eight multiple-choice questions, and any comments.

## How To Complete This Form

1. (Optional) Enter your name in the "Your Name" field.
2. (Optional) Enter your email in the "Your Email" field.
3. Answer each of the eight questions by choosing the best option.
4. (Optional) Add any comments in the "Comments" field, then submit.

## Field-by-Field Explanation

* **Your Name** (`respondent_name`, text, optional): The name of the person taking the quiz.
* **Your Email** (`respondent_email`, email, optional): An email address to return results to.
* **1. What does an entity in a data model represent?** (`q_entity`, select_one, required): The core concept being modeled.
* **2. What does a relationship in an entity-relationship model describe?** (`q_relationship`, select_one, required): How entities connect to one another.
* **3. What is a primary key used for?** (`q_primary_key`, select_one, required): The purpose of a primary key.
* **4. What is a foreign key?** (`q_foreign_key`, select_one, required): How tables reference each other.
* **5. What does normalization aim to achieve?** (`q_normalization`, select_one, required): The goal of normalization.
* **6. What is a one-to-many relationship?** (`q_one_to_many`, select_one, required): Cardinality between two tables.
* **7. Which of the following is an example of a derived attribute?** (`q_derived_attribute`, select_one, required): Attributes computed from stored values.
* **8. What does a data model describe before a database is built?** (`q_model_purpose`, select_one, required): The role of a data model in design.
* **Comments** (`comments`, note, optional): Any comments about the quiz or your answers.

## Before Publishing
Review each question and answer option for accuracy before publishing, since wrong answers can mislead learners. If the quiz is graded, decide the passing score and tell students how results will be returned, because the form itself does not calculate or report a score. If students must be identified for a grade, make the name and email fields required instead of optional. Do not present this quiz as an official certification or professional credential.
