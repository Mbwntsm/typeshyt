# NumPy for Machine Learning

## Lesson 1: What is NumPy?

NumPy stands for Numerical Python.

It is a Python library used for numerical computing, mathematical operations, and working with arrays.

Think about it this way:

- **Pandas** helps us organize and manipulate datasets.
- **NumPy** helps us perform numerical calculations efficiently.
- **Scikit-learn** helps us build Machine Learning models.

For example, suppose you have 1 million numbers and want to calculate their average.

NumPy makes these kinds of operations simple and efficient.

### 1. Install and Import NumPy
pip install numpy

Open a new code cell and run:

```python
import numpy as np

print("NumPy is ready!")
````

### Why np?

It's the standard short name for NumPy.

## Lesson 2: Understanding NumPy Arrays

This is the most important concept in NumPy.

An array is a collection of elements stored in a structured format.

Let's create one:

python

```python
import numpy as np

arr = np.array([10, 20, 30, 40, 50])

print(arr)
```

Output:

text

```text
[10 20 30 40 50]
```

Here, `arr` is a NumPy array.

### Compare It with a Normal Python List

python

```python
my_list = [10, 20, 30, 40, 50]

my_array = np.array([10, 20, 30, 40, 50])
```

Both store multiple values, but NumPy arrays support efficient vectorized mathematical operations.

For example:

python

```python
print(my_array * 2)
```

Output:

text

```text
[ 20  40  60  80 100]
```

Compare that with:

python

```python
print(my_list * 2)
```

Output:

text

```text
[10, 20, 30, 40, 50, 10, 20, 30, 40, 50]
```

Interesting, right?

A Python list repeats its contents when multiplied by 2, whereas a NumPy array multiplies every element by 2.

## Lesson 3: Different Dimensions of Arrays

NumPy supports different dimensions.

### A. One-Dimensional Array (1D)

Think of it as a single row of values.

python

```python
arr = np.array([10, 20, 30, 40])

print(arr)
```

1D Array:

text

```text
10
20
30
40
```

### B. Two-Dimensional Array (2D)

Think of it as a table with rows and columns.

python

```python
arr = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

print(arr)
```

2D Array:

text

```text
10  20  30
40  50  60
```

2 rows × 3 columns

### C. Three-Dimensional Array (3D)

Think of it as multiple tables stacked together.

python

```python
arr = np.array([
    [[1, 2], [3, 4]],
    [[5, 6], [7, 8]]
])

print(arr)
```

You don't need to master 3D arrays immediately. Just understand that NumPy can work with data of multiple dimensions.

## Lesson 4: Important NumPy Functions

These functions are used frequently in Machine Learning.

Let's explore them.

### 1. np.zeros()

Creates an array filled with zeros.

python

```python
arr = np.zeros(5)

print(arr)
```

Output:

text

```text
[0. 0. 0. 0. 0.]
```

### 2. np.ones()

Creates an array filled with ones.

python

```python
arr = np.ones(5)

print(arr)
```

### 3. np.arange()

Creates a sequence of numbers.

python

```python
arr = np.arange(1, 11)

print(arr)
```

Output:

text

```text
[ 1  2  3  4  5  6  7  8  9 10]
```

### 4. np.linspace()

Creates evenly spaced numbers between two values.

python

```python
arr = np.linspace(0, 10, 5)

print(arr)
```

Output:

text

```text
[ 0.   2.5  5.   7.5 10. ]
```

This means:

- Start at 0.
- End at 10.
- Generate 5 equally spaced values.

### 5. np.random

Generates random numbers.

python

```python
arr = np.random.randint(1, 100, 5)

print(arr)
```

This generates five random integers from 1 to 99.

## Lesson 5: Mathematical Operations

Now let's do some actual calculations.

python

```python
arr = np.array([10, 20, 30, 40])

print(arr + 5)
print(arr - 5)
print(arr * 2)
print(arr / 2)
```

NumPy performs the operation on every element.

### Statistical Operations

These are especially useful for understanding datasets.

python

```python
marks = np.array([70, 80, 90, 60, 100])

print(np.mean(marks))
print(np.median(marks))
print(np.max(marks))
print(np.min(marks))
print(np.std(marks))
```

### Important Statistical Functions
```markdown
| Function | Purpose |
| --- | --- |
| `np.mean()` | Average |
| `np.median()` | Middle value |
| `np.max()` | Maximum |
| `np.min()` | Minimum |
| `np.std()` | Standard deviation |
| `np.sum()` | Sum of values |
```
## Lesson 6: Indexing and Slicing

Suppose we have:

python

```python
arr = np.array([10, 20, 30, 40, 50])
```

### Access the First Element

python

```python
print(arr[0])
```

Output: `10`

### Access the Third Element

python

```python
print(arr[2])
```

### Get a Range of Elements

python

```python
print(arr[1:4])
```

Output:

text

```text
[20 30 40]
```

### Indexing in a 2D Array

python

```python
arr = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

print(arr[0, 1])
```

Output: `20`

This accesses row 0, column 1.

## Lesson 7: Why NumPy Matters in Machine Learning

Now let's connect everything to our Titanic Dataset project.

It contains columns like:

- Age
- Fare
- Passenger class
- Survival

Machine Learning algorithms generally work with numerical data represented as arrays or similar numerical structures.

NumPy is important for:

- Numerical calculations.
- Working with feature matrices.
- Performing mathematical operations.
- Statistical analysis.
- Supporting libraries such as Scikit-learn.

### Example: Extracting Data from Pandas

Let's extract passenger ages from our Titanic DataFrame:

python

```python
import numpy as np

ages = df["Age"].to_numpy()

print(ages[:10])
```

Now we have a NumPy array containing passenger ages.

We can calculate:

python

```python
print("Average age:", np.nanmean(ages))
```

### Why nanmean() Instead of mean()?

Because the Titanic dataset contains missing age values.

`np.nanmean()` ignores those missing numerical values (represented as NaN) when calculating the average.

### How Our Libraries Work Together

#### Pandas

Load and clean Titanic dataset.

#### NumPy

Numerical arrays and calculations.

#### Scikit-learn

Train and evaluate ML models.


## What's Next?

Here is the NumPy roadmap I want you to master:
```markdown
| Topic | Importance for ML |
| --- | --- |
| Arrays and dimensions | Essential |
| Indexing and slicing | Essential |
| Array reshaping | Essential |
| Broadcasting | Very important |
| Mathematical operations | Essential |
| Statistical operations | Very important |
| Matrix multiplication | Essential |
| Random numbers | Important |

```


