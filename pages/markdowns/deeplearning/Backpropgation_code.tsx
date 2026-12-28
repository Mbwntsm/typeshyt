import MarkdownRenderer from "../../../src/components/MarkdownRenderer";
const testMarkdown = String.raw`
# Backpropagation: From One Neuron to a Complete Neural Network

The goal is to understand:

- How backpropagation calculates dL/dw and dL/db.
- What those gradients actually mean.
- How weights and biases get updated.
- How repeating this process reduces loss.

---

# Part 1: Backpropagation with a Single Neuron

## 1. Let's create the simplest possible neuron

A neuron does this:

$$
\hat{y} = wx + b
$$

Where:

- \(x\) = input
- \(w\) = weight
- \(b\) = bias
- \(\hat{y}\) = prediction

Let's say:

${"```"}python
x = 2.0
w = 1.0
b = 0.0

y_true = 10.0

y_pred = w * x + b
${"```"}

Our prediction:

$$
\hat{y} = 1(2) + 0 = 2
$$

But the actual answer is 10!

Our neuron is making a terrible prediction.

## 2. Calculate the loss

Let's use squared error:

$$
L = (\hat{y} - y)^2
$$

${"```"}python
loss = (y_pred - y_true)**2
${"```"}

Substituting our values:

$$
L = (2 - 10)^2 = 64
$$

**Loss = 64**

We want to reduce this 64.

But HOW?

We need to know how changing \(w\) and \(b\) affects the loss.

## 3. Backpropagation: Calculate dL/dw and dL/db

Our computational graph is:

${"```"}text
x = 2

   ×

w = 1

   +

b = 0

   ↓

ŷ = wx + b = 2

   ↓

L = (ŷ - y)² = 64
${"```"}

We want:

$$
\frac{dL}{dw}
\quad \text{and} \quad
\frac{dL}{db}
$$

We use the chain rule.

First:

$$
L = (\hat{y} - y)^2
$$

Derivative of loss with respect to prediction:

$$
\frac{dL}{d\hat{y}} = 2(\hat{y} - y)
$$

Substitute:

$$
= 2(2 - 10) = -16
$$

Now let's calculate the weight gradient.

Since:

$$
\hat{y} = wx + b
$$

We know:

$$
\frac{d\hat{y}}{dw} = x = 2
$$

Chain rule:

$$
\frac{dL}{dw}
=
\frac{dL}{d\hat{y}}
\times
\frac{d\hat{y}}{dw}
$$

$$
= -16 \times 2
$$

**dL/dw = -32**

Now the bias:

$$
\frac{d\hat{y}}{db} = 1
$$

Therefore:

$$
\frac{dL}{db} = -16 \times 1
$$

**dL/db = -16**

**THIS IS BACKPROPAGATION.**

We're taking the gradient of the final loss and propagating it backward through the operations to find how much each parameter contributed to the loss.

## 4. Now comes the interesting part: Updating weights and biases

Remember gradient descent?

$$
\text{new parameter}
=
\text{old parameter}
-
\text{learning rate}
\times
\text{gradient}
$$

Let's choose:

$$
lr = 0.1
$$

**Weight update:**

$$
w = 1 - 0.1(-32)
$$

$$
w = 4.2
$$

**Bias update:**

$$
b = 0 - 0.1(-16)
$$

$$
b = 1.6
$$

Look what happened!

| Parameter | Before updating | After updating |
|---|---:|---:|
| Weight | 1.0 | 4.2 |
| Bias | 0.0 | 1.6 |

**New prediction:**

$$
\hat{y} = 4.2(2) + 1.6 = 10
$$

**New loss = 0**

Our neuron initially predicted 2.

After one update, it predicts 10!

We went from loss 64 to loss 0.

This example is deliberately simple: our chosen learning rate happens to land exactly on the answer in one update.

## 5. Let's put EVERYTHING into Python

Here's the complete code without any automatic differentiation library.

${"```"}python
# Training data
x = 2.0
y_true = 10.0

# Initial parameters
w = 1.0
b = 0.0

# Learning rate
lr = 0.1

# Forward pass
y_pred = w*x + b

# Calculate loss
loss = (y_pred - y_true)**2

# BACKPROPAGATION

# Derivative of loss w.r.t prediction
dL_dy = 2 * (y_pred - y_true)

# Derivative of prediction w.r.t weight
dy_dw = x

# Derivative of prediction w.r.t bias
dy_db = 1.0

# Chain rule
dL_dw = dL_dy * dy_dw
dL_db = dL_dy * dy_db

print("Loss:", loss)
print("dL/dw:", dL_dw)
print("dL/db:", dL_db)

