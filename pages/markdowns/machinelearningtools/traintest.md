## 1. First, split the dataset

```python
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
```

Correct!

- `X_train` = Training input features.
- `y_train` = Training labels (actual answers).
- `X_test` = Testing input features.
- `y_test` = Testing labels (actual answers).

## 2. Training: How does the model calculate MSE? or any Error at the time of learning?

Suppose we are building a house price prediction model.

Our training data looks like this:
```
| House size (X_train) | Actual price (y_train) |
| --- | --- |
| 1000 sq ft | 50 lakh |
| 1200 sq ft | 60 lakh |
| 1500 sq ft | 75 lakh |
```
When we execute:

```python
model.fit(X_train, y_train)
```

The model internally does something like this:

### Step A: Make predictions using X_train.

Suppose its initial predictions are:
```
| Actual price | Predicted price |
| --- | --- |
| 50 lakh | 40 lakh |
| 60 lakh | 55 lakh |
| 75 lakh | 65 lakh |
```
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
``` text 
| Metric | Value |
|---|---:|
| Actual answer | 10 |
| Prediction | 7 |
| Error (prediction − actual) | 7 − 10 = -3 |
```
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
``` text
| Prediction | Loss |
|---|---:|
| 7 | 9 |
| 8 | 4 |
| 9 | 1 |
| 10 | 0 |
```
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
``` text
| Derivative | Value | Meaning |
|---|---:|---|
| ∂L/∂a | -6 | Loss derivative |
| ∂a/∂z | 1 | Activation derivative |
| ∂z/∂w | 2 | Weighted sum derivative |
| ∂L/∂w | **-12** | Gradient of weight |
```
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
``` text
| Parameter | Value |
|---|---:|
| Input | 2 |
| Weight | 3 |
| Bias | 1 |
| z | 7 |
| Prediction | 7 |
| Loss | 9 |
```
### After One Gradient Descent Update
``` text
| Parameter | Value |
|---|---:|
| Input | 2 |
| Weight | 4.2 |
| Bias | 1.6 |
| z | 10 |
| Prediction | 10 |
| Loss | 0 |
```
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

# The Whole Backpropagation Algorithm in One Picture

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

# 1. Let's Build an Actual Neural Network and Perform Backpropagation

We'll build a neural network with:

- 3 input neurons
- 2 hidden neurons
- 1 output neuron
- tanh activation function in both hidden and output layers.
- Mean Squared Error loss.
- Gradient descent for updating every weight and bias.

We'll calculate the forward pass, then work backward using the chain rule, calculate every single gradient, and finally update all parameters.

I'll use small numbers so you can follow every calculation with a calculator.

---

# 2. Our Neural Network Architecture

**3 → 2 → 1 neural network**

Every input connects to both hidden neurons. Both hidden neurons connect to the output neuron.

We have:

- 6 weights between input and hidden layer.
- 2 hidden-layer biases.
- 2 weights between hidden and output layer.
- 1 output-layer bias.

**Total: 11 trainable parameters.**

We'll update all 11.

---

# Initialize Our Values

First, our input data:

```latex 
X =
\begin{bmatrix}
1 \\
0.5 \\
-1
\end{bmatrix}
```

Our target output:

```latex
y = 0.8
```
We'll initialize the weights and biases as follows.

### Input → Hidden Layer
```latex
| Parameter | Hidden neuron 1 | Hidden neuron 2 |
|---|---:|---:|
| \(w_1\) (from \(x_1\)) | 0.2 | -0.3 |
| \(w_2\) (from \(x_2\)) | 0.4 | 0.2 |
| \(w_3\) (from \(x_3\)) | -0.5 | 0.1 |
| Bias | 0.1 | -0.2 |
```
### Hidden → Output Layer

| Parameter | Value |
|---|---:|
| \(v_1\) (from \(h_1\)) | 0.3 |
| \(v_2\) (from \(h_2\)) | -0.4 |
| Output bias \(b_o\) | 0.2 |

Learning rate:

