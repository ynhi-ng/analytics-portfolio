---
title: "E-Commerce Sales Report"
excerpt: "Customer segmentation and a product recommender for a UK online retailer, published as an interactive HTML report."
date: 2025-10-01
status: complete
category: eda
tools: "Python, scikit-learn, pandas, Chart.js"
repo_url: "https://github.com/ynhi-ng/data-science-projects/tree/main/ecommerce"
demo_url: "/assets/reports/ecommerce/index.html"
visual_image: "/assets/images/projects/ecommerce.png"
order: 1
short: "Sales"
icon: "£"
colour: "#f3a6c0"
tags: ["Analysis", "Python"]
question: "Who are the customers, and what drives revenue?"
---

## Problem & context

A transaction logs from the UK gift retailer. This project answers these questions: Who are the customers, which products drive revenue, and can we recommend related items from descriptions alone?


## Data & methodology

- UCI Online Retail (Dec 2010–Dec 2011)
- Combine K-means and RFM framework for customer segments
- TF-IDF + cosine similarity recommender on product text
- Static interactive report powered by Chart.js (`index.html` + `data.js`)

## Limits & next steps

- Single retailer and time window; segments may not present the entire country