# GRADIENT DESCENT

w = w - lr * dL_dw
b = b - lr * dL_db

print("New weight:", w)
print("New bias:", b)
${"```"}

**Output:**

${"```"}text
Loss: 64.0
dL/dw: -32.0
dL/db: -16.0

New weight: 4.2
New bias: 1.6
${"```"}

## 6. The intuition I REALLY want you to understand

Think about what the gradients are saying:

- **dL/dw = -32:** Increasing the weight will decrease the loss locally.
- **dL/db = -16:** Increasing the bias will also decrease the loss locally.

So gradient descent increases both!

Backpropagation doesn't update the weights. It calculates the gradients. Gradient descent uses those gradients to update the weights.

That's the distinction.

## 7. Now connect this to Micrograd

This is precisely what Andrej Karpathy is teaching in Micrograd.

When you write:

${"```"}python
L.backward()
${"```"}

Micrograd calculates gradients for all the nodes in your computational graph.

For example:

${"```"}python
print(w.grad)
print(b.grad)
${"```"}

And then you update:

${"```"}python
w.data += -lr * w.grad
b.data += -lr * b.grad
${"```"}

Micrograd is essentially automating all those chain-rule calculations we just did manually.

**My suggestion:** Don't rush past this example. Make sure you understand why dL/dw is -32 and dL/db is -16. Once you understand those two calculations, the backward pass through a much bigger neural network becomes the same idea repeated through a computational graph.

---

# Part 2: Complete Backpropagation in a Neural Network

Now let's use the same idea with three input neurons, one hidden layer containing two neurons, and one output neuron.

YES. Now we're building an actual tiny neural network. 

We'll create a network with:

- 3 input neurons
- 1 hidden layer containing 2 neurons
- 1 output neuron
- Manually calculated backpropagation
- Manually updated weights and biases
- No PyTorch, no TensorFlow, no autograd

We'll use Python and the chain rule to calculate every single gradient.

## 1. Our neural network architecture

Every input connects to both hidden neurons. Both hidden neurons connect to the output neuron.