\[
\eta=0.1
\]

We'll use the following notation:

- \(z\): weighted sum before activation.
- \(h\): hidden neuron activation.
- \(\hat y\): predicted output.
- \(L\): loss.

---

# 4. Forward Propagation

This is where information travels from left to right.

### Step 4.1: Calculate Hidden Neuron 1

The weighted sum is:

\[
z_1=x_1w_1+x_2w_2+x_3w_3+b_1
\]

Substitute:

\[
z_1=(1)(0.2)+(0.5)(0.4)+(-1)(-0.5)+0.1
\]

\[
=0.2+0.2+0.5+0.1
\]

\[
\boxed{z_1=1.0}
\]

Now apply tanh:

\[
h_1=\tanh(z_1)
\]

\[
\boxed{h_1=\tanh(1)=0.761594}
\]

### Step 4.2: Calculate Hidden Neuron 2

\[
z_2=x_1w_4+x_2w_5+x_3w_6+b_2
\]

Substitute:

\[
z_2=(1)(-0.3)+(0.5)(0.2)+(-1)(0.1)-0.2
\]

\[
=-0.3+0.1-0.1-0.2
\]

\[
\boxed{z_2=-0.5}
\]

Apply tanh:

\[
h_2=\tanh(-0.5)
\]

\[
\boxed{h_2=-0.462117}
\]

So our hidden layer has produced:

### Hidden Layer Outputs

| Neuron | Output |
|---|---:|
| Neuron 1 | 0.761594 |
| Neuron 2 | -0.462117 |

### Step 4.3: Calculate the Output Neuron

Our output weighted sum:

\[
z_o=v_1h_1+v_2h_2+b_o
\]

Substitute:

\[
z_o=(0.3)(0.761594)+(-0.4)(-0.462117)+0.2
\]

\[
=0.228478+0.184847+0.2
\]

\[
\boxed{z_o=0.613325}
\]

Apply tanh:

\[
\hat y=\tanh(z_o)
\]

\[
\boxed{\hat y\approx0.5465}
\]

Our actual target is:

\[
y=0.8
\]

Our prediction is:

\[
\hat y=0.5465
\]

We are underpredicting.

Now let's calculate how wrong we are.

### Step 4.4: Calculate the Loss

We'll use half squared error:

\[
L=\frac12(\hat y-y)^2
\]

Substitute:

\[
L=\frac12(0.5465-0.8)^2
\]

\[
\boxed{L\approx0.03214}
\]

**Initial loss ≈ 0.03214**

Now comes the most important part.

---

# 5. Backpropagation: Start at the Output

Remember our chain rule from the previous lesson?

Now we apply it to the actual network.

Our computational chain is:

\[
X\rightarrow z_h\rightarrow h
\rightarrow z_o\rightarrow\hat y\rightarrow L
\]

We start from the loss and travel backward.

### Step 5.1: Calculate the Derivative of Loss

Our loss:

\[
L=\frac12(\hat y-y)^2
\]

Differentiate:

\[
\boxed{
\frac{\partial L}{\partial\hat y}
=\hat y-y
}
\]

Substitute:

\[
=0.5465-0.8
\]

\[
\boxed{-0.2535}
\]

This is the gradient at the final prediction.

### Step 5.2: Derivative of Output tanh

Our output activation:

\[
\hat y=\tanh(z_o)
\]

The derivative of tanh is:

\[
\boxed{
\frac{d}{dz}\tanh(z)=1-\tanh^2(z)
}
\]

Therefore:

\[
\frac{\partial\hat y}{\partial z_o}
=1-\hat y^2
\]

Substitute:

\[
=1-(0.5465)^2
\]

\[
\boxed{0.7013}
\]

Notice: we're not changing tanh. We're calculating its derivative.

### Step 5.3: Calculate Output Delta

This is a very useful shortcut in backpropagation.

Define:

\[
\delta_o=\frac{\partial L}{\partial z_o}
\]

Using the chain rule:

