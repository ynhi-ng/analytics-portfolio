---
title: "Statistics foundations: data, probability and models"
excerpt: "A working tour of descriptive statistics, probability, distributions, inference and statistical modelling."
categories:
  - statistics
---

Statistics helps answer two different questions: *what does this data look like?* and
*what can it tell us beyond the rows we have?*

## 1. Types of data

The type of a variable decides which summaries and models make sense.

| Type | Example | Sensible summary |
|---|---|---|
| Nominal (unordered categories) | Country | Counts, mode |
| Ordinal (ordered categories) | Satisfaction rating | Median, proportions |
| Discrete (counts) | Orders per customer | Mean, median |
| Continuous (measurements) | Session length | Mean, standard deviation, quantiles |

## 2. Descriptive statistics

**Centre**

- **Mean:** the sum divided by the number of values. Sensitive to extreme values.
- **Median:** the middle value. Resistant to extreme values.
- **Mode:** the most frequent value.

**Spread**

- **Variance:** the average squared distance from the mean (divide by n − 1 for a sample).
- **Standard deviation:** the square root of the variance, in the original units.
- **Interquartile range (IQR):** the width of the middle 50% of values.

**A small example**

```python
import pandas as pd

x = pd.Series([2, 3, 3, 4, 5, 5, 5, 6, 7, 30])
x.mean()                             # 7.0
x.median()                           # 5.0
x.std()                              # 8.22
x.quantile(0.75) - x.quantile(0.25)  # 2.5
```

One value (30) pulls the mean higher than eight of the ten values. The median and IQR
barely notice it.

## 3. Probability

Probability measures how likely an event is, from 0 (impossible) to 1 (certain). It is the
language behind distributions, inference and models.

**Basic rules**

| Rule | Formula | In words |
|---|---|---|
| Complement | P(not A) = 1 − P(A) | The chance something does not happen |
| Addition | P(A or B) = P(A) + P(B) − P(A and B) | Don't count the overlap twice |
| Multiplication | P(A and B) = P(A) × P(B given A) | One event, then the other |
| Independence | P(A and B) = P(A) × P(B) | Knowing A tells you nothing about B |

**Conditional probability** is the chance of A once we know B happened:
P(A given B) = P(A and B) / P(B), where P(B) is above zero.

**Bayes' theorem** turns the condition around:

P(A given B) = P(B given A) × P(A) / P(B)

**Worked example.** A condition affects 1% of people. A test detects 95% of cases, and
gives a false positive for 5% of people without it. If someone tests positive, how likely
are they to have the condition?

| Out of 10,000 people | Test positive |
|---|---|
| 100 have the condition | 95 |
| 9,900 do not | 495 |

So the chance is 95 / (95 + 495), or about **16%**. The condition is rare, so false
positives outnumber true ones. Ignoring this is called **base rate neglect**.

**Random variables** give numbers to outcomes. The **expected value** is the long-run
average: for a fair six-sided die it is 3.5, even though no single roll gives 3.5.

## 4. Distributions

A distribution describes which values occur and how often. Look at its **shape** (one
peak or several), **skew** (a long tail to one side) and **outliers**.

| Distribution | Describes | Example |
|---|---|---|
| Normal | Symmetric, bell-shaped values | Measurement error |
| Binomial | Successes in a fixed number of independent trials | Clicks out of 100 visitors |
| Poisson | Counts of events in an interval, at a steady rate | Support requests per hour |
| Exponential | Waiting time between such events | Minutes until the next request |
| Log-normal | Positive values with a long right tail | Spending per customer (often) |

For a normal distribution, about 68% of values lie within one standard deviation of the
mean and about 95% within two.

Always plot the data. Very different datasets can share the same mean and variance.

## 5. From sample to population

We usually measure a **sample** and want to say something about a **population**.

- **Sampling bias:** if the sample was not collected fairly, a bigger one does not fix it.
- **Standard error:** how much an estimate would vary between samples. For a mean it is
  roughly the standard deviation divided by the square root of n.
- **Central limit theorem:** for independent observations with finite variance, the
  distribution of the sample mean approaches a normal shape as the sample grows.
- **Confidence interval:** a range built by a method that captures the true value in a
  stated share of repeated samples, for example 95%.
- **p-value:** the probability of a result at least this extreme *if the null hypothesis
  were true*. It is not the probability that the null hypothesis is true.

A result can be statistically significant and too small to matter. Report the effect size.

## 6. Statistical modelling

A model is a simplified description of how an outcome relates to other variables:
**outcome = pattern + noise**.

| Model | Outcome | Example question |
|---|---|---|
| Linear regression | A number | How does study time relate to exam score? |
| Logistic regression | Yes or no | Is this forum post about the course? |
| Poisson regression | A count | What affects the number of visits? |
| Mixed-effects model | Repeated or grouped data | Do effects differ between classes? |

**Steps**

1. State the question: explain or predict?
2. Explore the data.
3. Choose a model that matches the outcome.
4. Fit it.
5. Check its assumptions, starting with the residuals.
6. Validate on data it has not seen.
7. Report the estimates, the uncertainty and the limits.

**Common traps**

- Correlation does not show causation.
- A model can memorise noise (**overfitting**).
- Testing many things makes false positives likely.
- Predicting outside the range of the data is risky.

## Questions to take into a project

1. What does one row represent?
2. Who or what is missing from the data?
3. What does the distribution look like?
4. How uncertain is the estimate?
5. Would the conclusion survive a different reasonable method?

## Further reading

- *OpenIntro Statistics*, Diez, Çetinkaya-Rundel and Barr.
- *An Introduction to Statistical Learning*, James, Witten, Hastie and Tibshirani.

<!-- Ideas to elaborate:
     - an example from one of my projects for each section
     - a histogram comparing mean and median on skewed data
     - explain vs predict, with my classification project
-->
