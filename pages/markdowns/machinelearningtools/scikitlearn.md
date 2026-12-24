# Scikit-learn for Machine Learning

1. **Pandas** – to load, organize and clean data.
2. **NumPy** – to perform numerical calculations and work with arrays.
3. **Scikit-learn** – to build, train and evaluate Machine Learning models.

Let's learn Scikit-learn from scratch using Google Colab, and eventually build a complete ML model using our Titanic dataset.

---

## 1. What is Scikit-learn?

Scikit-learn is a Python library used to build Machine Learning models.

It provides tools for:

- Classification
- Regression
- Clustering
- Data preprocessing
- Model selection
- Model evaluation

For example, imagine you want to predict whether a Titanic passenger survived.

You give the model information such as:

- Age
- Gender
- Passenger class
- Ticket fare

The model learns patterns from historical passenger data and predicts survival.


---

## 2. Install and Import Scikit-learn

Google Colab generally comes with Scikit-learn installed.

Run this in a code cell:

```python
import sklearn

print(sklearn.__version__)
````

### Importing Individual Tools

python

```python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import accuracy_score
```

Don't worry about these imports yet. We'll understand them one by one.

## 3. Understand the Three Main Types of Machine Learning

Before using Scikit-learn, understand what problems it solves.

### 1. Regression

Predicts continuous numerical values.

Examples:

- Predicting house prices.
- Predicting salaries.
- Predicting temperatures.

### 2. Classification

Predicts categories or classes.

Examples:

- Spam or not spam.
- Survived or not survived.
- Positive or negative.

### 3. Clustering

Groups similar data points together without predefined labels.

Examples:

- Grouping customers according to purchasing behaviour.
- Grouping similar products.
- Customer segmentation.

Our Titanic project is a classification problem because we want to predict 0 or 1.

## 4. Your First Machine Learning Model

Let's build a simple model before moving to Titanic.

We'll use a small student dataset.

Our goal: Predict marks based on study hours.

### Step 1: Create a Dataset

python

```python
import pandas as pd

data = {
    "Hours": [1, 2, 3, 4, 5, 6, 7, 8],
    "Marks": [20, 30, 40, 50, 60, 70, 80, 90]
}

df = pd.DataFrame(data)

print(df)
```

### Step 2: Separate X and y

This is one of the most important concepts in Machine Learning.

python

```python
X = df[["Hours"]]

y = df["Marks"]
```

### What do these variables mean?

- `X` = Input features.
- `y` = Target/output we want to predict.

In our example:

- X contains study hours.
- y contains student marks.

### Step 3: Import Linear Regression

python

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
```

Here:

- `LinearRegression` is an ML algorithm.
- `model` is our model object.

### Step 4: Train the Model

python

```python
model.fit(X, y)
```

### What does `.fit()` do?

It trains the model using our input data and the correct answers.

The model learns the relationship between study hours and marks.

### Step 5: Make Predictions

python

```python
prediction = model.predict([[9]])

print(prediction)
```

Expected output:

text

```text
[100.]
```

Our model predicts approximately 100 marks for 9 study hours.

Congratulations\! You've just trained your first Machine Learning model\!

## 5. Understanding train\_test\_split()

Now comes a very important concept.

Suppose you train your model using all your data.

How will you know whether it performs well on data it has never seen?

We divide our dataset into two parts:

- Training data: Used to teach the model.
- Testing data: Used to evaluate the model.

### Dataset Splitting

text

```text
        Complete Dataset
               |
        -----------------
        |               |
        v               v
    Training Set    Testing Set
       80%              20%
```

### Code:

python

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)
```

### Understand the Parameters:
```
| Parameter | Meaning |
| --- | --- |
| `X` | Input features |
| `y` | Target values |
| `test_size=0.2` | 20% data for testing |
| `random_state=42` | Reproducible split |
```
### Then Train:

python

```python
model.fit(X_train, y_train)
```

### And Predict:

python

```python
y_pred = model.predict(X_test)
```

## 6. Model Evaluation

Training a model is not enough. We need to evaluate it.

### For Regression

We commonly use:

- MAE: Mean Absolute Error.
- MSE: Mean Squared Error.
- RMSE: Root Mean Squared Error.
- R²: Coefficient of determination.

Example:

python

```python
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score