\[
\delta_o=
\frac{\partial L}{\partial\hat y}
\cdot
\frac{\partial\hat y}{\partial z_o}
\]

Substitute:

\[
=(-0.2535)(0.7013)
\]

\[
\boxed{\delta_o\approx-0.1778}
\]

This delta tells us how the loss changes with respect to the output neuron's weighted sum.

Remember this: **delta is not the weight gradient itself.** We use it to calculate the weight and bias gradients.

---

# 6. Calculate Output-Layer Weight and Bias Gradients

Our output weighted sum:

\[
z_o=v_1h_1+v_2h_2+b_o
\]

We have three trainable parameters here.

### Gradient of Output Weight \(v_1\)

Chain rule:

\[
\frac{\partial L}{\partial v_1}
=
\frac{\partial L}{\partial z_o}
\cdot
\frac{\partial z_o}{\partial v_1}
\]

Since:

\[
\frac{\partial z_o}{\partial v_1}=h_1
\]

Therefore:

\[
\frac{\partial L}{\partial v_1}
=\delta_o h_1
\]

Substitute:

\[
=(-0.1778)(0.761594)
\]

\[
\boxed{\frac{\partial L}{\partial v_1}\approx-0.1354}
\]

### Gradient of Output Weight \(v_2\)

Similarly:

\[
\frac{\partial L}{\partial v_2}
=\delta_o h_2
\]

\[
=(-0.1778)(-0.462117)
\]

\[
\boxed{\frac{\partial L}{\partial v_2}\approx0.0822}
\]

### Gradient of Output Bias

\[
\frac{\partial L}{\partial b_o}
=
\delta_o\frac{\partial z_o}{\partial b_o}
\]

Since:

\[
\frac{\partial z_o}{\partial b_o}=1
\]

We get:

\[
\boxed{\frac{\partial L}{\partial b_o}=-0.1778}
\]

Our output-layer gradients are complete!

### Output-Layer Gradients

| Parameter | Gradient |
|---|---:|
| \(v_1\) | -0.1354 |
| \(v_2\) | +0.0822 |
| \(b_o\) | -0.1778 |

But we're not done.

We also need to calculate gradients for the six input-to-hidden weights and two hidden biases.

This is where the chain rule gets interesting.

---

# 7. Backpropagate Into the Hidden Layer

Now we need to understand something important.

How does the output neuron's error affect hidden neuron 1 and hidden neuron 2?

Look at the connections:

- Hidden neuron 1 connects to the output through \(v_1=0.3\).
- Hidden neuron 2 connects to the output through \(v_2=-0.4\).

The output loss depends on both hidden neurons.

Therefore, we use the chain rule again.

### Step 7.1: Calculate Hidden Neuron 1 Delta

We want:

\[
\delta_1=\frac{\partial L}{\partial z_1}
\]

Let's expand the chain rule.

\[
\frac{\partial L}{\partial z_1}
=
\frac{\partial L}{\partial z_o}
\cdot
\frac{\partial z_o}{\partial h_1}
\cdot
\frac{\partial h_1}{\partial z_1}
\]

We already know:

\[
\frac{\partial L}{\partial z_o}=\delta_o
\]

And:

\[
\frac{\partial z_o}{\partial h_1}=v_1
\]

And because the hidden activation is tanh:

\[
\frac{\partial h_1}{\partial z_1}=1-h_1^2
\]

Combine them:

\[
\boxed{
\delta_1=\delta_o\cdot v_1\cdot(1-h_1^2)
}
\]

Now substitute:

\[
=(-0.1778248)(0.3)(1-0.761594^2)
\]

\[
=(-0.1778248)(0.3)(0.419974)
\]

\[
\boxed{\delta_1=-0.0224046}
\]

That's the gradient of the loss with respect to hidden neuron's weighted sum.

### Step 7.2: Calculate Hidden Neuron 2 Delta

Same process:

\[
\delta_2=
\frac{\partial L}{\partial z_2}
\]

Chain rule:

