## 1. First, split the dataset


X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

Correct!

- `X_train` = Training input features.
- `y_train` = Training labels (actual answers).
- `X_test` = Testing input features.
- `y_test` = Testing labels (actual answers).

## 2. Training: How does the model calculate MSE? or any Error at the time of learning?

Suppose we are building a house price prediction model.

Our training data looks like this:

| House size (X_train) | Actual price (y_train) |
| --- | --- |
| 1000 sq ft | 50 lakh |
| 1200 sq ft | 60 lakh |
| 1500 sq ft | 75 lakh |

When we execute:


model.fit(X_train, y_train)


The model internally does something like this:

### Step A: Make predictions using X_train.

Suppose its initial predictions are:

| Actual price | Predicted price |
| --- | --- |
| 50 lakh | 40 lakh |
| 60 lakh | 55 lakh |
| 75 lakh | 65 lakh |

### Step B: Calculate errors.
``` v
The model already has `y_train`, so it can compare its predictions against the actual answers.
```
For example:
```text
Error = Actual - Predicted
```
### Step C: Calculate MSE.

MSE = Mean Squared Error.


$$
MSE = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat y_i)^2
$$

Here:

- $y_i$ = Actual training answer (`y_train`).
- $\hat y_i$ = Model's predicted answer.
- $n$ = Number of training examples.

### Step D: Adjust its parameters.

The model tries to minimize this error by adjusting its internal parameters.

This process repeats during training.

### Your question answered

So yes, during training, the model calculates errors using `y_train` because it already knows the correct answers!

## 3. Testing: Evaluate the trained model

Now execute:

```python
y_pred = model.predict(X_test)
```

The model receives `X_test` and predicts the answers.

Notice that it doesn't receive `y_test`.

Then we calculate MSE ourselves:

```python
from sklearn.metrics import mean_squared_error

mse = mean_squared_error(y_test, y_pred)
```

Here:

- `y_test` = Actual answers.
- `y_pred` = Model's predictions.

We calculate this MSE to check how well our model performs on unseen data.

## 4. The complete picture

### TRAINING PHASE

`model.fit(X_train, y_train)`

1. Give training features to model.
2. Model makes predictions.
3. Compare predictions with `y_train`.
4. Calculate training loss (MSE, for example).
5. Adjust parameters to reduce loss.

**Learning happens here.**

### TESTING PHASE

`y_pred = model.predict(X_test)`

1. Give testing features to model.
2. Model makes predictions.
3. Compare `y_pred` with `y_test`.
4. Calculate testing MSE.

**Evaluation happens here. No learning from test data.**

### Use trained model on completely new data

One small technical detail: In scikit-learn, `model.fit()` handles the training loss internally. You generally don't need to calculate training MSE yourself. You can calculate it separately if you want to inspect training performance:

```python
train_pred = model.predict(X_train)

train_mse = mean_squared_error(y_train, train_pred)
```

## The biggest takeaway

- **Training MSE** → How well did the model learn from training data?
- **Testing MSE** → How well does the model perform on unseen data?

And that's the fundamental workflow of supervised machine learning! 


# Let's Build the Smallest Possible Neural Network

Forget complicated networks for a moment.

Let's create **ONE neuron**.

Our neuron has:

- **Input:** x = 2
- **Weight:** w = 3
- **Bias:** b = 1
- **Activation function:** ReLU

We also need a target output (the answer we want):

- **Target:** y = 10

Our neuron calculates:

z = wx + b

Substitute the values:

z = (3)(2) + 1 = 7

Now apply ReLU:

a = max(0, 7) = 7

Our prediction is:

ŷ = 7

But our target was 10.

So our neuron made an error!

### Our First Prediction

| Metric | Value |
|---|---:|
| Actual answer | 10 |
| Prediction | 7 |
| Error (prediction − actual) | 7 − 10 = -3 |

Now our job is to make the prediction closer to 10.

But how?

That's where the **loss function and chain rule** enter.

---

# First, Calculate the Loss

We'll use Mean Squared Error for one training example, which is simply squared error:

L = (ŷ − y)²

Substitute:

L = (7 − 10)²

L = 9

Our goal during training is to make this loss smaller.

For example:

| Prediction | Loss |
|---|---:|
| 7 | 9 |
| 8 | 4 |
| 9 | 1 |
| 10 | 0 |

So we need to adjust our weight and bias to reduce the loss.

But here's the interesting question:

**How do we know whether to increase or decrease the weight? And by how much?**

We use derivatives.

---

# The Chain Rule: The Actual Heart of Backpropagation

This is the part I really want you to understand.

Let's write our entire calculation as a chain:

w → z → a → L

Remember:

z = wx + b

a = ReLU(z)

L = (a − y)²

The loss depends on the activation.

The activation depends on z.

And z depends on the weight.

Therefore, the loss indirectly depends on the weight.

We want:

∂L/∂w

This means:

How much does the loss change when we slightly change the weight?

But the loss doesn't directly use the weight. It uses the activation, which uses z.

So we apply the chain rule:

