# VLAN Knowledge Assessment - Help Guide

## Purpose
This assessment tests a network administrator's or engineering trainee's understanding of VLAN concepts, from the purpose of VLANs to trunking and tagging. Trainers use the score to see how ready an engineer is to configure VLANs on real network equipment. The form collects the participant's identity plus their answers on core VLAN topics and their self-assessed confidence.

## How To Complete This Form
1. Enter your name and work email so your results can be matched to your record.
2. Answer each multiple-choice question by selecting the single best option - there are no trick questions, and each has one correct answer.
3. Rate your hands-on confidence with configuration at the "How comfortable are you configuring VLANs end to end?" field.
4. Add optional notes about your experience, then submit.
5. Take the assessment honestly and without reference material until you are done, since it measures your current knowledge rather than search skill.

## Field-by-Field Explanation
* **Participant Name** (`participant_name`, `text`, required): Your name for the results record.
* **Participant Email** (`participant_email`, `email`, required): Where results and follow-up can be sent.
* **What is the primary purpose of a VLAN?** (`vlan_purpose`, `select_one`, required): Tests understanding of logical segmentation of broadcast domains.
* **How is a VLAN different from a LAN?** (`vlan_lan_difference`, `select_one`, required): Distinguishes logical grouping of devices from physical network boundaries.
* **Which of these is a benefit of using VLANs?** (`vlan_benefits`, `select_one`, required): Checks that you can identify what VLANs actually improve.
* **What is the purpose of VLAN trunking?** (`vlan_trunking`, `select_one`, required): Confirms knowledge of carrying multiple VLANs over one link.
* **Which protocol is used to tag frames as belonging to a VLAN?** (`vlan_tagging`, `select_one`, required): Tests recognition of IEEE 802.1Q.
* **Which VLAN is normally the default management VLAN on many switches?** (`vlan_default_management`, `select_one`, required): Checks the common default management VLAN.
* **How comfortable are you configuring VLANs end to end?** (`config_confidence`, `select_one`, required): Self-assessment of hands-on configuration comfort.
* **Assessment Notes** (`assessment_notes`, `text`, optional): Context on your networking experience or any question you were unsure about.
* **Additional Comments** (`additional_comments`, `text`, optional): Anything else to share with the trainer.

## Before Publishing
Review the answer key before publishing to make sure only one option is definitively correct for each question, and adjust wording if your switches or vendor use different defaults, especially for the management-VLAN question. Decide how the assessment results are graded, who can see scores, and how long the answers and participant emails are retained. If the assessment is used for training or certification decisions, set a passing threshold in advance and share it. Avoid giving the impression that passing guarantees the participant is qualified to configure production networks unsupervised - treat it as a knowledge check only.