\[
\delta_2=
\frac{\partial L}{\partial z_o}
\cdot
\frac{\partial z_o}{\partial h_2}
\cdot
\frac{\partial h_2}{\partial z_2}
\]

Substitute the appropriate values:

\[
\boxed{
\delta_2=\delta_o\cdot v_2\cdot(1-h_2^2)
}
\]

\[
=(-0.1778248)(-0.4)(1-(-0.462117)^2)
\]

\[
=(-0.1778248)(-0.4)(0.786448)
\]

\[
\boxed{\delta_2=0.0559400}
\]

### Hidden-Layer Deltas

| Hidden neuron | Delta |
|---|---:|
| Hidden neuron 1 | -0.022405 |
| Hidden neuron 2 | +0.055940 |

Notice the chain reaction:

- Output error travels backward through \(v_1\) to neuron 1.
- Output error travels backward through \(v_2\) to neuron 2.
- Each hidden neuron multiplies that incoming gradient by its own tanh derivative.

This is why we call it backpropagation.

---

# 8. Calculate All Six Input-to-Hidden Weight Gradients

Now we're going to calculate the gradients of all six weights.

Remember:

\[
z_1=x_1w_1+x_2w_2+x_3w_3+b_1
\]

And:

\[
z_2=x_1w_4+x_2w_5+x_3w_6+b_2
\]

The general formula is:

\[
\boxed{
\frac{\partial L}{\partial w_{ji}}
=
\delta_j x_i
}
\]

In plain English:

**Gradient of a weight = hidden neuron delta × input connected to that weight.**

Let's calculate every one.

### Step 8.1: Gradients for Hidden Neuron 1

We know:

\[
\delta_1=-0.0224046
\]

Our inputs are:

\[
x_1=1,\quad x_2=0.5,\quad x_3=-1
\]

**For weight \(w_1\):**

\[
\frac{\partial L}{\partial w_1}
=\delta_1x_1
\]

\[
=(-0.0224046)(1)
\]

\[
\boxed{-0.0224046}
\]

**For weight \(w_2\):**

\[
\frac{\partial L}{\partial w_2}
=\delta_1x_2
\]

\[
=(-0.0224046)(0.5)
\]

\[
\boxed{-0.0112023}
\]

**For weight \(w_3\):**

\[
\frac{\partial L}{\partial w_3}
=\delta_1x_3
\]

\[
=(-0.0224046)(-1)
\]

\[
\boxed{+0.0224046}
\]

### Step 8.2: Gradients for Hidden Neuron 2

We know:

\[
\delta_2=0.0559400
\]

**For weight \(w_4\):**

\[
\frac{\partial L}{\partial w_4}
=\delta_2x_1
\]

\[
=(0.0559400)(1)
\]

\[
\boxed{+0.0559400}
\]

**For weight \(w_5\):**

\[
\frac{\partial L}{\partial w_5}
=\delta_2x_2
\]

\[
=(0.0559400)(0.5)
\]

\[
\boxed{+0.0279700}
\]

**For weight \(w_6\):**

\[
\frac{\partial L}{\partial w_6}
=\delta_2x_3
\]

\[
=(0.0559400)(-1)
\]

\[
\boxed{-0.0559400}
\]

### Step 8.3: Calculate Hidden Bias Gradients

This is easy!

Since the derivative of \(z_j\) with respect to its bias is 1:

\[
\frac{\partial L}{\partial b_j}=\delta_j
\]

Therefore:

\[
\boxed{\frac{\partial L}{\partial b_1}=-0.0224046}
\]

\[
\boxed{\frac{\partial L}{\partial b_2}=+0.0559400}
\]

Now we have all 11 gradients!

---

# 9. Complete Gradient Table

This is the complete result of our backpropagation.

### Input → Hidden Layer

| Parameter | Initial value | Gradient |
|---|---:|---:|
| \(w_1\) | 0.2 | -0.022405 |
| \(w_2\) | 0.4 | -0.011202 |
| \(w_3\) | -0.5 | +0.022405 |
| \(b_1\) | 0.1 | -0.022405 |
| \(w_4\) | -0.3 | +0.055940 |
| \(w_5\) | 0.2 | +0.027970 |
| \(w_6\) | 0.1 | -0.055940 |
| \(b_2\) | -0.2 | +0.055940 |

