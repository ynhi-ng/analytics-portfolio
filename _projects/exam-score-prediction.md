---
title: "Exam Score Prediction"
excerpt: "Predicting student exam scores with LASSO and XGBoost."
date: 2025-10-20
status: complete
category: ml
tools: "R, caret, glmnet, xgboost"
repo_url: "https://github.com/ynhi-ng/data-science-projects/tree/main/exam-score-prediction"
---

**Status:** Complete · **Tools:** {{ page.tools }}

[View code]({{ page.repo_url }})

## Data & methodology

- One-hot encoded features, 70/30 holdout
- LASSO and XGBoost compared by RMSE

## Limits & next steps

- Limited validation beyond the holdout set
