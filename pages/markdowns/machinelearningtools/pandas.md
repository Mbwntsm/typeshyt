# Pandas for Machine Learning

## 1. What is Pandas?

Pandas is a Python library used to manipulate, analyze, clean, and organize data.

Imagine you have a dataset containing information about students:

```` markdown
| Name | Age | Marks |
|---|---|---|
| Rahul | 20 | 85 |
| Priya | 21 | 92 |
| Amit | 19 | 76 |
| Sneha | 20 | 88 |
 
```` 
Now imagine you want to:

- Find students who scored more than 80.
- Calculate the average marks.
- Find missing values.
- Remove duplicate records.
- Select only the Age and Marks columns.

Pandas makes all of this easy.

Think of Pandas as a powerful tool for working with spreadsheet-like data using Python.


---

## 2. Why Do We Need Pandas in Machine Learning?

This is the most important part.

Machine Learning models don't magically understand raw data.

Before training a model, we usually need to prepare the dataset.

Imagine you want to build an ML model that predicts house prices.

Your dataset might look like this:
``` markdown
| Area (sq ft) | Bedrooms | Age | Price |
|---|---|---|---|
| 1000 | 2 | 5 | 40 lakh |
| 1500 | 3 | 8 | 60 lakh |
| 1200 | 2 | | 48 lakh |
| 2000 | 4 | 10 | 90 lakh |

````
Notice that one value is missing!

We need to clean this data before feeding it to a machine learning model.

This is where Pandas comes in.

### The Machine Learning Workflow

```text
Raw Dataset
(CSV, Excel, Database, etc.)
        |
        v
     Pandas
(Read, Explore, Clean and Organize Data)
        |
        v
  Preprocessing
(Encoding, Scaling, Feature Preparation)
        |
        v
Machine Learning Model
(Training and Prediction)
````

So, Pandas is one of the most important tools in the data preparation stage.

## 3. Install Pandas

First, you need Python installed.

Open your terminal or VS Code terminal and run:

bash

```bash
pip install pandas numpy scikit-learn
```

Now import Pandas into Python:

python

```python
import pandas as pd
```

### Let's understand this:

- `import` means we are bringing a library into our program.
- `pandas` is the library name.
- `as pd` gives it a short nickname.
- We use `pd` because it's the standard convention.

## 4. The Two Most Important Pandas Data Structures

Pandas has two major data structures:

### A. Series

A Series is a one-dimensional collection of data.

Think of it as a single column in Excel.

python

```python
import pandas as pd

marks = pd.Series([85, 92, 76, 88])

print(marks)
```

Output:

text

```text
0    85
1    92
2    76
3    88
dtype: int64
```

### Here:

- Left side = Index.
- Right side = Values.
- `int64` = Integer data type.

### B. DataFrame

A DataFrame is a two-dimensional table containing rows and columns.

This is what you'll use most often in machine learning.

python

```python
import pandas as pd

data = {
    "Name": ["Rahul", "Priya", "Amit", "Sneha"],
    "Age": [20, 21, 19, 20],
    "Marks": [85, 92, 76, 88]
}

df = pd.DataFrame(data)

print(df)
```
``` markdown
Output:

|  | Name | Age | Marks |
| --- | --- | --- | --- |
| 0 | Rahul | 20 | 85 |
| 1 | Priya | 21 | 92 |
| 2 | Amit | 19 | 76 |
| 3 | Sneha | 20 | 88 |
```
Here, `df` is our DataFrame.

### Remember:

- Series = One-dimensional.
- DataFrame = Two-dimensional.

In ML projects, you'll work with DataFrames very frequently.

## 5. Your First Pandas Operations

Let's practice with our student dataset.

python

```python
import pandas as pd

data = {
    "Name": ["Rahul", "Priya", "Amit", "Sneha"],
    "Age": [20, 21, 19, 20],
    "Marks": [85, 92, 76, 88]
}

df = pd.DataFrame(data)
```

### Operation 1: View the Dataset

python

```python
print(df)
```

### Operation 2: See the First Rows

python

```python
print(df.head())
```

By default, `head()` displays the first five rows.

### Operation 3: See the Last Rows

python

```python
print(df.tail())
```

### Operation 4: Check Dataset Dimensions

python

```python
print(df.shape)
```

Output:

text

```text
(4, 3)
```

This means:

- 4 rows.
- 3 columns.

### Operation 5: Get Column Names

python

```python
print(df.columns)
```

### Operation 6: Understand Data Types

python

```python
print(df.dtypes)
```

Output:

text

```text
Name     object
Age       int64
Marks     int64
```

### Why is this important?

Because machine learning algorithms generally need numerical inputs. We need to understand which columns are numerical and which are categorical.