∂L/∂w = (∂L/∂a) × (∂a/∂z) × (∂z/∂w)

This is **backpropagation in its simplest form.**

Let's calculate each part.

### Step A: Derivative of Loss with Respect to Activation

We have:

L = (a − y)²

Differentiate:

∂L/∂a = 2(a − y)

Our activation is 7 and target is 10:

= 2(7 − 10)

= -6

**What does -6 mean?**

It tells us how the loss changes when we change the activation.

### Step B: Derivative of Activation with Respect to z

Our activation is ReLU:

a = max(0, z)

Its derivative is:

∂a/∂z =

- 1, when z > 0
- 0, when z < 0

Our z = 7, which is positive.

Therefore:

∂a/∂z = 1

Notice something important!

We ARE calculating the derivative of the activation function.

But we're NOT updating the activation function.

We're just using its derivative to pass the gradient backward.

That's a very important distinction.

### Step C: Derivative of z with Respect to Weight

Remember:

z = wx + b

Differentiate with respect to w:

∂z/∂w = x

Our input is 2.

Therefore:

∂z/∂w = 2

### Step D: Multiply Everything

Now combine all three derivatives:

∂L/∂w = (∂L/∂a) × (∂a/∂z) × (∂z/∂w)

Substitute:

= (-6)(1)(2)

∂L/∂w = -12

**BOOM.**

We have calculated the gradient of our weight!

### The Complete Chain Rule

| Derivative | Value | Meaning |
|---|---:|---|
| ∂L/∂a | -6 | Loss derivative |
| ∂a/∂z | 1 | Activation derivative |
| ∂z/∂w | 2 | Weighted sum derivative |
| ∂L/∂w | **-12** | Gradient of weight |

That's literally how the chain rule connects everything.

---

# Now Update the Weight Using Gradient Descent

We have:

w = 3

And:

∂L/∂w = -12

We need a learning rate.

Let's choose:

η = 0.1

The weight update formula is:

w_new = w_old − η(∂L/∂w)

Substitute:

w_new = 3 − (0.1)(−12)

= 3 + 1.2

w_new = 4.2

Notice that our weight increased!

**Why?**

Because our gradient was negative, and gradient descent subtracts the gradient.

The negative sign makes the weight increase.

This is exactly how the model figures out which direction to move.

### What About the Bias?

We do exactly the same thing.

Our weighted sum was:

z = wx + b

Therefore:

∂z/∂b = 1

Our chain rule becomes:

∂L/∂b = (∂L/∂a) × (∂a/∂z) × (∂z/∂b)

= (-6)(1)(1)

∂L/∂b = -6

Update the bias:

b_new = b_old − η(∂L/∂b)

= 1 − (0.1)(−6)

b_new = 1.6

We have now updated both trainable parameters.

---

# Let's See What Happens After Updating

### Before Training

| Parameter | Value |
|---|---:|
| Input | 2 |
| Weight | 3 |
| Bias | 1 |
| z | 7 |
| Prediction | 7 |
| Loss | 9 |

### After One Gradient Descent Update

| Parameter | Value |
|---|---:|
| Input | 2 |
| Weight | 4.2 |
| Bias | 1.6 |
| z | 10 |
| Prediction | 10 |
| Loss | 0 |

**Loss reduced from 9 to 0!**

Let's verify:

z = (4.2)(2) + 1.6

z = 10

ReLU(10) = 10.

Our target was 10.

We got it!

One important clarification: This exact result happens because of our carefully chosen tiny example and learning rate. In real neural networks, one update almost never makes the loss zero.

---

# But How Does This Work With Multiple Neurons?

Now let's connect this to a real neural network.

Imagine:

**A simple neural network**

Illustrative fully connected network:

- 3 input neurons
- 2 hidden neurons
- 1 output neuron

Each connection has its own weight.

Each neuron has a bias.

Each neuron applies an activation function.

### During Forward Propagation

1. Inputs move forward.
2. Weighted sums are calculated.
3. Activation functions produce outputs.
4. The final prediction is compared with the target.

### During Backward Propagation

1. We calculate the loss gradient.
2. We pass gradients backward through the activation functions.
3. We calculate gradients for each weight and bias.
4. We update those parameters.

Here's the key:

**Every weight gets its own gradient. Every bias gets its own gradient.**

The chain rule lets us calculate all of them, even when there are many layers between a parameter and the loss.

The activation function participates in the gradient calculation, but its ordinary fixed definition stays unchanged.

---

# 8. The Whole Backpropagation Algorithm in One Picture

### 1. Forward Propagation

Calculate:

z = wx + b

Then:

a = f(z)

### 2. Calculate Loss

L = (ŷ − y)²

### 3. Backpropagation

Use the chain rule to calculate gradients.

### 4. Gradient Descent

Update weights and biases.

### Repeat!

One more important thing:

**We don't update the weights after every individual derivative calculation in the middle of backpropagation.**

We first calculate the gradients for the parameters involved in that training step, then perform the optimizer update.

That's the complete basic idea behind how a neural network learns!