copy this code to [mermaid.live](https://mermaid.live/) website
${"```"}mermaid
flowchart LR
    subgraph Input_Layer
        x1["x1 = 0.5"]
        x2["x2 = 0.3"]
        x3["x3 = 0.2"]
    end

    subgraph Hidden_Layer
        h1(("h1"))
        h2(("h2"))
    end

    subgraph Output_Layer
        y(("ŷ"))
    end

    x1 -->|"w11 = 0.1"| h1
    x2 -->|"w12 = 0.2"| h1
    x3 -->|"w13 = 0.3"| h1

    x1 -->|"w21 = 0.4"| h2
    x2 -->|"w22 = 0.5"| h2
    x3 -->|"w23 = 0.6"| h2

    h1 -->|"v1 = 0.7"| y
    h2 -->|"v2 = 0.8"| y

${"```"}



We'll use sigmoid activation in all neurons:

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

Why sigmoid? Because its derivative is easy to understand:

$$
\sigma'(z) = \sigma(z)(1-\sigma(z))
$$

## 2. Initialize inputs, weights and biases

We'll use these values:

${"```"}python
import math

# Three inputs
x1 = 0.5
x2 = 0.3
x3 = 0.2

# Hidden neuron 1 weights
w11 = 0.1
w12 = 0.2
w13 = 0.3
b1 = 0.1

# Hidden neuron 2 weights
w21 = 0.4
w22 = 0.5
w23 = 0.6
b2 = 0.1

# Output neuron weights
v1 = 0.7
v2 = 0.8
b3 = 0.1

# Target output
y = 1.0

lr = 0.5
${"```"}

Notice:

- \(w_{11}, w_{12}, w_{13}\) connect inputs to hidden neuron 1.
- \(w_{21}, w_{22}, w_{23}\) connect inputs to hidden neuron 2.
- \(v_1, v_2\) connect hidden neurons to the output.

## 3. Forward propagation

First, let's calculate what happens when data flows FORWARD.

### Hidden neuron 1

$$
z_1 = x_1w_{11} + x_2w_{12} + x_3w_{13} + b_1
$$

Substitute the values:

$$
z_1 = 0.5(0.1)+0.3(0.2)+0.2(0.3)+0.1
$$

$$
z_1 = 0.21
$$

Apply sigmoid:

$$
h_1 = \sigma(0.21) \approx 0.5523
$$

### Hidden neuron 2

$$
z_2 = x_1w_{21} + x_2w_{22} + x_3w_{23} + b_2
$$

Substitute the values:

$$
z_2 = 0.5(0.4)+0.3(0.5)+0.2(0.6)+0.1
$$

$$
z_2 = 0.57
$$

$$
h_2 = \sigma(0.57) \approx 0.6388
$$

### Output neuron

$$
z_3 = h_1v_1 + h_2v_2 + b_3
$$

Substitute the values:

$$
z_3 = 0.5523(0.7)+0.6388(0.8)+0.1
$$

$$
z_3 \approx 0.9962
$$

Apply sigmoid:

$$
\hat{y} = \sigma(0.9962) \approx 0.7303
$$

Our target is 1.0, but our network predicted approximately 0.7303.

Let's calculate the loss:

$$
L = \frac{1}{2}(\hat{y}-y)^2
$$

$$
L = \frac{1}{2}(0.7303-1)^2
$$

$$
L \approx 0.0364
$$

## 4. NOW THE FUN PART: BACKPROPAGATION

This is where we calculate gradients by moving BACKWARD through the network.

### Forward vs backward

**Forward propagation**

${"```"}text
Inputs → Hidden layer → Output → Loss
${"```"}

**Backpropagation**

${"```"}text
Loss → Output → Hidden layer → Input weights
${"```"}

### Step A: Calculate gradient at output

Our loss:

$$
L = \frac{1}{2}(\hat{y}-y)^2
$$

Derivative with respect to prediction:

$$
\frac{dL}{d\hat{y}} = \hat{y}-y
$$

Substitute:

$$
= 0.7303-1 = -0.2697
$$

But our output neuron has sigmoid activation.

So:

$$
\frac{d\hat{y}}{dz_3} = \hat{y}(1-\hat{y})
$$

$$
= 0.7303(1-0.7303)
$$

$$
\approx 0.1970
$$

Using chain rule:

$$
\delta_3 = \frac{dL}{dz_3}
$$

$$
= (\hat{y}-y)\hat{y}(1-\hat{y})
$$

$$
\delta_3 \approx -0.0531
$$

This is the output neuron's error signal.

### Step B: Calculate gradients of output weights

Remember:

$$
z_3 = h_1v_1 + h_2v_2 + b_3
$$

We want:

$$
\frac{dL}{dv_1}
$$

Chain rule:

$$
\frac{dL}{dv_1}
=
\frac{dL}{dz_3}
\times
\frac{dz_3}{dv_1}
$$

Since:

$$
\frac{dz_3}{dv_1}=h_1
$$

Therefore:

$$
\frac{dL}{dv_1}=\delta_3h_1
$$

Similarly:

$$
\frac{dL}{dv_2}=\delta_3h_2
$$

And:

$$
\frac{dL}{db_3}=\delta_3
$$

**Numerically:**

| Gradient | Approximate value |
|---|---:|
| dL/dv1 | -0.0293 |
| dL/dv2 | -0.0339 |
| dL/db3 | -0.0531 |

Notice something important:

The gradient of a weight is the error signal multiplied by the input coming into that weight.

That's why dL/dv1 uses h1.

### Step C: Backpropagate into hidden neuron 1

THIS is the part that makes backpropagation really interesting.

We need to find:

$$
\frac{dL}{dw_{11}}
$$

But \(w_{11}\) isn't directly connected to the output.

It affects \(h_1\), which affects the output, which affects the loss.

So we apply the chain rule through multiple operations:

$$
\frac{dL}{dw_{11}}
=
\frac{dL}{dz_3}
\times
\frac{dz_3}{dh_1}
\times
\frac{dh_1}{dz_1}
\times
\frac{dz_1}{dw_{11}}
$$

Let's understand every piece:

$$
\frac{dL}{dz_3}=\delta_3
$$

$$
\frac{dz_3}{dh_1}=v_1
$$

$$
\frac{dh_1}{dz_1}=h_1(1-h_1)
$$

$$
\frac{dz_1}{dw_{11}}=x_1
$$

Therefore:

$$
\frac{dL}{dw_{11}}
=
\delta_3v_1h_1(1-h_1)x_1
$$

This is the chain rule in action!

For all three weights going into hidden neuron 1:

$$
\frac{dL}{dw_{1i}}
=
\delta_3v_1h_1(1-h_1)x_i
$$

And for its bias:

$$
\frac{dL}{db_1}
=
\delta_3v_1h_1(1-h_1)
$$

### Step D: Backpropagate into hidden neuron 2

Exactly the same logic!

$$
\frac{dL}{dw_{2i}}
=
\delta_3v_2h_2(1-h_2)x_i
$$

And:

$$
\frac{dL}{db_2}
=
\delta_3v_2h_2(1-h_2)
$$

Notice how the output weight \(v_2\) is involved.

That's because hidden neuron 2 influences the output through \(v_2\).

## 5. Complete working Python code

Now let's put everything together.

This code calculates every gradient manually and updates every weight and bias.

${"```"}python
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

# INPUTS
x1, x2, x3 = 0.5, 0.3, 0.2
y = 1.0

# INITIAL WEIGHTS
w11, w12, w13 = 0.1, 0.2, 0.3
w21, w22, w23 = 0.4, 0.5, 0.6

v1, v2 = 0.7, 0.8

# BIASES
b1, b2, b3 = 0.1, 0.1, 0.1

lr = 0.5

# ==================================
# FORWARD PROPAGATION
# ==================================

# Hidden neuron 1
z1 = x1*w11 + x2*w12 + x3*w13 + b1
h1 = sigmoid(z1)

# Hidden neuron 2
z2 = x1*w21 + x2*w22 + x3*w23 + b2
h2 = sigmoid(z2)

# Output neuron
z3 = h1*v1 + h2*v2 + b3
y_pred = sigmoid(z3)

# Loss
loss = 0.5 * (y_pred - y)**2

print("PREDICTION:", y_pred)
print("LOSS:", loss)

# ==================================
# BACKPROPAGATION
# ==================================

# Output neuron error signal
delta3 = (y_pred - y) * y_pred * (1-y_pred)

# Output layer gradients
dL_dv1 = delta3 * h1
dL_dv2 = delta3 * h2
dL_db3 = delta3

# Hidden neuron 1 error signal
delta1 = delta3 * v1 * h1 * (1-h1)

# Hidden neuron 2 error signal
delta2 = delta3 * v2 * h2 * (1-h2)

# Hidden layer gradients
dL_dw11 = delta1 * x1
dL_dw12 = delta1 * x2
dL_dw13 = delta1 * x3
dL_db1 = delta1

dL_dw21 = delta2 * x1
dL_dw22 = delta2 * x2
dL_dw23 = delta2 * x3
dL_db2 = delta2

# ==================================
# GRADIENT DESCENT
# ==================================

# Update output layer
v1 -= lr * dL_dv1
v2 -= lr * dL_dv2
b3 -= lr * dL_db3

# Update hidden layer
w11 -= lr * dL_dw11
w12 -= lr * dL_dw12
w13 -= lr * dL_dw13
b1 -= lr * dL_db1

w21 -= lr * dL_dw21
w22 -= lr * dL_dw22
w23 -= lr * dL_dw23
b2 -= lr * dL_db2

print("\nUPDATED PARAMETERS:")
print("Hidden 1:", w11, w12, w13, b1)
print("Hidden 2:", w21, w22, w23, b2)
print("Output:", v1, v2, b3)
${"```"}

## 6. What actually happened?

Look at the whole process:

| Stage | What happened |
|---|---|
| Forward pass | Calculated prediction |
| Loss | Measured prediction error |
| Output backprop | Calculated output gradients |
| Hidden backprop | Calculated hidden gradients |
| Gradient descent | Updated all parameters |

The most important thing to understand is this:

The output neuron's error travels backward through the network, and each neuron receives an error signal telling it how much it contributed to the final loss.

That error signal is multiplied by the local derivatives to calculate the gradients.

## 7. Let's understand the actual weight update

Take \(w_{11}\):

Its gradient is:

$$
\frac{dL}{dw_{11}}
=
\delta_3v_1h_1(1-h_1)x_1
$$

Approximately:

$$
\frac{dL}{dw_{11}} \approx -0.0027
$$

Our update:

$$
w_{11}^{new}=w_{11}-lr\times gradient
$$

Substitute:

$$
=0.1-0.5(-0.0027)
$$

$$
w_{11}^{new}\approx 0.10135
$$

The weight increased slightly because its gradient was negative.

That's how EVERY weight and bias gets updated.

## 8. The biggest takeaway

There are three separate things happening:

1. **Forward propagation:** What prediction does the network make?
2. **Backpropagation:** How responsible is each weight and bias for the loss?
3. **Gradient descent:** How should we change those weights and biases to reduce the loss?

And here's the connection to Micrograd(Anderj library for neural network):

When you call:

${"```"}python
L.backward()
${"```"}

Micrograd does all those chain-rule calculations automatically.

When you call:

${"```"}python
p.data += -lr * p.grad
${"```"}

You're performing gradient descent.
`;


export default function Backpropagation_code() {
    return (
        <div className="bg-black text-white min-h-screen w-full">
            <MarkdownRenderer content={testMarkdown} />
        </div>
    );
}