## 6. Selecting Data from Pandas

This is extremely important for ML.

### Select One Column

python

```python
print(df["Marks"])
```

### Select Multiple Columns

python

```python
print(df[["Name", "Marks"]])
```

### Select Rows Using Conditions

python

```python
print(df[df["Marks"] > 80])
```

This returns students who scored more than 80.

### Select Rows Using iloc

python

```python
print(df.iloc[0])
```

Returns the first row.

python

```python
print(df.iloc[0:2])
```

Returns the first two rows.

### Select Using loc

python

```python
print(df.loc[0, "Name"])
```

Output:

text

```text
Rahul
```

### Remember:

- `loc` selects using index labels.
- `iloc` selects using integer positions.

## 7. Data Cleaning – The Real ML Application

Now we're getting into the important stuff.

Real-world datasets are rarely perfect.

They may contain:

- Missing values.
- Duplicate rows.
- Incorrect data types.
- Unnecessary columns.
- Incorrect values.

Let's understand how Pandas handles these problems.

### A. Detect Missing Values

python

```python
print(df.isnull())
```

To count missing values in each column:

python

```python
print(df.isnull().sum())
```

### B. Remove Missing Values

python

```python
df.dropna()
```

This removes rows containing missing values and returns a new DataFrame by default.

### C. Fill Missing Values

Suppose Age contains a missing value.

python

```python
df["Age"] = df["Age"].fillna(df["Age"].mean())
```

This replaces missing Age values with the average Age.

### D. Remove Duplicate Rows

python

```python
df.drop_duplicates()
```

### E. Change Data Types

python

```python
df["Age"] = df["Age"].astype(int)
```

This converts the Age column to integers.

### F. Remove Unnecessary Columns

python

```python
df = df.drop("Name", axis=1)
```

### Why might we remove Name in ML?

Because a student's name generally doesn't help predict their marks. We need useful features, not irrelevant information.

## 8. How Pandas Connects with an Actual ML Model

Let's put everything together.

Suppose we have this dataset:
``` markdown
| Hours\_Studied | Sleep\_Hours | Marks |
| --- | --- | --- |
| 2 | 6 | 45 |
| 4 | 7 | 60 |
| 6 | 8 | 75 |
| 8 | 7 | 90 |
| 3 | 6 | 55 |
```
We want to predict student marks based on study hours and sleep hours.

### Here:

- `Hours_Studied` = Feature.
- `Sleep_Hours` = Feature.
- `Marks` = Target.

### In ML terminology:

- `X` = Input features.
- `y` = Output/target.

Here's how we prepare the data using Pandas:

python

```python
import pandas as pd

data = {
    "Hours_Studied": [2, 4, 6, 8, 3],
    "Sleep_Hours": [6, 7, 8, 7, 6],
    "Marks": [45, 60, 75, 90, 55]
}

df = pd.DataFrame(data)

# Input features
X = df[["Hours_Studied", "Sleep_Hours"]]

# Target variable
y = df["Marks"]

print(X)
print(y)
```

Now let's train a simple ML model:

python

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()

model.fit(X, y)

prediction = model.predict([[5, 7]])

print(prediction)
```

We just used Pandas to prepare our data and Scikit-learn to train a machine learning model\!

### Important Concept

- Pandas prepares and organizes the data.
- Scikit-learn provides the machine learning algorithms.

## 9. Your Pandas Learning Roadmap

Here's the order I'd recommend following:

### 1. Pandas Fundamentals

- Series and DataFrame.
- Creating DataFrames.
- Reading CSV files.
- `head()`, `tail()`, `shape()`, `info()`, `describe()`.

### 2. Data Selection

- Selecting columns.
- `loc` and `iloc`.
- Filtering rows.
- Sorting data.

### 3. Data Cleaning

- Missing values.
- Duplicate values.
- Data types.
- `dropna()` and `fillna()`.

### 4. Data Analysis

- `mean()`, `median()`, `mode()`.
- `groupby()`.
- `value_counts()`.
- `corr()`.

### 5. Machine Learning Preparation

- Features and targets.
- Handling categorical variables.
- Missing-value strategies.
- Preparing X and y.
- Train-test splitting.

### 6. Real-World Project

- Load a real CSV dataset.
- Explore and clean it.
- Prepare features.
- Train a model.
- Evaluate predictions.

## 10. Final Takeaway

Pandas is one of the most important Python libraries for Machine Learning because it helps us:

- Load datasets.
- Explore and understand data.
- Clean missing and duplicate values.
- Select useful features.
- Prepare data for ML models.

### Remember:

> Pandas handles data preparation, while Scikit-learn handles machine learning algorithms.