### Hidden → Output Layer

| Parameter | Initial value | Gradient |
|---|---:|---:|
| \(v_1\) | 0.3 | -0.135430 |
| \(v_2\) | -0.4 | +0.082176 |
| \(b_o\) | 0.2 | -0.177825 |

We've calculated every gradient using the chain rule.

Now comes gradient descent.

---

# 10. Update Every Weight and Bias

Remember our learning rate:

\[
\eta=0.1
\]

Our update formula:

\[
\boxed{
\theta_{\text{new}}
=
\theta_{\text{old}}
-
\eta\frac{\partial L}{\partial\theta}
}
\]

Here, \(\theta\) represents any trainable parameter: weight or bias.

Let's update them.

### Step 10.1: Update Hidden Neuron 1 Parameters

**Weight \(w_1\):**

\[
w_1=0.2-(0.1)(-0.0224046)
\]

\[
\boxed{w_1=0.2022405}
\]

**Weight \(w_2\):**

\[
w_2=0.4-(0.1)(-0.0112023)
\]

\[
\boxed{w_2=0.4011202}
\]

**Weight \(w_3\):**

\[
w_3=-0.5-(0.1)(0.0224046)
\]

\[
\boxed{w_3=-0.5022405}
\]

**Bias:**

\[
b_1=0.1-(0.1)(-0.0224046)
\]

\[
\boxed{b_1=0.1022405}
\]

### Step 10.2: Update Hidden Neuron 2 Parameters

**Weight \(w_4\):**

\[
w_4=-0.3-(0.1)(0.0559400)
\]

\[
\boxed{w_4=-0.3055940}
\]

**Weight \(w_5\):**

\[
w_5=0.2-(0.1)(0.0279700)
\]

\[
\boxed{w_5=0.1972030}
\]

**Weight \(w_6\):**

\[
w_6=0.1-(0.1)(-0.0559400)
\]

\[
\boxed{w_6=0.1055940}
\]

**Bias:**

\[
b_2=-0.2-(0.1)(0.0559400)
\]

\[
\boxed{b_2=-0.2055940}
\]

### Step 10.3: Update Output-Layer Parameters

**Weight \(v_1\):**

\[
v_1=0.3-(0.1)(-0.1354304)
\]

\[
\boxed{v_1=0.3135430}
\]

**Weight \(v_2\):**

\[
v_2=-0.4-(0.1)(0.0821759)
\]

\[
\boxed{v_2=-0.4082176}
\]

**Output bias:**

\[
b_o=0.2-(0.1)(-0.1778248)
\]

\[
\boxed{b_o=0.2177825}
\]

---

# 11. All Updated Parameters

### One Complete Training Step

| Parameter | Before | After |
|---|---:|---:|
| \(w_1\) | 0.200000 | 0.202240 |
| \(w_2\) | 0.400000 | 0.401120 |
| \(w_3\) | -0.500000 | -0.502240 |
| \(b_1\) | 0.100000 | 0.102240 |
| \(w_4\) | -0.300000 | -0.305594 |
| \(w_5\) | 0.200000 | 0.197203 |
| \(w_6\) | 0.100000 | 0.105594 |
| \(b_2\) | -0.200000 | -0.205594 |
| \(v_1\) | 0.300000 | 0.313543 |
| \(v_2\) | -0.400000 | -0.408218 |
| \(b_o\) | 0.200000 | 0.217782 |

We have updated all 11 trainable parameters.

Notice that we did not update any tanh function.

---

# 12. Let's Run Forward Propagation AGAIN

This is how we verify that training actually helped.

We take the new weights and biases and feed the same inputs through the network.

### New Hidden Neuron 1

\[
z_1'=(1)(0.2022405)
+(0.5)(0.4011202)
+(-1)(-0.5022405)+0.1022405
\]

