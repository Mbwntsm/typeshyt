## Lesson 1: What is Seaborn?

Seaborn is a Python library used for statistical data visualization.

It is built on top of Matplotlib and works very well with Pandas DataFrames.

For example, suppose you have a dataset containing:

- Passenger age.
- Gender.
- Ticket fare.
- Passenger class.
- Survival status.

Seaborn helps you discover relationships and patterns in that data.

### Matplotlib vs Seaborn
```
| Matplotlib | Seaborn |
|---|---|
| General-purpose plotting | Statistical visualization |
| More manual customization | Attractive defaults |
| More code for complex plots | Simpler statistical plots |
| Works with many data structures | Excellent Pandas integration |
```
**Remember:** Seaborn doesn't replace Matplotlib. Seaborn uses Matplotlib underneath, and you can use both together.

---

## Lesson 2: Install and Import Seaborn

Google Colab generally has Seaborn preinstalled.

```python
import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd

print(sns.__version__)
````



It's the standard nickname for Seaborn.

## Lesson 3: Load Our Titanic Dataset



python

```python
url = "https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv"

df = pd.read_csv(url)

df.head()
```

Now Seaborn can directly use our Pandas DataFrame.

## Lesson 4: Important Seaborn Plots

Let's learn the most useful plots for Machine Learning.

### 1. Scatterplot

Very important for ML.

Used to understand the relationship between two numerical variables.

python

```python
sns.scatterplot(
    data=df,
    x="Age",
    y="Fare"
)

plt.title("Age vs Fare")
plt.show()
```

ML Application: Discover relationships between features before training a model.

You can also differentiate passengers by survival:

python

```python
sns.scatterplot(
    data=df,
    x="Age",
    y="Fare",
    hue="Survived"
)

plt.show()
```

Here, `hue` assigns different colors to different survival classes.

### 2. Countplot

Used to count how many observations belong to each category.

python

```python
sns.countplot(
    data=df,
    x="Survived"
)

plt.title("Passenger Survival Count")
plt.show()
```

We can also compare survival by gender:

python

```python
sns.countplot(
    data=df,
    x="Sex",
    hue="Survived"
)

plt.title("Survival by Gender")
plt.show()
```

This helps us investigate whether survival rates differed between male and female passengers.

### 3. Histogram

Used to understand the distribution of numerical values.

python

```python
sns.histplot(
    data=df,
    x="Age",
    bins=20,
    kde=True
)

plt.title("Passenger Age Distribution")
plt.show()
```

What is `kde=True`?

KDE stands for Kernel Density Estimation.

It adds a smooth curve that helps visualize the distribution of values.

### 4. Boxplot

Very useful for data cleaning.

Boxplots help identify potential outliers and understand the spread of numerical data.

python

```python
sns.boxplot(
    data=df,
    x="Age"
)

plt.title("Age Distribution and Outliers")
plt.show()
```

Why is this important in ML?

Imagine your dataset contains house prices:

text

```text
20 lakh
25 lakh
30 lakh
35 lakh
500 crore
```

That last value might be unusual.

A boxplot helps you investigate unusual observations.

Remember: An outlier isn't automatically an error. You need to investigate it before removing it.

### 5. Barplot

Used to compare a numerical measurement across categories.

Let's investigate average survival by passenger class.

python

```python
sns.barplot(
    data=df,
    x="Pclass",
    y="Survived"
)

plt.title("Survival Rate by Passenger Class")
plt.show()
```

Interesting observation: Since `Survived` contains 0 and 1, its average represents the survival proportion.

### 6. Heatmap

Extremely important for ML.

A heatmap visualizes numerical values using colors.

One of its most useful applications is understanding correlation between features.

First calculate correlation:

python

```python
corr = df.select_dtypes(include="number").corr()

sns.heatmap(
    corr,
    annot=True,
    cmap="coolwarm"
)

plt.title("Feature Correlation")
plt.show()
```

Let's understand correlation:
```
| Correlation | Meaning |
| --- | --- |
| +1 | Perfect positive relationship |
| 0 | No linear relationship |
| -1 | Perfect negative relationship |
```
For example:

- Positive correlation: As one variable increases, another tends to increase.
- Negative correlation: As one variable increases, another tends to decrease.
- Near zero: Little linear relationship.

Why does this matter in ML?

Correlation helps us understand relationships between numerical features and identify potential multicollinearity.

Remember: Correlation does not prove causation.

### 7. Pairplot

This is one of the most interesting Seaborn functions.

It creates multiple plots showing relationships between numerical columns.

python

```python
sns.pairplot(
    df[["Age", "Fare", "Pclass", "Survived"]],
    hue="Survived"
)

plt.show()
```

Why is it useful?

Instead of creating separate scatterplots manually, you can explore relationships between several features together.

For large datasets, pairplots can become slow and crowded, so select a few useful columns.

## Lesson 5: Matplotlib + Seaborn Together

You can combine both libraries.

For example:

python

```python
plt.figure(figsize=(10, 5))

sns.histplot(
    data=df,
    x="Fare",
    bins=30,
    kde=True,
    color="blue"
)

plt.title("Titanic Ticket Fare Distribution")
plt.xlabel("Fare")
plt.ylabel("Frequency")

plt.show()
```

Here:

- `plt.figure()` controls the graph size.
- `sns.histplot()` creates the statistical visualization.
- `plt.title()` adds the title.
- `plt.show()` displays the result.

## Lesson 6: Important Seaborn Functions to Remember
```
| Function | Purpose |
| --- | --- |
| `sns.scatterplot()` | Relationship between two numerical variables |
| `sns.countplot()` | Count categorical observations |
| `sns.histplot()` | Numerical distribution |
| `sns.boxplot()` | Spread and potential outliers |
| `sns.barplot()` | Compare numerical estimates across categories |
| `sns.heatmap()` | Visualize matrices and correlations |
| `sns.pairplot()` | Explore multiple feature relationships |
| `sns.violinplot()` | Distribution and density across categories |
| `sns.lineplot()` | Trends and relationships |
```
## Lesson 7: Your Four Essential ML Libraries + Seaborn

Now you have five important libraries in your toolkit\!

### 1. Pandas

Data Manipulation and Cleaning

- Read datasets.
- Clean data.
- Filter and organize datasets.

### 2. NumPy

Numerical Computing and Arrays

- Arrays.
- Matrices.
- Mathematical operations.

### 3. Scikit-learn

Machine Learning Algorithms

- Training.
- Predictions.
- Model evaluation.

### 4. Matplotlib

General-Purpose Visualization

- Graphs.
- Patterns.
- Model performance.

### 5. Seaborn

Statistical Visualization

- Statistical analysis.
- Feature relationships.
- Data distributions.

#
## What's Next? Let's Build Something\!

You've now covered the essential libraries:

- Pandas
- NumPy
- Scikit-learn
- Matplotlib
- Seaborn

My recommendation is to start applying all five instead of learning more libraries right now.

### Our First Complete Project: Titanic Survival Prediction

We'll use Google Colab and build everything from scratch:
```text
1. Load the Titanic dataset using Pandas.
2. Explore data using NumPy and Pandas.
3. Visualize survival patterns using Matplotlib and Seaborn.
4. Clean missing values.
5. Encode categorical features.
6. Split training and testing data.
7. Train Logistic Regression.
8. Train Random Forest.
9. Evaluate accuracy, precision, recall and F1-score.
10. Compare models and understand which performs better.
```


That's how you start becoming an actual Machine Learning practitioner\!
