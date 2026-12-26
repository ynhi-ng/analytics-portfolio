---
title: "Broadway Box Office Dashboard"
excerpt: "RShiny dashboard of weekly Broadway grosses (2005–2025), including the COVID collapse and recovery."
date: 2025-08-01
status: complete
category: dashboard
tools: "R, Shiny, plotly, dplyr"
repo_url: "https://github.com/ynhi-ng/data-science-projects/tree/main/broadway-box-office"
visual_image: /assets/images/projects/broadway-box-office.svg
order: 3
short: "Broadway"
icon: "★"
colour: "#f0c75e"
tags: ["Dashboard", "R"]
question: "How did Broadway fall and recover around 2020?"
---

## Problem & context

Journalists and analysts need a fast way to see which Broadway shows lead the
week, how full houses are running, and how the market moved over two decades, especially through the 2020 shutdown and recovery.

## Data & methodology

- Weekly box office grosses (2005–present)
- RShiny app: current-week snapshot, top-10 charts, leaderboard, trend explorer

## Limits & next steps

- Weekly aggregates only; no ticket-level microdata
- Local RShiny run only
