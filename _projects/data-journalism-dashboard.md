---
title: "Data Journalism Dashboard"
excerpt: "RShiny data story dashboard exploration of media/GenAI themes — volume, topic mix, growth, and correlations."
date: 2025-06-15
status: complete
category: dashboard
tools: "R, Shiny, plotly, DT"
repo_url: "https://github.com/ynhi-ng/data-science-projects/tree/main/data-journalism"
visual_image: /assets/images/projects/data-journalism-dashboard.svg
order: 4
short: "Media"
icon: "¶"
colour: "#8fc3e8"
tags: ["Dashboard", "R"]
question: "How has the news story about GenAI changed?"
---

## Problem & context

How did AI / GenAI themes evolve in media coverage: in volume, topic mix, and
relationship to GenAI milestone events. Audience: journalists who cover the technical segment.

## Data & methodology

- The Guardian Open Platform API for news content, arXiV Research papers - Pre-aggregated into multiple CSVs 
- RShiny dashboard (`dashboard.R`) for interactive charts and tables

## Limits & next steps

- Upstream article corpus / NLP code not shipped in this folder
- Local RShiny run only
- Hosting a live demo page would improve this project further