\[
z_1'\approx1.0072815
\]

Apply tanh:

\[
h_1'=\tanh(1.0072815)
\]

\[
\boxed{h_1'=0.7646353}
\]

### New Hidden Neuron 2

\[
z_2'=(1)(-0.305594)
+(0.5)(0.197203)
+(-1)(0.105594)-0.205594
\]

\[
z_2'\approx-0.5181805
\]

Apply tanh:

\[
\boxed{h_2'=-0.4762945}
\]

### New Output

\[
z_o'=v_1'h_1'+v_2'h_2'+b_o'
\]

\[
=(0.313543)(0.764635)
+(-0.408218)(-0.476294)
+0.217782
\]

\[
z_o'\approx0.6515
\]

Apply tanh:

\[
\boxed{\hat y'=0.5729882}
\]

### Calculate the New Loss

\[
L'=\frac12(0.5729882-0.8)^2
\]

\[
\boxed{L'\approx0.0257672}
\]

### Our Training Result

| Stage | Loss |
|---|---:|
| Before training | 0.032140 |
| After training | 0.025767 |

**Loss reduction: 19.82%**

One gradient descent update reduced our loss by approximately 19.82%.

That's one complete iteration of training a neural network!

---

# 13. The Most Important Thing: Understand the Complete Chain Reaction

Let's put the entire backpropagation process together.

### Forward Propagation

**1. Input layer**

\[
x_1,x_2,x_3
\]

**2. Hidden layer weighted sums**

\[
z_1,z_2
\]

**3. Hidden layer activations**

\[
h_1=\tanh(z_1)
\]

\[
h_2=\tanh(z_2)
\]

**4. Output prediction**

\[
\hat y=\tanh(z_o)
\]

**5. Calculate loss**

\[
L=\frac12(\hat y-y)^2
\]

### Backward Propagation

**1. Output delta**

\[
\delta_o=(\hat y-y)(1-\hat y^2)
\]

**2. Output parameter gradients**

\[
\frac{\partial L}{\partial v_i}=\delta_o h_i
\]

**3. Hidden deltas**

\[
\delta_j=\delta_o v_j(1-h_j^2)
\]

**4. Hidden parameter gradients**

\[
\frac{\partial L}{\partial w_{ji}}=\delta_jx_i
\]

**5. Update all weights and biases**

\[
\theta_{\text{new}}=\theta_{\text{old}}-\eta\nabla_\theta L
\]

One subtle but very important implementation detail: we calculated all gradients using the original weights, including the original \(v_1\) and \(v_2\) when propagating errors into the hidden layer. We only updated the parameters after calculating all gradients. This is how a standard gradient descent step works.

Also, what we built here is one hidden layer containing two neurons, not two separate hidden layers.

---

# 14. What I Want You to Understand Before Moving to Python

There are three different things that beginners often confuse:
```text
| Term | Meaning |
|---|---|
| Activation \(h\) | The neuron's output |
| Delta \(\delta\) | Gradient with respect to the neuron's pre-activation \(z\) |
| Weight gradient | Gradient with respect to an individual weight |
```
For example:

\[
h_1=0.761594
\]

\[
\delta_1=-0.022405
\]

\[
\frac{\partial L}{\partial w_1}=-0.022405
\]

In this particular example, the last two happen to be numerically equal because \(x_1=1\). They are conceptually different quantities!

And one final distinction: We calculated gradients for one training example. With a batch of examples, the gradients are generally averaged or otherwise aggregated across the batch before the optimizer updates the parameters.

---

# 15. What's Next?

My suggestion for the next lesson is to implement this exact network in Python, from scratch, using only basic Python and NumPy.

We'll implement:

- `forward()` – calculate predictions.
- `backward()` – calculate gradients using the chain rule.
- `update()` – update weights and biases using gradient descent.

We'll also verify that the Python gradients match the manual calculations above.

**That's when you'll really own backpropagation rather than just knowing its formulas.**