print("MAE:", mean_absolute_error(y_test, y_pred))

print("MSE:", mean_squared_error(y_test, y_pred))

print("R2:", r2_score(y_test, y_pred))
```

### For Classification

We commonly use:

- Accuracy
- Precision
- Recall
- F1-score
- Confusion matrix

We'll learn these in detail when we build Titanic.

## 7. Important Scikit-learn Algorithms

These are algorithms you should eventually know.

### 1. Linear Regression

Predicts numerical values using a linear relationship.

python

```python
from sklearn.linear_model import LinearRegression
```

### 2. Logistic Regression

Used for classification.

python

```python
from sklearn.linear_model import LogisticRegression
```

### 3. Decision Tree

Makes predictions using a series of decision rules.

python

```python
from sklearn.tree import DecisionTreeClassifier
```

### 4. Random Forest

Combines multiple decision trees.

python

```python
from sklearn.ensemble import RandomForestClassifier
```

### 5. K-Nearest Neighbors (KNN)

Makes predictions based on nearby data points.

python

```python
from sklearn.neighbors import KNeighborsClassifier
```

### 6. Support Vector Machine (SVM)

Finds a decision boundary separating classes.

python

```python
from sklearn.svm import SVC
```

## 8. Important Preprocessing Tools

Before training a model, real-world data often needs preprocessing.

Scikit-learn provides tools for this.
```markdown
| Tool | Purpose |
| --- | --- |
| `StandardScaler` | Standardizes numerical features |
| `MinMaxScaler` | Scales values to a specified range |
| `LabelEncoder` | Encodes target labels |
| `OneHotEncoder` | Converts categorical features into numerical columns |
| `SimpleImputer` | Fills missing values |
| `train_test_split` | Splits training and testing data |
| `Pipeline` | Combines preprocessing and modeling steps |
```
### Example: StandardScaler

python

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()

X_scaled = scaler.fit_transform(X)
```

This standardizes features so they have approximately zero mean and unit variance.

Important: In real ML workflows, fit preprocessing transformations on training data only, then apply them to test data. This prevents data leakage.

## 9. Our Complete Machine Learning Workflow

This is the process you should remember.

### Step 1: Load Dataset

Pandas: `pd.read_csv()`

### Step 2: Explore Dataset

Pandas: `head()`, `info()`, `describe()`

### Step 3: Clean Data

Pandas and Scikit-learn preprocessing tools.

### Step 4: Separate Features and Target

`X` and `y`

### Step 5: Split Data

`train_test_split()`

### Step 6: Train Model

`model.fit()`

### Step 7: Make Predictions

`model.predict()`

### Step 8: Evaluate Model

Accuracy, precision, recall, MAE, etc.

## 10. Your Scikit-learn Learning Roadmap

Here's the order I'd recommend:
```markdown
| Stage | Topic |
| --- | --- |
| 1 | ML fundamentals |
| 2 | Regression |
| 3 | Classification |
| 4 | Train-test split |
| 5 | Model evaluation |
| 6 | Feature preprocessing |
| 7 | Decision Trees and Random Forest |
| 8 | Logistic Regression and KNN |
| 9 | Pipelines and cross-validation |
| 10 | Real-world ML projects |
```
## What's Next?

Now you've been introduced to all three important libraries:

### 1. Pandas

Purpose: Data handling.

### 2. NumPy

Purpose: Numerical computing.

### 3. Scikit-learn

Purpose: Machine Learning.

My recommendation is that we now stop learning libraries individually and start connecting them.

### Our Next Practical Project: Titanic Survival Prediction

We'll:
```text 
1. Load Titanic using Pandas.
2. Explore and clean missing values.
3. Convert categorical columns into numerical features.
4. Split data into training and testing sets.
5. Train Logistic Regression.
6. Train Random Forest.
7. Compare their performance.

That way, you'll understand how an actual Machine Learning project is built, rather than just memorizing Python functions.

