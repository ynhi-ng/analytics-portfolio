---
title: "Forum Post Classification"
excerpt: "Separating course-relevant forum posts from the rest using language features."
date: 2025-11-01
status: complete
category: ml
tools: "Python, pandas, scikit-learn"
repo_url: "https://github.com/ynhi-ng/data-science-projects/tree/main/content-classification"
visual_image: /assets/images/projects/content-classification.svg
order: 2
short: "Forum"
icon: "Aa"
colour: "#9b8cf0"
tags: ["Machine learning", "Python"]
question: "Can language alone tell which posts are about the course?"
---

## What I found

A regularised logistic regression reached a macro-F1 of 0.861 on the validation set, against 0.755 for a baseline that uses word count alone.

## Data & methodology

- LIWC language features for university forum posts, with train, validation and test splits
- Feature and label tables joined on an ID; data is not published

## Limits & next steps

- Part of the signal comes from post length
