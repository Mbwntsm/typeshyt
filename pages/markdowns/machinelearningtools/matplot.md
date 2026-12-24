

# Matplotlib for Machine Learning 

Matplotlib will help you visualize data, understand patterns and communicate what your ML model has learned.


## Lesson 1: What is Matplotlib?

Matplotlib is a Python library used to create graphs, charts and visualizations.

Imagine you have a dataset containing students' study hours and marks.

You can use Matplotlib to visualize:

- Study hours versus marks.
- Distribution of student ages.
- Relationship between two variables.
- Model predictions versus actual values.
- Training errors and model performance.

### Why is visualization important in ML?

Because sometimes a graph reveals something that is difficult to understand just by looking at numbers.


## Lesson 2: Install and Import Matplotlib

pip install matplotlib


Run:

```python
import matplotlib.pyplot as plt

print("Matplotlib is ready!")
````

Let's understand:
```
- `matplotlib` is the library.
- `pyplot` is its plotting interface.
- `plt` is the standard nickname.
```

## Lesson 3: Your First Graph

Let's create a simple graph.

python

```python
import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [10, 20, 30, 40, 50]

plt.plot(x, y)

plt.show()
```

### What does this graph show?

As X increases, Y also increases.

### Understanding the code
```text
| Function | Purpose |
| --- | --- |
| `plt.plot()` | Creates a line graph |
| `plt.show()` | Displays the graph |
| `plt.xlabel()` | Adds X-axis label |
| `plt.ylabel()` | Adds Y-axis label |
| `plt.title()` | Adds graph title |
```
Let's improve our graph:

python

```python
plt.plot(x, y)

plt.xlabel("Study Hours")
plt.ylabel("Marks")

plt.title("Study Hours vs Marks")

plt.show()
```

## Lesson 4: Important Types of Graphs

These are the graphs you should understand for Machine Learning.

### 1. Line Plot

Used to visualize changes or trends.

python

```python
days = [1, 2, 3, 4, 5]
sales = [100, 150, 130, 200, 250]

plt.plot(days, sales)

plt.xlabel("Days")
plt.ylabel("Sales")
plt.title("Daily Sales")

plt.show()
```

ML Application: Visualizing training loss over epochs.

### 2. Bar Chart

Used to compare categories.

python

```python
students = ["Rahul", "Priya", "Amit", "Sneha"]
marks = [85, 92, 76, 88]

plt.bar(students, marks)

plt.xlabel("Students")
plt.ylabel("Marks")
plt.title("Student Marks")

plt.show()
```

ML Application: Comparing model accuracy.

### 3. Scatter Plot

Extremely important for ML.

Used to visualize relationships between two numerical variables.

python

```python
hours = [1, 2, 3, 4, 5, 6]
marks = [20, 35, 40, 55, 65, 80]

plt.scatter(hours, marks)

plt.xlabel("Study Hours")
plt.ylabel("Marks")
plt.title("Study Hours vs Marks")

plt.show()
```

ML Application: Understanding relationships between features before training a model.

### 4. Histogram

Used to understand the distribution of numerical data.

python

```python
ages = [18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 30]

plt.hist(ages, bins=5, edgecolor="black")

plt.xlabel("Age")
plt.ylabel("Frequency")
plt.title("Age Distribution")

plt.show()
```

ML Application: Understanding how features such as Age and Fare are distributed.

### 5. Pie Chart

Used to visualize proportions.

python

```python
labels = ["Survived", "Not Survived"]
values = [342, 549]

plt.pie(values, labels=labels, autopct="%1.1f%%")

plt.title("Titanic Survival Distribution")

plt.show()
```

ML Application: Understanding the proportion of different classes in a classification dataset.

## Lesson 5: Customize Your Graphs

Matplotlib gives you control over graph appearance.

python

```python
x = [1, 2, 3, 4, 5]
y = [10, 20, 30, 40, 50]

plt.plot(
    x,
    y,
    color="red",
    marker="o",
    linestyle="--",
    linewidth=2,
    label="Marks"
)

plt.xlabel("Hours")
plt.ylabel("Marks")
plt.title("Study Performance")

plt.legend()
plt.grid(True)

plt.show()
```

### Some Useful Customization Options
```text
| Parameter | Purpose |
| --- | --- |
| `color` | Line or marker color |
| `marker` | Shape of data points |
| `linestyle` | Line style |
| `linewidth` | Line thickness |
| `label` | Name displayed in legend |
| `grid()` | Adds grid lines |
| `legend()` | Displays legend |
```
## Lesson 6: Matplotlib with Pandas – Titanic Dataset

Now comes the interesting part\!

Let's connect Matplotlib with the Titanic dataset we've been learning.

If your previous Colab notebook still has `df`, you can reuse it. Otherwise:

python

```python
import pandas as pd
import matplotlib.pyplot as plt

url = "https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv"

df = pd.read_csv(url)
```

### Example 1: Passenger Age Distribution

python

```python
plt.hist(df["Age"].dropna(), bins=20, edgecolor="black")

plt.title("Titanic Passenger Age Distribution")
plt.xlabel("Age")
plt.ylabel("Number of Passengers")

plt.show()
```

What are we doing?

- `df["Age"]` selects the Age column.
- `.dropna()` excludes missing ages.
- `plt.hist()` creates a histogram.

### Example 2: Survival Comparison

python

```python
survival = df["Survived"].value_counts().sort_index()

plt.bar(
    ["Not Survived", "Survived"],
    survival.values
)

plt.title("Titanic Survival Count")
plt.ylabel("Number of Passengers")

plt.show()
```

This helps us understand how many passengers survived and how many did not.

### Example 3: Age Versus Ticket Fare

python

```python
plt.scatter(df["Age"], df["Fare"], alpha=0.5)

plt.xlabel("Age")
plt.ylabel("Fare")
plt.title("Age vs Ticket Fare")

plt.show()
```

This lets us visually investigate whether age and ticket fare are related.

## Lesson 7: Matplotlib in Machine Learning

Matplotlib is especially useful after training your ML model.

For example, suppose your model predicts house prices.

You can compare actual and predicted values:

python

```python
actual = [100, 200, 300, 400]
predicted = [110, 190, 310, 380]

plt.scatter(actual, predicted)

plt.xlabel("Actual Prices")
plt.ylabel("Predicted Prices")

plt.title("Actual vs Predicted")

plt.show()
```

### Other Important ML Visualization Applications
```text
| Visualization | Why We Use It |
| --- | --- |
| Scatter plot | Feature relationships |
| Histogram | Feature distributions |
| Confusion matrix | Classification performance |
| Learning curve | Model learning behaviour |
| Actual vs predicted | Regression performance |
| Loss curve | Training progress |
```
## Lesson 8: Your Complete Python ML Toolkit

You've now been introduced to four essential libraries.

### 1. Pandas

Data Manipulation

- Read datasets.
- Clean data.
- Filter and organize datasets.

### 2. NumPy

Numerical Computing

- Arrays.
- Matrices.
- Mathematical operations.

### 3. Scikit-learn

Machine Learning

- Training.
- Predictions.
- Model evaluation.

### 4. Matplotlib

Data Visualization

- Graphs.
- Patterns.
- Model performance.



### Next : Titanic Survival Prediction


```text
1. Load the dataset using Pandas.
2. Explore it using Pandas and NumPy.
3. Visualize patterns using Matplotlib.
4. Clean missing values.
5. Prepare features using Scikit-learn.
6. Train Logistic Regression.
7. Train Random Forest.
8. Evaluate and compare both models.

```