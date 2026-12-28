# Complete Deep Learning & PyTorch Guide
## From Machine Learning Foundations to Transformers, Fine-Tuning and Deployment

---

# Table of Contents

1. Phase 1 — Foundations
2. Phase 2 — Understanding Neural Networks
3. Phase 3 — Implementing Neural Networks
4. Phase 4 — Improving Models
5. Phase 5 — Advanced Neural Networks
6. Phase 6 — Fine-Tuning and Transfer Learning
7. Phase 7 — Real-World Projects
8. Final Revision Cheat Sheet

---

# Phase 1 — Foundations

## 1.1 What is Machine Learning and Deep Learning?

### Artificial Intelligence (AI)

Artificial Intelligence is a broad field of computer science concerned with creating systems capable of performing tasks that normally require human intelligence.

Examples include:

- Understanding language.
- Recognizing objects in images.
- Playing chess.
- Making decisions.
- Generating images.
- Understanding speech.

AI is the umbrella term. Machine Learning and Deep Learning are approaches within AI.

### Machine Learning (ML)
Machine Learning is a subset of AI in which computers learn patterns from data instead of relying entirely on explicitly programmed rules.

Suppose we want to build a system that predicts house prices.

In traditional programming, we might manually define a formula:


price = area * 5000

---

However, house prices depend on many factors:

- Area
- Location
- Number of bedrooms
- Age of the building
- Nearby facilities

Instead of manually writing every rule, we provide historical data to a machine learning algorithm.

| Area (sq ft) | Bedrooms | Price |
|---:|---:|---:|
| 800 | 2 | 30 lakh |
| 1200 | 3 | 48 lakh |
| 1600 | 3 | 65 lakh |
| 2000 | 4 | 85 lakh |

The model learns relationships between the input features and the output price.

### Traditional programming vs machine learning

Traditional programming:

```text
Data + Explicit Rules
          |
          v
       Program
          |
          v
        Output
```

Machine learning:

```text
Training Data + Expected Outputs
                |
                v
          Learning Algorithm
                |
                v
           Trained Model
                |
          New Input Data
                |
                v
             Prediction
```

The model learns parameters that help it produce useful predictions on previously unseen data.

---

### Types of Machine Learning

#### A. Supervised Learning

The model learns from labeled data.

A label is the correct answer associated with an input.

Example:

| Input | Label |
|---|---|
| Image of a cat | Cat |
| Image of a dog | Dog |
| Image of a car | Car |

There are two major types.

**Classification**

Predicts a category.

Examples:

- Spam or not spam.
- Cat or dog.
- Positive or negative sentiment.

**Regression**

Predicts a continuous numerical value.

Examples:

- House price.
- Temperature.
- Electricity consumption.

#### B. Unsupervised Learning

The model receives data without explicit labels and attempts to discover structure within it.

Examples:

- Customer segmentation.
- Clustering similar documents.
- Dimensionality reduction.
- Discovering unusual patterns.

Common algorithms:

- K-Means
- Hierarchical Clustering
- PCA
- Autoencoders

#### C. Reinforcement Learning

An agent learns by interacting with an environment.

The agent performs actions and receives rewards or penalties.

```text
Agent -> Action -> Environment
  ^                    |
  |                    v
  +---- Reward + State
```

Examples:

- Game-playing agents.
- Robot navigation.
- Resource allocation.

The objective is to learn a policy that maximizes expected cumulative reward.

---

### Deep Learning (DL)

Deep Learning is a subset of Machine Learning that uses neural networks with multiple computational layers to learn complex representations of data.

Traditional ML often requires considerable manual feature engineering.

For example, to classify an image of a cat, a traditional ML pipeline might manually extract:

- Edges.
- Color distributions.
- Texture features.
- Shape descriptors.

A deep neural network can learn useful features directly from raw or minimally processed data.

A simplified image recognition hierarchy looks like this:

```text
Raw Pixels
    |
    v
Edges and Lines
    |
    v
Textures and Shapes
    |
    v
Object Parts
    |
    v
Object Representation
    |
    v
Cat / Dog / Other
```

The exact features learned depend on the architecture and training data.

### Relationship between AI, ML and DL

```text
Artificial Intelligence
|
+-- Machine Learning
|   |
|   +-- Traditional Machine Learning
|   |   +-- Linear Regression
|   |   +-- Decision Trees
|   |   +-- SVM
|   |   +-- Random Forest
|   |
|   +-- Deep Learning
|       +-- CNN
|       +-- RNN
|       +-- LSTM
|       +-- Transformers
|       +-- Autoencoders
|
+-- Other AI Approaches
    +-- Search
    +-- Rule-based systems
```

### Machine Learning vs Deep Learning

| Feature | Traditional ML | Deep Learning |
|---|---|---|
| Feature extraction | Often manually engineered | Often learned automatically |
| Data requirement | Can work well with smaller datasets | Often benefits from large datasets |
| Hardware | CPU often sufficient | GPU frequently beneficial |
| Training time | Often shorter | Can be significantly longer |
| Interpretability | Depends on algorithm | Often more difficult |
| Image processing | Requires suitable features | Very effective with suitable training |
| Text processing | Traditional feature-based methods | Embeddings and Transformers |

Deep learning is not automatically better for every problem. For small tabular datasets, tree-based models can outperform neural networks.

---

## 1.2 What Are Tensors?

A tensor is a multidimensional array used to represent and manipulate numerical data.

In PyTorch, tensors are the fundamental data structure used for:

- Representing input data.
- Storing model parameters.
- Performing mathematical operations.
- Computing gradients.
- Running computations on GPUs.

A tensor can represent a single number, a list, a matrix, an image, a batch of images or more complex data.

### Scalar — 0D Tensor

A scalar contains a single value.

Example:


import torch

x = torch.tensor(5)

print(x)
print(x.ndim)
print(x.shape)
```

Output:

```text
tensor(5)
0
torch.Size([])
```

A scalar has zero dimensions.

Examples of scalar values in deep learning:

- Loss.
- Learning rate.
- Accuracy.
- Individual weight.

### Vector — 1D Tensor

A vector is a one-dimensional collection of numbers.


x = torch.tensor([10, 20, 30])

print(x.shape)
```

Output:

```text
torch.Size([3])
```

It contains three elements along one dimension.

A vector can represent:

- Features of a house.
- An embedding of a word.
- Output scores for different classes.

### Matrix — 2D Tensor

A matrix contains rows and columns.


x = torch.tensor([
    [1, 2, 3],
    [4, 5, 6]
])

print(x.shape)
```

Output:

```text
torch.Size([2, 3])
```

This means:

- 2 rows.
- 3 columns.
- 2 dimensions.
- 6 total elements.

A dataset with two samples and three features can be represented as a matrix.

### 3D Tensor

A 3D tensor contains multiple 2D matrices.


x = torch.rand(3, 4, 5)

print(x.shape)
```

Output:

```text
torch.Size([3, 4, 5])
```

Possible interpretations include:

- Channels, height and width of an image.
- Batch size, sequence length and features.
- A collection of matrices.

The meaning of each dimension depends on the application.

### 4D Tensor

A batch of images in PyTorch commonly has four dimensions:

```text
[Batch, Channels, Height, Width]
```

Example:


images = torch.rand(32, 3, 224, 224)

print(images.shape)
```

Interpretation:

- 32 images.
- 3 color channels: RGB.
- 224 pixels in height.
- 224 pixels in width.

Total elements:

32 × 3 × 224 × 224 = 4,816,896

### Tensor dimensionality summary

| Tensor | Example shape | Dimensions |
|---|---|---:|
| Scalar | `[]` | 0 |
| Vector | `[5]` | 1 |
| Matrix | `[3, 4]` | 2 |
| RGB image | `[3, 224, 224]` | 3 |
| Batch of images | `[32, 3, 224, 224]` | 4 |
| Batch of videos | `[8, 16, 3, 224, 224]` | 5 |

---

## 1.3 PyTorch Installation and Environment

### What is PyTorch?

PyTorch is an open-source deep learning framework that provides tools for:

- Tensor computation.
- Automatic differentiation.
- Neural network construction.
- GPU acceleration.
- Model training and evaluation.
- Model serialization and deployment.

It is widely used in research, computer vision, natural language processing and generative AI.

### Installing PyTorch locally

First, create a project directory and a virtual environment.

Windows:

```
mkdir pytorch_learning
cd pytorch_learning

python -m venv .venv
.venv\Scripts\activate
```

Linux or macOS:

```
mkdir pytorch_learning
cd pytorch_learning

python3 -m venv .venv
source .venv/bin/activate
```

Upgrade pip:

```
python -m pip install --upgrade pip
```

Install PyTorch:

```
pip install torch torchvision torchaudio
```

For a specific NVIDIA GPU setup, use the installation command provided by the official PyTorch installation selector:

https://pytorch.org/get-started/locally/

The correct installation depends on your operating system, hardware and supported accelerator runtime.

### Important packages

| Package | Purpose |
|---|---|
| `torch` | Core tensor and neural network operations |
| `torchvision` | Image datasets, transforms and vision models |
| `torchaudio` | Audio processing utilities |
| `numpy` | Numerical computing |
| `matplotlib` | Visualization |
| `scikit-learn` | Data splitting, metrics and classical ML |

### Verify installation


import torch

print(torch.__version__)
print(torch.cuda.is_available())
```

If CUDA is available, the second line returns `True`.

### Using Google Colab

Google Colab is a convenient environment for learning PyTorch because it provides a hosted notebook environment and may provide GPU access.

PyTorch is commonly preinstalled.

To request a GPU:

1. Open Google Colab.
2. Select Runtime.
3. Select Change runtime type.
4. Choose a GPU if available.
5. Connect to the runtime.

Verify:


import torch

print(torch.cuda.is_available())

if torch.cuda.is_available():
    print(torch.cuda.get_device_name(0))
```

A GPU is not required for the initial phases of learning.

---

## 1.4 Tensor Operations, Shapes, Dimensions and Broadcasting

### Creating tensors


import torch

a = torch.tensor([1, 2, 3])

b = torch.zeros(2, 3)

c = torch.ones(3, 4)

d = torch.rand(2, 3)

e = torch.randn(2, 3)

f = torch.arange(0, 10, 2)
```

Explanation:

- `torch.tensor()` creates a tensor from supplied data.
- `torch.zeros()` creates zeros.
- `torch.ones()` creates ones.
- `torch.rand()` samples uniformly from [0, 1).
- `torch.randn()` samples from a standard normal distribution.
- `torch.arange()` creates a sequence.

### Tensor properties


x = torch.randn(4, 3, 28, 28)

print(x.shape)
print(x.ndim)
print(x.dtype)
print(x.device)
print(x.numel())
```

Output:

```text
torch.Size([4, 3, 28, 28])
4
torch.float32
cpu
9408
```

Important terms:

- Shape: Size of each dimension.
- Dimension: Number of axes.
- Data type: Type of numerical value.
- Device: Hardware where the tensor is stored.
- Number of elements: Product of all dimensions.

### Data types


x = torch.tensor([1, 2, 3], dtype=torch.float32)

y = torch.tensor([0, 1, 2], dtype=torch.long)
```

Common types:

| Data type | Typical use |
|---|---|
| `torch.float32` | Model weights and numerical inputs |
| `torch.float64` | Higher precision calculations |
| `torch.float16` | Reduced precision computation |
| `torch.bfloat16` | Mixed-precision training on supported hardware |
| `torch.int64` | Class labels and token IDs |
| `torch.bool` | Boolean masks |

### Element-wise operations


a = torch.tensor([1, 2, 3])
b = torch.tensor([4, 5, 6])

print(a + b)
print(a - b)
print(a * b)
print(a / b)
```

Output:

```text
tensor([5, 7, 9])
tensor([-3, -3, -3])
tensor([4, 10, 18])
tensor([0.2500, 0.4000, 0.5000])
```

Element-wise multiplication is not the same as matrix multiplication.

### Matrix multiplication

Suppose:

```text
A = [[1, 2],
     [3, 4]]

B = [[5, 6],
     [7, 8]]
```

Matrix multiplication:

```text
A @ B = [[1*5 + 2*7, 1*6 + 2*8],
         [3*5 + 4*7, 3*6 + 4*8]]

      = [[19, 22],
         [43, 50]]
```

PyTorch:


A = torch.tensor([[1, 2], [3, 4]])
B = torch.tensor([[5, 6], [7, 8]])

print(A @ B)
```

For matrix multiplication:

```text
A shape: [m, n]
B shape: [n, p]

Result:  [m, p]
```

The inner dimensions must match.

Matrix multiplication is extremely important because neural network layers repeatedly perform weighted transformations of inputs.

### Indexing and slicing


x = torch.tensor([
    [10, 20, 30],
    [40, 50, 60]
])

print(x[0])
print(x[1, 2])
print(x[:, 1])
```

Output:

```text
tensor([10, 20, 30])
tensor(60)
tensor([20, 50])
```

### Reshaping tensors


x = torch.arange(12)

print(x.shape)

y = x.reshape(3, 4)

print(y)
```

Output:

```text
tensor([[ 0,  1,  2,  3],
        [ 4,  5,  6,  7],
        [ 8,  9, 10, 11]])
```

Reshaping changes the arrangement of elements without changing their total number.


x = torch.randn(32, 3, 28, 28)

x = x.reshape(32, -1)

print(x.shape)
```

Output:

```text
torch.Size([32, 2352])
```

`-1` tells PyTorch to infer that dimension.

### View vs reshape

- `view()` requires a compatible memory layout.
- `reshape()` returns a view when possible and otherwise may copy the data.

### Unsqueeze and squeeze

`unsqueeze()` adds a dimension of size 1.


x = torch.tensor([1, 2, 3])

y = x.unsqueeze(0)

print(y.shape)
```

Output:

```text
torch.Size([1, 3])
```

This is useful when adding a batch dimension to a single input.

`squeeze()` removes dimensions of size 1.


x = torch.randn(1, 3, 1, 28)

print(x.squeeze(2).shape)
```

Output:

```text
torch.Size([1, 3, 28])
```

### Transpose and permute


x = torch.randn(2, 3, 4)

y = x.permute(0, 2, 1)

print(y.shape)
```

Output:

```text
torch.Size([2, 4, 3])
```

These operations rearrange tensor axes.

### Reduction operations

Reduction operations summarize multiple values.


x = torch.tensor([
    [1.0, 2.0, 3.0],
    [4.0, 5.0, 6.0]
])

print(x.sum())
print(x.mean())
print(x.sum(dim=0))
print(x.sum(dim=1))
```

Output:

```text
tensor(21.)
tensor(3.5000)
tensor([5., 7., 9.])
tensor([ 6., 15.])
```

`dim=0` reduces across rows, producing a result for each column.

`dim=1` reduces across columns, producing a result for each row.

---

### Broadcasting

Broadcasting allows operations between tensors with different but compatible shapes.

Example:


A = torch.tensor([
    [1, 2, 3],
    [4, 5, 6]
])

B = torch.tensor([10, 20, 30])

print(A + B)
```

Output:

```text
tensor([[11, 22, 33],
        [14, 25, 36]])
```

PyTorch logically expands B across the rows of A.

Broadcasting rules:

1. Compare dimensions from right to left.
2. Dimensions must be equal or one must be 1.
3. Missing leading dimensions are treated as size 1.
4. Incompatible dimensions cause an error.

Examples:

```text
[2, 3] + [3]       -> [2, 3]     Valid

[4, 3] + [1, 3]    -> [4, 3]     Valid

[2, 1] + [1, 3]    -> [2, 3]     Valid

[2, 3] + [2, 4]    -> Error
```

### Why broadcasting matters in neural networks

Suppose a layer produces output for 32 samples with 10 features each.

```text
Output shape = [32, 10]
Bias shape   = [10]
```

The same bias vector can be added to every sample without manually duplicating it.

This is one of the most common uses of broadcasting in deep learning.

---

## 1.5 CPU vs GPU

### CPU — Central Processing Unit

A CPU is designed for general-purpose computation, complex control flow and sequential tasks.

It usually contains a relatively small number of powerful cores.

CPUs are useful for:

- Operating systems.
- Data preprocessing.
- File handling.
- Traditional programming.
- Small machine learning models.

### GPU — Graphics Processing Unit

A GPU is designed for high-throughput parallel computation.

Deep learning involves a large number of repetitive mathematical operations, particularly matrix multiplications and convolutions.

GPUs can execute many of these operations in parallel.

### CPU vs GPU comparison

| Feature | CPU | GPU |
|---|---|---|
| Main strength | General-purpose computation | Parallel numerical computation |
| Core design | Fewer complex cores | Many parallel execution units |
| Control flow | Generally strong | Less suited to irregular branching |
| Large matrix operations | Supported | Often much faster |
| Deep learning training | Possible | Usually preferred for large models |
| Memory | System RAM | Typically dedicated VRAM on discrete GPUs |

### Using GPU in PyTorch


import torch

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

print(device)
```

Move a tensor to the selected device:


x = torch.randn(1000, 1000).to(device)
```

Move a model:


model = model.to(device)
```

Both the model and input tensors must be on compatible devices.


inputs = inputs.to(device)
labels = labels.to(device)

outputs = model(inputs)
```

For Apple Silicon, PyTorch can also support the MPS backend:


if torch.backends.mps.is_available():
    device = torch.device("mps")
```

### GPU memory and VRAM

VRAM stores:

- Model parameters.
- Input batches.
- Intermediate activations.
- Gradients.
- Optimizer states.

An out-of-memory error can occur even if the model weights alone fit in GPU memory.

Ways to reduce memory consumption include:

- Reducing batch size.
- Reducing input resolution.
- Using mixed precision.
- Gradient accumulation.
- Using a smaller model.
- Gradient checkpointing.

---

# Phase 2 — Understanding Neural Networks

## 2.1 Neurons, Weights and Biases

A neural network is a computational system composed of interconnected layers of artificial neurons.

An artificial neuron receives inputs, multiplies them by weights, adds a bias and applies an activation function.

```text
Input 1 ---- Weight 1 ----\
                           \
Input 2 ---- Weight 2 -------> Weighted Sum + Bias
                           /             |
Input 3 ---- Weight 3 ----/              v
                                   Activation
                                        |
                                        v
                                      Output
```

The mathematical representation is:

\[
z = w_1x_1 + w_2x_2 + \cdots + w_nx_n + b
\]

\[
a = f(z)
\]

Where:

- \(x_i\) = input features.
- \(w_i\) = weights.
- \(b\) = bias.
- \(z\) = weighted sum.
- \(f\) = activation function.
- \(a\) = neuron output.

### What are weights?

Weights determine how strongly an input influences the output of a neuron.

A positive weight means that increasing the corresponding input increases the weighted sum, assuming other inputs remain constant.

A negative weight means that increasing the input decreases the weighted sum.

Weights are learned during training.

### What is bias?

Bias is an additional trainable parameter that shifts the weighted sum.

Without bias, the neuron has less flexibility in positioning its decision boundary.

It is similar to the intercept in a linear equation.

### Numerical example

Suppose:

```text
Inputs:
x1 = 2
x2 = 3

Weights:
w1 = 0.5
w2 = 0.8

Bias:
b = 0.1
```

Calculate:

\[
z = (2 \times 0.5) + (3 \times 0.8) + 0.1
\]

\[
z = 1 + 2.4 + 0.1
\]

\[
z = 3.5
\]

If we apply ReLU:

\[
ReLU(3.5) = 3.5
\]

The output of the neuron is 3.5.

### Implementing a single neuron


import torch

x = torch.tensor([2.0, 3.0])

weights = torch.tensor([0.5, 0.8])

bias = torch.tensor(0.1)

z = torch.dot(x, weights) + bias

output = torch.relu(z)

print(output)
```

Output:

```text
tensor(3.5000)
```

---

### Structure of a neural network

A typical feedforward neural network contains:

1. Input layer.
2. One or more hidden layers.
3. Output layer.

```text
Input Layer      Hidden Layer      Output Layer

    x1  ---------- h1
       \         /    \
        \       /      \
    x2  ---------- h2 -----> y
        /       \      /
       /         \    /
    x3  ---------- h3
```

The input layer receives the features.

Hidden layers transform the input into learned representations.

The output layer produces predictions.

For example, a network for classifying handwritten digits could use:

```text
784 input features
        |
        v
128 hidden neurons
        |
        v
64 hidden neurons
        |
        v
10 output scores
```

There are 784 input features because an MNIST image has 28 × 28 pixels.

There are 10 output scores because the possible digits are 0 through 9.

### Fully connected layer

A fully connected layer, also called a dense or linear layer, connects every input feature to every output neuron.

Its mathematical operation is:

\[
z = Wx + b
\]

In PyTorch:


import torch.nn as nn

layer = nn.Linear(3, 5)
```

This layer accepts three input features and produces five output features.

Number of weights:

\[
3 \times 5 = 15
\]

Number of biases:

\[
5
\]

Total trainable parameters:

\[
15 + 5 = 20
\]

General formula:

\[
Parameters = (Input \times Output) + Output
\]

---

## 2.2 Forward Propagation

Forward propagation is the process of passing input data through the neural network from the input layer to the output layer.

Each layer performs a mathematical transformation.

```text
Input
  |
  v
Linear Transformation
  |
  v
Activation Function
  |
  v
Next Layer
  |
  v
Output Prediction
```

Suppose a network contains two input features, two hidden neurons and one output neuron.

Input:

\[
x = [1, 2]
\]

Hidden layer:

\[
h_1 = ReLU(0.5x_1 + 0.3x_2 + 0.1)
\]

\[
h_2 = ReLU(0.2x_1 + 0.4x_2 + 0.2)
\]

Calculate:

\[
h_1 = ReLU(0.5 + 0.6 + 0.1) = 1.2
\]

\[
h_2 = ReLU(0.2 + 0.8 + 0.2) = 1.2
\]

Output layer:

\[
y = 0.6h_1 + 0.7h_2 + 0.1
\]

\[
y = 0.72 + 0.84 + 0.1 = 1.66
\]

The network's prediction is 1.66.

Forward propagation produces a prediction but does not itself update the weights.

### PyTorch implementation


import torch
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(2, 2),
    nn.ReLU(),
    nn.Linear(2, 1)
)

x = torch.tensor([[1.0, 2.0]])

prediction = model(x)

print(prediction)
```

The initial prediction depends on the randomly initialized weights.

---

## 2.3 Activation Functions

An activation function transforms the output of a neuron's weighted sum.

Its most important purpose in hidden layers is to introduce nonlinearity.

Without nonlinear activation functions, stacking multiple linear layers is equivalent to a single affine transformation.

For example:

\[
y = W_2(W_1x + b_1) + b_2
\]

Rearranging:

\[
y = (W_2W_1)x + (W_2b_1 + b_2)
\]

This is still a single affine transformation.

Nonlinear activation functions allow neural networks to learn more complex relationships.

### A. Sigmoid

Formula:

\[
\sigma(x) = \frac{1}{1 + e^{-x}}
\]

Output range:

\[
0 < \sigma(x) < 1
\]

Examples:

| Input | Sigmoid output |
|---:|---:|
| -5 | 0.0067 |
| -1 | 0.2689 |
| 0 | 0.5000 |
| 1 | 0.7311 |
| 5 | 0.9933 |


x = torch.tensor([-5.0, -1.0, 0.0, 1.0, 5.0])

print(torch.sigmoid(x))
```

Sigmoid is useful for producing a probability for binary classification or independent multi-label predictions.

Disadvantage:

For large positive or negative inputs, its derivative becomes very small.

This can cause the vanishing gradient problem in deep networks.

### B. Tanh

Formula:

\[
\tanh(x) = \frac{e^x-e^{-x}}{e^x+e^{-x}}
\]

Output range:

\[
-1 < \tanh(x) < 1
\]

Tanh is zero-centered, unlike sigmoid.

It is commonly used inside recurrent neural networks.

It can also suffer from vanishing gradients.


print(torch.tanh(torch.tensor([-2.0, 0.0, 2.0])))
```

### C. ReLU — Rectified Linear Unit

Formula:

\[
ReLU(x) = \max(0, x)
\]

Examples:

| Input | Output |
|---:|---:|
| -5 | 0 |
| -2 | 0 |
| 0 | 0 |
| 2 | 2 |
| 5 | 5 |


x = torch.tensor([-3.0, -1.0, 0.0, 2.0, 5.0])

print(torch.relu(x))
```

Output:

```text
tensor([0., 0., 0., 2., 5.])
```

Advantages:

- Computationally simple.
- Introduces nonlinearity.
- Maintains a gradient of 1 for positive inputs.
- Widely used in hidden layers.

Disadvantage:

A neuron can become inactive if it consistently receives negative inputs.

This is known as the dying ReLU problem.

### D. Leaky ReLU

Leaky ReLU allows a small negative slope instead of converting every negative input to zero.

\[
f(x) =
\begin{cases}
x & x > 0 \\
\alpha x & x \leq 0
\end{cases}
\]


import torch.nn as nn

activation = nn.LeakyReLU(negative_slope=0.01)
```

For input -5:

\[
Output = 0.01 \times (-5) = -0.05
\]

This allows gradients to flow through negative inputs.

### E. Softmax

Softmax converts a vector of scores, called logits, into a probability distribution over mutually exclusive classes.

Formula:

\[
Softmax(z_i) =
\frac{e^{z_i}}{\sum_j e^{z_j}}
\]

Suppose the model produces:

```text
Cat logit = 2
Dog logit = 1
Bird logit = 0
```

Softmax produces approximately:

```text
Cat  = 0.665
Dog  = 0.245
Bird = 0.090
```

The probabilities sum to 1.


logits = torch.tensor([2.0, 1.0, 0.0])

probabilities = torch.softmax(logits, dim=0)

print(probabilities)
```

For a batch of predictions shaped `[batch_size, num_classes]`, use `dim=1` or `dim=-1`.

Important:

When using `nn.CrossEntropyLoss`, pass raw logits directly. Do not manually apply softmax first.

### F. GELU

GELU is a smooth nonlinear activation function commonly used in Transformer architectures.

Unlike ReLU, it smoothly scales inputs according to a Gaussian cumulative distribution function.

\[
GELU(x) = x\Phi(x)
\]


activation = nn.GELU()
```

### Activation function comparison

| Function | Output range | Common use |
|---|---|---|
| Sigmoid | (0, 1) | Binary probabilities |
| Tanh | (-1, 1) | RNN internal states |
| ReLU | [0, infinity) | General hidden layers |
| Leaky ReLU | All real numbers | Alternative to ReLU |
| Softmax | Probability distribution | Multiclass inference |
| GELU | Nonlinear real-valued output | Transformers |

---

## 2.4 Loss Functions

A loss function measures how far a model's prediction is from the correct target.

The objective of training is generally to minimize an appropriate loss function.

```text
Input -> Model -> Prediction
                    |
                    v
               Loss Function <--- Actual Target
                    |
                    v
               Error Measure
```

A lower training loss means the model is fitting the training objective better. It does not automatically mean the model generalizes better.

### A. Mean Squared Error (MSE)

MSE is commonly used for regression.

Formula:

\[
MSE = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2
\]

Where:

- \(y_i\) is the actual value.
- \(\hat{y}_i\) is the predicted value.
- \(n\) is the number of values.

Example:

```text
Actual values:    [10, 20, 30]
Predicted values: [12, 18, 27]
```

Errors squared:

```text
(10 - 12)^2 = 4
(20 - 18)^2 = 4
(30 - 27)^2 = 9
```

\[
MSE = \frac{4 + 4 + 9}{3} = 5.67
\]

PyTorch:


criterion = nn.MSELoss()

actual = torch.tensor([10.0, 20.0, 30.0])
predicted = torch.tensor([12.0, 18.0, 27.0])

loss = criterion(predicted, actual)

print(loss)
```

### B. Mean Absolute Error (MAE)

MAE calculates the average absolute difference.

\[
MAE = \frac{1}{n}\sum_{i=1}^{n}|y_i-\hat{y}_i|
\]

Using the same example:

\[
MAE = \frac{2+2+3}{3} = 2.33
\]

MAE is less sensitive to large errors than MSE.


criterion = nn.L1Loss()
```

### C. Binary Cross-Entropy

Binary cross-entropy is used for binary classification.

\[
BCE = -[y\log(p)+(1-y)\log(1-p)]
\]

Where:

- \(y\) is the true binary label.
- \(p\) is the predicted probability of class 1.

Suppose the correct label is 1.

If the model predicts 0.9:

\[
Loss = -\log(0.9) \approx 0.105
\]

If the model predicts 0.1:

\[
Loss = -\log(0.1) \approx 2.303
\]

The model receives a larger penalty when it confidently predicts the wrong answer.

In PyTorch, prefer:


criterion = nn.BCEWithLogitsLoss()
```

This combines sigmoid and binary cross-entropy in a numerically stable manner.

Pass raw logits to the loss function.


logits = torch.tensor([2.0, -1.0])

targets = torch.tensor([1.0, 0.0])

loss = criterion(logits, targets)

probabilities = torch.sigmoid(logits)
```

### D. Cross-Entropy Loss

Cross-entropy is commonly used for multiclass classification.

For a single example:

\[
Loss = -\log(p_{\text{correct class}})
\]

Suppose the correct class is Dog.

Model A predicts:

```text
Cat: 0.1
Dog: 0.8
Bird: 0.1
```

Loss:

\[
-\log(0.8) \approx 0.223
\]

Model B predicts:

```text
Cat: 0.8
Dog: 0.1
Bird: 0.1
```

Loss:

\[
-\log(0.1) \approx 2.303
\]

Model A receives a lower loss because it assigned more probability to the correct class.

PyTorch:


criterion = nn.CrossEntropyLoss()

logits = torch.tensor([
    [2.0, 1.0, 0.5],
    [0.2, 3.0, 1.0]
])

targets = torch.tensor([0, 1], dtype=torch.long)

loss = criterion(logits, targets)
```

For ordinary single-label multiclass classification:

- Logits shape: `[batch_size, num_classes]`
- Target shape: `[batch_size]`
- Target dtype: `torch.long`

### Choosing a loss function

| Problem | Output | Loss |
|---|---|---|
| House price prediction | Numerical value | MSE or MAE |
| Binary classification | One logit | BCEWithLogitsLoss |
| Multiclass classification | C logits | CrossEntropyLoss |
| Multilabel classification | C independent logits | BCEWithLogitsLoss |

Multiclass means exactly one class is selected.

Multilabel means multiple labels can be true simultaneously.

---

## 2.5 Backpropagation and Gradients

Backpropagation is the algorithm used to compute how the loss changes with respect to the trainable parameters of a neural network.

It uses the chain rule of differentiation.

The training process involves:

1. Forward propagation.
2. Loss calculation.
3. Backpropagation.
4. Parameter update.

```text
Input
  |
  v
Forward Pass
  |
  v
Prediction
  |
  v
Loss Calculation
  |
  v
Backward Pass
  |
  v
Gradients
  |
  v
Optimizer Updates Weights
```

### What is a gradient?

A gradient tells us how a function changes when its parameters change.

For a weight \(w\) and loss \(L\):

\[
\frac{\partial L}{\partial w}
\]

This derivative measures how sensitive the loss is to a small change in the weight.

A positive gradient indicates that increasing the weight locally increases the loss.

A negative gradient indicates that increasing the weight locally decreases the loss.

### Numerical example of backpropagation

Suppose a simple neuron has:

\[
x = 2
\]

\[
w = 0.5
\]

\[
b = 0
\]

The prediction is:

\[
\hat{y} = wx+b
\]

\[
\hat{y} = 0.5 \times 2 = 1
\]

The actual target is:

\[
y = 3
\]

Use squared error:

\[
L = (\hat{y}-y)^2
\]

\[
L = (1-3)^2 = 4
\]

Now calculate the derivative using the chain rule.

\[
\frac{\partial L}{\partial w}
=
\frac{\partial L}{\partial \hat{y}}
\frac{\partial \hat{y}}{\partial w}
\]

First:

\[
\frac{\partial L}{\partial \hat{y}}
= 2(\hat{y}-y)
\]

\[
= 2(1-3) = -4
\]

Second:

\[
\frac{\partial \hat{y}}{\partial w} = x = 2
\]

Therefore:

\[
\frac{\partial L}{\partial w}
= -4 \times 2 = -8
\]

The gradient is -8.

The negative gradient indicates that increasing the weight slightly would reduce the loss.

### Automatic differentiation in PyTorch

PyTorch provides `autograd`, which automatically tracks operations and computes gradients.


import torch

x = torch.tensor(2.0)

w = torch.tensor(0.5, requires_grad=True)

target = torch.tensor(3.0)

prediction = w * x

loss = (prediction - target) ** 2

loss.backward()

print(w.grad)
```

Output:

```text
tensor(-8.)
```

Important methods and properties:

- `requires_grad=True`: Track operations for gradient computation.
- `loss.backward()`: Compute gradients.
- `parameter.grad`: Access the computed gradient.
- `optimizer.zero_grad()`: Clear accumulated gradients.

PyTorch accumulates gradients by default, so they must normally be cleared before each new optimization step.

### Vanishing gradient problem

In deep networks, gradients may become extremely small as they propagate backward through many layers.

Consequences:

- Earlier layers learn slowly.
- Training becomes difficult.
- Model performance may stagnate.

Common solutions include:

- ReLU-family activations.
- Appropriate weight initialization.
- Residual connections.
- Normalization.
- LSTM or GRU architectures for suitable sequential tasks.

### Exploding gradient problem

Gradients may also become excessively large.

Consequences:

- Unstable training.
- Very large weight updates.
- NaN losses.

Gradient clipping can help:


torch.nn.utils.clip_grad_norm_(
    model.parameters(),
    max_norm=1.0
)
```

This is normally called after `loss.backward()` and before `optimizer.step()`.

---

## 2.6 Gradient Descent and Optimizers

### Gradient Descent

Gradient descent is an optimization algorithm that updates model parameters in the direction that reduces the loss.

Imagine standing on a hill and wanting to reach the lowest point.

The gradient indicates the direction of steepest increase. We move in the opposite direction.

Update rule:

\[
w_{\text{new}} = w_{\text{old}} - \eta\frac{\partial L}{\partial w}
\]

Where:

- \(w\) is the weight.
- \(\eta\) is the learning rate.
- The derivative is the gradient.

### Numerical example

From the previous example:

```text
Old weight = 0.5
Gradient = -8
Learning rate = 0.1
```

Update:

\[
w_{\text{new}} = 0.5 - 0.1(-8)
\]

\[
w_{\text{new}} = 1.3
\]

New prediction:

\[
\hat{y} = 1.3 \times 2 = 2.6
\]

New loss:

\[
L = (2.6-3)^2 = 0.16
\]

The loss decreased from 4 to 0.16 after one update.

### Learning rate

The learning rate determines the size of each parameter update.

A very small learning rate:

- Produces slow training.
- May require many epochs.

A very large learning rate:

- Can overshoot good solutions.
- May cause unstable training.
- Can make the loss diverge.

A suitable learning rate allows stable progress toward a good solution.

### Batch Gradient Descent

Uses the entire training dataset to compute one gradient update.

If the dataset contains 10,000 samples, all 10,000 are processed before one update.

### Stochastic Gradient Descent

In its strict form, uses one sample per update.

It produces noisy updates and can be inefficient on modern accelerators.

### Mini-batch Gradient Descent

Uses a small group of samples per update.

Example:

```text
Dataset size = 10,000
Batch size = 100
Updates per epoch = 100
```

Mini-batch training is the standard approach for many neural networks.

### Optimizer A: SGD

Stochastic Gradient Descent updates parameters using gradients.


optimizer = torch.optim.SGD(
    model.parameters(),
    lr=0.01
)
```

SGD is simple and memory efficient.

### Optimizer B: Momentum

Momentum uses a moving accumulation of previous gradients to smooth updates.

A simplified formulation:

\[
v_t = \beta v_{t-1} + g_t
\]

\[
w_t = w_{t-1} - \eta v_t
\]

Where:

- \(g_t\) is the current gradient.
- \(v_t\) is the accumulated velocity.
- \(\beta\) controls momentum.

Momentum can accelerate movement in consistent directions and reduce oscillation.


optimizer = torch.optim.SGD(
    model.parameters(),
    lr=0.01,
    momentum=0.9
)
```

### Optimizer C: Nesterov Accelerated Gradient

Nesterov momentum evaluates the gradient using a look-ahead idea.

It can improve the responsiveness of momentum-based optimization.


optimizer = torch.optim.SGD(
    model.parameters(),
    lr=0.01,
    momentum=0.9,
    nesterov=True
)
```

### Optimizer D: AdaGrad

AdaGrad adapts the learning rate separately for each parameter using accumulated squared gradients.

Frequently updated parameters receive smaller effective learning rates over time.

It can be useful for sparse features, but its effective learning rate may become too small.


optimizer = torch.optim.Adagrad(
    model.parameters(),
    lr=0.01
)
```

### Optimizer E: RMSProp

RMSProp uses a moving average of squared gradients instead of accumulating all historical squared gradients indefinitely.

This helps avoid AdaGrad's continuously shrinking effective learning rate.


optimizer = torch.optim.RMSprop(
    model.parameters(),
    lr=0.001
)
```

### Optimizer F: Adam

Adam combines ideas from momentum and adaptive learning rates.

It maintains estimates of:

- First moment: Moving average of gradients.
- Second moment: Moving average of squared gradients.

It also applies bias correction to these estimates.

Adam is a common starting point for training neural networks.


optimizer = torch.optim.Adam(
    model.parameters(),
    lr=0.001
)
```

### Optimizer G: AdamW

AdamW modifies Adam by decoupling weight decay from the gradient-based adaptive update.

It is widely used in Transformer training and fine-tuning.


optimizer = torch.optim.AdamW(
    model.parameters(),
    lr=0.0001,
    weight_decay=0.01
)
```

### Optimizer comparison

| Optimizer | Main idea | Typical use |
|---|---|---|
| SGD | Basic gradient updates | Baselines and vision models |
| Momentum | Accumulated gradient direction | Faster SGD training |
| Nesterov | Look-ahead momentum | Momentum-based training |
| AdaGrad | Per-parameter adaptive rates | Sparse features |
| RMSProp | Moving average of squared gradients | Various neural networks |
| Adam | Adaptive moments | General deep learning |
| AdamW | Decoupled weight decay | Transformers and fine-tuning |

A reasonable starting point for many small neural network experiments is Adam with a learning rate of 0.001. The best choice depends on the problem.

---

# Phase 3 — Implementing Neural Networks

## 3.1 torch.nn

`torch.nn` is the PyTorch module that provides building blocks for constructing neural networks.

Instead of manually implementing every weight matrix and activation function, we can use predefined layers.


import torch
import torch.nn as nn
```

Common components:

| Component | Purpose |
|---|---|
| `nn.Linear` | Fully connected layer |
| `nn.ReLU` | ReLU activation |
| `nn.Conv2d` | 2D convolution |
| `nn.MaxPool2d` | Spatial downsampling |
| `nn.Flatten` | Flatten dimensions |
| `nn.Dropout` | Regularization |
| `nn.BatchNorm2d` | Normalize convolutional activations |
| `nn.Embedding` | Convert indices into vectors |
| `nn.LSTM` | Sequential processing |
| `nn.CrossEntropyLoss` | Multiclass classification loss |

### Using nn.Sequential

`nn.Sequential` connects layers in order.


model = nn.Sequential(
    nn.Linear(784, 128),
    nn.ReLU(),
    nn.Linear(128, 64),
    nn.ReLU(),
    nn.Linear(64, 10)
)
```

Data flows through each layer sequentially.

```text
784 -> 128 -> ReLU -> 64 -> ReLU -> 10
```

This is suitable for simple architectures.

For complex models involving multiple inputs, branching, skip connections or custom operations, use `nn.Module`.

---

## 3.2 nn.Module

`nn.Module` is the base class for PyTorch neural network models and layers.

It provides functionality for:

- Registering parameters.
- Managing submodules.
- Moving models between devices.
- Switching between training and evaluation modes.
- Saving and loading model states.

### Creating a custom neural network


import torch
import torch.nn as nn
import torch.nn.functional as F

class NeuralNetwork(nn.Module):

    def __init__(self):
        super().__init__()

        self.fc1 = nn.Linear(784, 128)
        self.fc2 = nn.Linear(128, 64)
        self.fc3 = nn.Linear(64, 10)

    def forward(self, x):

        x = torch.flatten(x, start_dim=1)

        x = F.relu(self.fc1(x))

        x = F.relu(self.fc2(x))

        x = self.fc3(x)

        return x

model = NeuralNetwork()

print(model)
```

### Understanding `__init__`

The constructor defines the layers and parameters that the model needs.


self.fc1 = nn.Linear(784, 128)
```

This creates a fully connected layer with 784 input features and 128 output features.

### Understanding `super().__init__()`

This initializes the parent `nn.Module` class.

It is necessary for proper registration and management of the model's layers and parameters.

### Understanding forward()

The `forward()` method defines how input data flows through the network.


def forward(self, x):
    x = self.fc1(x)
    x = F.relu(x)
    return x
```

When we call:


output = model(x)
```

PyTorch invokes the forward computation through the module's call mechanism.

### Counting parameters


total = sum(p.numel() for p in model.parameters())

print(total)
```

For the above network:

```text
Layer 1:
784 * 128 + 128 = 100,480

Layer 2:
128 * 64 + 64 = 8,256

Layer 3:
64 * 10 + 10 = 650

Total = 109,386 parameters
```

---

## 3.3 Building Neural Networks From Scratch

To understand what PyTorch does internally, we can implement a linear layer ourselves.

A linear layer performs:

\[
Y = XW^T + b
\]

### Custom linear layer


import torch
import torch.nn as nn

class CustomLinear(nn.Module):

    def __init__(self, in_features, out_features):
        super().__init__()

        self.weight = nn.Parameter(
            torch.randn(out_features, in_features) * 0.01
        )

        self.bias = nn.Parameter(
            torch.zeros(out_features)
        )

    def forward(self, x):
        return x @ self.weight.T + self.bias
```

`nn.Parameter` registers a tensor as a trainable parameter.

Test:


layer = CustomLinear(3, 2)

x = torch.tensor([
    [1.0, 2.0, 3.0]
])

output = layer(x)

print(output.shape)
```

Output:

```text
torch.Size([1, 2])
```

### Build a network using custom layers


class CustomNetwork(nn.Module):

    def __init__(self):
        super().__init__()

        self.layer1 = CustomLinear(4, 16)
        self.layer2 = CustomLinear(16, 3)

    def forward(self, x):
        x = torch.relu(self.layer1(x))
        x = self.layer2(x)

        return x
```

This network has:

- Four input features.
- One hidden layer with 16 neurons.
- Three output logits.

The model still uses PyTorch's automatic differentiation, but the linear transformation is implemented manually.

### Manual parameter update

Without using a built-in optimizer, a simple SGD update can be implemented as:


loss.backward()

with torch.no_grad():
    for parameter in model.parameters():
        parameter -= 0.01 * parameter.grad

model.zero_grad()
```

This illustrates the fundamental optimization mechanism.

For practical training, use PyTorch optimizers because they implement additional functionality and handle more complex update rules.

---

## 3.4 Training Loops

A training loop repeatedly performs predictions, calculates loss, computes gradients and updates model parameters.

### Important terminology

**Sample:** One individual data example.

**Batch:** A group of samples processed together.

**Batch size:** Number of samples in a batch.

**Iteration:** Usually one processing step for a batch.

**Epoch:** One complete pass through the training dataset.

Example:

```text
Training samples = 60,000
Batch size = 100

Batches per epoch = 600
```

If training for 10 epochs:

```text
Total optimizer updates = 6,000
```

This assumes one optimizer update per batch and no dropped samples.

### Standard training loop


model.train()

for epoch in range(10):

    running_loss = 0.0

    for inputs, targets in train_loader:

        inputs = inputs.to(device)
        targets = targets.to(device)

        # 1. Clear old gradients
        optimizer.zero_grad()

        # 2. Forward propagation
        outputs = model(inputs)

        # 3. Calculate loss
        loss = criterion(outputs, targets)

        # 4. Backpropagation
        loss.backward()

        # 5. Update parameters
        optimizer.step()

        running_loss += loss.item()

    print(
        f"Epoch {epoch+1}: "
        f"Loss = {running_loss / len(train_loader):.4f}"
    )
```

### Understanding each step

`model.train()` enables training behavior for layers such as dropout and batch normalization.

`optimizer.zero_grad()` removes gradients from the previous update.

`model(inputs)` performs the forward pass.

`criterion(outputs, targets)` calculates the loss.

`loss.backward()` computes gradients.

`optimizer.step()` updates the model parameters.

The above loss average is a mean of batch losses. For an exact sample-weighted average when batch sizes differ, multiply each batch loss by its batch size and divide by the total number of samples.

### Training lifecycle

```text
Initialize Model
       |
       v
Load Batch
       |
       v
Forward Pass
       |
       v
Calculate Loss
       |
       v
Backward Pass
       |
       v
Optimizer Step
       |
       v
Next Batch
       |
       v
Next Epoch
       |
       v
Validation and Evaluation
```

---

## 3.5 Datasets and DataLoaders

### Dataset

A dataset represents a collection of samples and their associated targets.

PyTorch provides the `Dataset` class to define how individual samples are retrieved.

### DataLoader

A DataLoader handles:

- Batching.
- Shuffling.
- Iteration.
- Parallel data loading.
- Combining samples into batches.

### TensorDataset example


import torch

from torch.utils.data import TensorDataset, DataLoader

X = torch.randn(1000, 10)

y = torch.randint(0, 3, (1000,))

dataset = TensorDataset(X, y)

loader = DataLoader(
    dataset,
    batch_size=32,
    shuffle=True
)

for inputs, targets in loader:
    print(inputs.shape)
    print(targets.shape)
    break
```

Output:

```text
torch.Size([32, 10])
torch.Size([32])
```

### Important DataLoader arguments

| Argument | Purpose |
|---|---|
| `batch_size` | Number of samples per batch |
| `shuffle` | Randomizes sample order |
| `num_workers` | Number of worker processes for loading |
| `pin_memory` | Can accelerate transfers to CUDA |
| `drop_last` | Drops an incomplete final batch |
| `collate_fn` | Custom batch construction |

For training, shuffling is usually enabled for independent samples.

For validation and testing, shuffling is usually unnecessary.

### Custom Dataset class


from torch.utils.data import Dataset

class CustomDataset(Dataset):

    def __init__(self, features, labels):
        self.features = features
        self.labels = labels

    def __len__(self):
        return len(self.features)

    def __getitem__(self, index):

        x = self.features[index]
        y = self.labels[index]

        return x, y
```

The two essential methods are:

`__len__()` — Returns the number of samples.

`__getitem__()` — Returns an individual sample and its target.

### Train, validation and test datasets

A typical split is:

```text
Training:   70%
Validation: 15%
Testing:    15%
```

The exact ratio depends on the dataset and problem.

Training set:

Used to update model parameters.

Validation set:

Used to select hyperparameters, compare models and monitor generalization.

Test set:

Used for final evaluation on unseen data after model selection.

Never use test results repeatedly to tune the model, because that compromises the independence of the test set.

For time-series or grouped data, use a split that respects time order or group boundaries instead of blindly splitting randomly.

---

## 3.6 Evaluation and Prediction

Training and evaluation are different stages.

During training:

- Gradients are computed.
- Parameters are updated.
- Dropout is active.
- Batch normalization updates running statistics.

During evaluation:

- Parameters remain unchanged.
- Dropout is disabled.
- Batch normalization normally uses stored running statistics.
- Gradient tracking is generally disabled.

### Evaluation mode


model.eval()

correct = 0
total = 0

with torch.no_grad():

    for inputs, targets in test_loader:

        inputs = inputs.to(device)
        targets = targets.to(device)

        outputs = model(inputs)

        predictions = outputs.argmax(dim=1)

        correct += (
            predictions == targets
        ).sum().item()

        total += targets.size(0)

accuracy = correct / total

print(f"Accuracy: {accuracy * 100:.2f}%")
```

`model.eval()` and `torch.no_grad()` serve different purposes.

`model.eval()` changes the behavior of certain layers.

`torch.no_grad()` disables gradient recording.

Both are normally used for inference.

### Making a single prediction


model.eval()

sample = torch.randn(1, 784).to(device)

with torch.no_grad():

    logits = model(sample)

    probabilities = torch.softmax(logits, dim=1)

    predicted_class = probabilities.argmax(dim=1)

print(predicted_class.item())
```

The first dimension of size 1 represents a batch containing one sample.

---

## Complete Phase 3 Project — MNIST Digit Classification

The MNIST dataset contains grayscale images of handwritten digits from 0 to 9.

Each image is 28 × 28 pixels.

This project combines:

- Dataset loading.
- Tensor transformations.
- Neural network construction.
- Training.
- Evaluation.
- Model saving.

### Step 1: Import libraries


import torch
import torch.nn as nn

from torch.utils.data import DataLoader, random_split

from torchvision import datasets, transforms

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

torch.manual_seed(42)
```

### Step 2: Load the dataset


transform = transforms.ToTensor()

full_train = datasets.MNIST(
    root="./data",
    train=True,
    download=True,
    transform=transform
)

test_dataset = datasets.MNIST(
    root="./data",
    train=False,
    download=True,
    transform=transform
)
```

MNIST contains:

- 60,000 original training images.
- 10,000 test images.

Reserve part of the training data for validation.


train_dataset, val_dataset = random_split(
    full_train,
    [55000, 5000],
    generator=torch.Generator().manual_seed(42)
)
```

### Step 3: Create DataLoaders


train_loader = DataLoader(
    train_dataset,
    batch_size=64,
    shuffle=True
)

val_loader = DataLoader(
    val_dataset,
    batch_size=64,
    shuffle=False
)

test_loader = DataLoader(
    test_dataset,
    batch_size=64,
    shuffle=False
)
```

### Step 4: Build the model


class MNISTNetwork(nn.Module):

    def __init__(self):
        super().__init__()

        self.network = nn.Sequential(
            nn.Flatten(),
            nn.Linear(784, 128),
            nn.ReLU(),
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Linear(64, 10)
        )

    def forward(self, x):
        return self.network(x)

model = MNISTNetwork().to(device)
```

Architecture:

```text
Image: [B, 1, 28, 28]
           |
           v
Flatten: [B, 784]
           |
           v
Linear: [B, 128]
           |
           v
ReLU
           |
           v
Linear: [B, 64]
           |
           v
ReLU
           |
           v
Linear: [B, 10]
```

### Step 5: Define loss and optimizer


criterion = nn.CrossEntropyLoss()

optimizer = torch.optim.Adam(
    model.parameters(),
    lr=0.001
)
```

### Step 6: Define an evaluation function


@torch.no_grad()
def evaluate(model, loader):

    model.eval()

    total_loss = 0.0
    correct = 0
    total = 0

    for images, labels in loader:

        images = images.to(device)
        labels = labels.to(device)

        logits = model(images)

        loss = criterion(logits, labels)

        total_loss += loss.item() * labels.size(0)

        predictions = logits.argmax(dim=1)

        correct += (
            predictions == labels
        ).sum().item()

        total += labels.size(0)

    return total_loss / total, correct / total
```

### Step 7: Train the model


epochs = 10

for epoch in range(epochs):

    model.train()

    train_loss = 0.0

    for images, labels in train_loader:

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        logits = model(images)

        loss = criterion(logits, labels)

        loss.backward()

        optimizer.step()

        train_loss += loss.item() * labels.size(0)

    train_loss /= len(train_dataset)

    val_loss, val_accuracy = evaluate(
        model, val_loader
    )

    print(
        f"Epoch {epoch+1}/{epochs} | "
        f"Train Loss: {train_loss:.4f} | "
        f"Val Loss: {val_loss:.4f} | "
        f"Val Accuracy: {val_accuracy*100:.2f}%"
    )
```

### Step 8: Final test evaluation


test_loss, test_accuracy = evaluate(
    model, test_loader
)

print(f"Test Loss: {test_loss:.4f}")
print(f"Test Accuracy: {test_accuracy*100:.2f}%")
```

### Step 9: Save the model


torch.save(
    model.state_dict(),
    "mnist_model.pth"
)
```

This is a complete working feedforward neural network project.

---

# Phase 4 — Improving Models

A neural network that successfully trains is not necessarily a good neural network.

The real objective is **generalization**: the ability to perform well on data that the model has never seen during training.

This phase explains how to identify and fix common problems during model training.

---

## 4.1 Overfitting and Underfitting

### Underfitting

Underfitting occurs when a model fails to learn the underlying patterns in the training data.

The model performs poorly on both training and validation data.

Example:

| Dataset | Accuracy |
|---|---:|
| Training | 62% |
| Validation | 59% |

Possible causes:

- Model is too simple.
- Insufficient training.
- Learning rate is unsuitable.
- Excessive regularization.
- Poor input features.
- Incorrect model architecture.

Possible solutions:

- Increase model capacity.
- Train for more epochs if appropriate.
- Improve input features.
- Tune the learning rate.
- Reduce excessive regularization.

### Overfitting

Overfitting occurs when the model learns the training data too specifically, including noise and accidental patterns.

It performs very well on training data but poorly on unseen data.

Example:

| Dataset | Accuracy |
|---|---:|
| Training | 99% |
| Validation | 74% |

The model has learned to reproduce the training examples but has not generalized effectively.

Possible causes:

- Excessively large model.
- Small dataset.
- Training for too many epochs.
- Insufficient regularization.
- Noisy training data.

Possible solutions:

- Collect more representative data.
- Use data augmentation.
- Apply regularization.
- Use dropout.
- Apply early stopping.
- Reduce model capacity.

### Good fit

A well-generalized model learns meaningful patterns and performs similarly well on training and validation data.

| Dataset | Accuracy |
|---|---:|
| Training | 94% |
| Validation | 92% |

The numbers are illustrative, not universal thresholds.

### Understanding learning curves

```text
Underfitting:

Training Loss   : High
Validation Loss : High


Good Fit:

Training Loss   : Low
Validation Loss : Low and reasonably close


Overfitting:

Training Loss   : Very Low
Validation Loss : Higher and possibly increasing
```

Example of an overfitting training history:

| Epoch | Training loss | Validation loss |
|---:|---:|---:|
| 1 | 1.20 | 1.25 |
| 2 | 0.85 | 0.91 |
| 3 | 0.60 | 0.68 |
| 4 | 0.40 | 0.55 |
| 5 | 0.25 | 0.51 |
| 6 | 0.15 | 0.58 |
| 7 | 0.08 | 0.72 |
| 8 | 0.04 | 0.89 |

At epoch 5, validation loss is lowest.

After that, training loss continues decreasing while validation loss increases.

This is a typical sign of overfitting.

### Bias and variance

Bias describes error caused by overly restrictive assumptions or insufficient model flexibility.

Variance describes sensitivity to the particular training dataset.

Underfitting is commonly associated with high bias.

Overfitting is commonly associated with high variance.

The goal is to find a balance between model capacity and generalization.

---

## 4.2 L1 and L2 Regularization

Regularization introduces additional constraints or penalties that discourage undesirable model complexity.

One common approach is to add a penalty to the original loss.

\[
TotalLoss = OriginalLoss + RegularizationPenalty
\]

The optimizer now attempts to minimize both prediction error and the penalty.

### L1 Regularization

L1 regularization penalizes the absolute magnitude of weights.

\[
L_{total} = L_{original} + \lambda\sum_i |w_i|
\]

Where:

- \(w_i\) represents a model weight.
- \(\lambda\) controls regularization strength.

L1 regularization encourages sparsity.

It can drive some parameters toward zero, potentially producing a model that uses fewer effective features.

### Numerical example

Suppose:

```text
Weights = [2, -3, 1]

Original loss = 0.5

Lambda = 0.1
```

L1 penalty:

\[
0.1(|2|+|-3|+|1|)
\]

\[
= 0.1(6)=0.6
\]

Total loss:

\[
0.5+0.6=1.1
\]

### L1 implementation


l1_lambda = 0.001

outputs = model(inputs)

loss = criterion(outputs, targets)

l1_penalty = sum(
    p.abs().sum()
    for p in model.parameters()
)

loss = loss + l1_lambda * l1_penalty

loss.backward()

optimizer.step()
```

In practice, you may restrict the penalty to weight matrices and exclude biases or normalization parameters.

### L2 Regularization

L2 regularization penalizes the squared magnitude of weights.

\[
L_{total} = L_{original} + \lambda\sum_i w_i^2
\]

Large weights receive a larger penalty.

L2 regularization generally encourages weights to remain smaller and smoother rather than producing sparse solutions.

Using the previous weights:

\[
2^2+(-3)^2+1^2 = 14
\]

Penalty:

\[
0.1 \times 14 = 1.4
\]

Total loss:

\[
0.5+1.4=1.9
\]

### L2 implementation


l2_lambda = 0.001

l2_penalty = sum(
    p.pow(2).sum()
    for p in model.parameters()
)

loss = criterion(outputs, targets)

loss = loss + l2_lambda * l2_penalty
```

An optimizer such as SGD also supports L2-style regularization through its `weight_decay` argument.


optimizer = torch.optim.SGD(
    model.parameters(),
    lr=0.01,
    weight_decay=0.0001
)
```

The exact relationship between L2 regularization and weight decay depends on the optimizer, which we will discuss shortly.

### L1 vs L2

| Feature | L1 | L2 |
|---|---|---|
| Penalty | Absolute weights | Squared weights |
| Formula | Sum of absolute values | Sum of squares |
| Encourages sparsity | Strongly | Generally not |
| Effect | Some weights may become zero | Weights shrink |
| Feature selection | Can help | Less direct |

Too much regularization can cause underfitting.

---

## 4.3 Dropout

Dropout is a regularization technique that randomly sets a fraction of activations to zero during training.

Suppose a hidden layer contains five activations:

```text
[0.8, 0.4, 1.2, 0.7, 0.5]
```

With dropout probability 0.4, one possible mask could be:

```text
[1, 0, 1, 0, 1]
```

Some activations are removed for that forward pass.

In PyTorch's standard inverted dropout, the retained activations are also scaled by:

\[
\frac{1}{1-p}
\]

This keeps their expected value unchanged.

For \(p=0.4\), the scale factor is:

\[
\frac{1}{0.6} \approx 1.667
\]

The mask is sampled again during subsequent training passes.

### Why dropout works

Without dropout, neurons may become overly dependent on specific other neurons.

Dropout forces the network to learn representations that remain useful under random removal of activations.

This can improve generalization.

### PyTorch implementation


model = nn.Sequential(
    nn.Linear(784, 256),
    nn.ReLU(),
    nn.Dropout(p=0.3),

    nn.Linear(256, 128),
    nn.ReLU(),
    nn.Dropout(p=0.3),

    nn.Linear(128, 10)
)
```

`p=0.3` means each activation has a 30% probability of being dropped during training.

### Training vs evaluation


model.train()
```

Dropout is active.


model.eval()
```

Dropout is disabled.

You do not need to manually remove dropout during prediction.

### Choosing dropout probability

Common experimental starting points:

| Dropout | Interpretation |
|---:|---|
| 0.1 | Light regularization |
| 0.3 | Moderate regularization |
| 0.5 | Stronger regularization |

The best value depends on the architecture and dataset.

Excessive dropout can make learning difficult.

---

## 4.4 Batch Normalization

Batch normalization normalizes intermediate activations using statistics calculated over a mini-batch, followed by a learned scaling and shifting operation.

It can make optimization more stable and allow faster training in many architectures.

### Why normalization is useful

As data passes through multiple layers, activation distributions can change during training.

If activations become excessively large or small, optimization can become difficult.

Batch normalization helps control these distributions.

### Mathematical steps

Suppose a feature has values:

```text
[2, 4, 6, 8]
```

Calculate the mean:

\[
\mu = \frac{2+4+6+8}{4}=5
\]

Calculate the population variance for normalization:

\[
\sigma^2 =
\frac{(2-5)^2+(4-5)^2+(6-5)^2+(8-5)^2}{4}
\]

\[
\sigma^2 = \frac{9+1+1+9}{4}=5
\]

Normalize:

\[
\hat{x} = \frac{x-\mu}{\sqrt{\sigma^2+\epsilon}}
\]

The small value \(\epsilon\) prevents division by zero.

Apply learned scale and shift:

\[
y = \gamma\hat{x}+\beta
\]

Where:

- \(\gamma\) is a trainable scaling parameter.
- \(\beta\) is a trainable shifting parameter.

The model can learn an appropriate activation distribution instead of being permanently constrained to zero mean and unit variance.

### BatchNorm1d

Used commonly for fully connected layers.


model = nn.Sequential(
    nn.Linear(100, 64),
    nn.BatchNorm1d(64),
    nn.ReLU(),

    nn.Linear(64, 10)
)
```

### BatchNorm2d

Used commonly in convolutional neural networks.


model = nn.Sequential(
    nn.Conv2d(3, 32, kernel_size=3, padding=1),
    nn.BatchNorm2d(32),
    nn.ReLU()
)
```

For convolutional input shaped `[B, C, H, W]`, BatchNorm2d computes statistics per channel across the batch and spatial dimensions during training.

### Training and evaluation behavior

During training:

- Uses current mini-batch statistics.
- Updates running statistics.

During evaluation:

- Normally uses stored running mean and variance.

This is another reason why `model.eval()` is important.

### Batch normalization vs standardization

Input standardization normalizes the original dataset features.

Batch normalization operates on intermediate neural network activations.

They solve related but different problems.

### BatchNorm vs LayerNorm

BatchNorm uses statistics across a batch and relevant spatial dimensions.

LayerNorm normalizes features within each individual example or token across specified dimensions.

Layer normalization is particularly common in Transformers.


norm = nn.LayerNorm(768)
```

LayerNorm does not depend on other samples in the batch in the same way as BatchNorm.

---

## 4.5 Weight Decay

Weight decay is a technique that reduces parameter magnitudes during optimization.

The objective is to discourage excessively large weights and potentially improve generalization.

A simplified weight decay update is:

\[
w_{new} = (1-\eta\lambda)w_{old} - \eta g
\]

Where:

- \(\eta\) is the learning rate.
- \(\lambda\) is the weight decay coefficient.
- \(g\) is the gradient.

### L2 regularization vs weight decay

For basic SGD, adding an L2 penalty to the loss corresponds to a weight decay update after accounting for the penalty convention.

For adaptive optimizers such as Adam, the two approaches are not generally equivalent.

L2 regularization modifies the gradient:

\[
g' = g+\lambda w
\]

In Adam, this modified gradient enters the adaptive moment calculations.

AdamW instead applies weight decay separately from the adaptive gradient update.

This is called decoupled weight decay.

### PyTorch implementation


optimizer = torch.optim.AdamW(
    model.parameters(),
    lr=0.0003,
    weight_decay=0.01
)
```

Weight decay is particularly common in Transformer fine-tuning.

In more advanced implementations, biases and normalization parameters are often placed in parameter groups with no weight decay.


decay = []
no_decay = []

for name, param in model.named_parameters():

    if not param.requires_grad:
        continue

    if param.ndim < 2:
        no_decay.append(param)
    else:
        decay.append(param)

optimizer = torch.optim.AdamW(
    [
        {"params": decay, "weight_decay": 0.01},
        {"params": no_decay, "weight_decay": 0.0}
    ],
    lr=0.0003
)
```

This is a common heuristic rather than a universal rule.

---

## 4.6 Learning-Rate Scheduling

A fixed learning rate is not always optimal throughout training.

At the beginning, relatively large updates may help the model make rapid progress.

Later, smaller updates may help refine the solution.

A learning-rate scheduler changes the learning rate during training.

### StepLR

Reduces the learning rate by a fixed factor after a specified number of epochs.


optimizer = torch.optim.Adam(
    model.parameters(),
    lr=0.001
)

scheduler = torch.optim.lr_scheduler.StepLR(
    optimizer,
    step_size=5,
    gamma=0.5
)
```

Call after each epoch:


scheduler.step()
```

Example:

| Epoch range | Learning rate |
|---|---:|
| 1–5 | 0.001 |
| 6–10 | 0.0005 |
| 11–15 | 0.00025 |
| 16–20 | 0.000125 |

### Exponential decay

The learning rate decreases exponentially.

\[
\eta_t = \eta_0\gamma^t
\]


scheduler = (
    torch.optim.lr_scheduler.ExponentialLR(
        optimizer,
        gamma=0.95
    )
)
```

### ReduceLROnPlateau

Reduces the learning rate when a monitored metric stops improving.


scheduler = (
    torch.optim.lr_scheduler.ReduceLROnPlateau(
        optimizer,
        mode="min",
        factor=0.5,
        patience=3
    )
)
```

After validation:


scheduler.step(val_loss)
```

Unlike StepLR, this scheduler needs the monitored metric.

### Cosine annealing

Cosine annealing gradually decreases the learning rate according to a cosine-shaped schedule.

\[
\eta_t =
\eta_{min}+
\frac{1}{2}(\eta_{max}-\eta_{min})
\left(1+\cos\left(\frac{\pi t}{T}\right)\right)
\]


scheduler = (
    torch.optim.lr_scheduler.CosineAnnealingLR(
        optimizer,
        T_max=20,
        eta_min=0.00001
    )
)
```

Cosine schedules are commonly used in modern deep learning.

### Learning-rate warmup

Warmup starts with a small learning rate and gradually increases it before applying the main schedule.

This can stabilize early training, particularly for large Transformers.

Example:

```text
Step 1:    0.000001
Step 100:  0.000010
Step 500:  0.000050
Step 1000: 0.000100
```

After warmup, the learning rate may decay gradually.

### Scheduler comparison

| Scheduler | Behavior |
|---|---|
| StepLR | Reduces at fixed intervals |
| ExponentialLR | Exponential decay |
| ReduceLROnPlateau | Reduces when improvement stalls |
| CosineAnnealingLR | Smooth cosine-shaped decay |
| Warmup + decay | Gradual increase followed by decay |

---

## 4.7 Early Stopping

Early stopping prevents unnecessary training after the model stops improving on validation data.

Suppose the model is configured for 100 epochs.

However, validation loss is lowest at epoch 18 and begins increasing afterward.

Continuing training may make the model overfit.

Early stopping monitors validation performance and stops training when there has been no improvement for a specified number of epochs.

This number is called patience.

Example:

```text
Patience = 3

Epoch 10: Validation loss = 0.42  Best
Epoch 11: Validation loss = 0.45  No improvement
Epoch 12: Validation loss = 0.47  No improvement
Epoch 13: Validation loss = 0.46  No improvement

Stop training.
Restore epoch 10 model.
```

### PyTorch implementation


import copy

best_loss = float("inf")

patience = 5
counter = 0

best_state = None

for epoch in range(100):

    model.train()

    for inputs, targets in train_loader:

        inputs = inputs.to(device)
        targets = targets.to(device)

        optimizer.zero_grad()

        outputs = model(inputs)

        loss = criterion(outputs, targets)

        loss.backward()

        optimizer.step()

    val_loss, val_accuracy = evaluate(
        model, val_loader
    )

    print(
        f"Epoch {epoch+1}: "
        f"Val Loss = {val_loss:.4f}"
    )

    if val_loss < best_loss:

        best_loss = val_loss

        best_state = copy.deepcopy(
            model.state_dict()
        )

        counter = 0

    else:

        counter += 1

    if counter >= patience:

        print("Early stopping")

        break

if best_state is not None:
    model.load_state_dict(best_state)
```

Using `copy.deepcopy()` is important because the model continues to change during training.

The best checkpoint must be preserved independently.

### Combined model improvement strategy

A practical neural network training pipeline can include:

```text
Training Data
      |
      v
Data Augmentation
      |
      v
Neural Network
      |
      +-- Batch Normalization
      +-- Dropout
      |
      v
Loss Function
      |
      +-- Regularization
      |
      v
Optimizer
      |
      +-- Weight Decay
      +-- Learning Rate Scheduler
      |
      v
Validation
      |
      +-- Early Stopping
      |
      v
Best Model Checkpoint
```

Do not apply every technique blindly.

Start with a baseline, identify the actual problem and introduce improvements systematically.

---

# Phase 5 — Advanced Neural Networks

A basic feedforward network is useful for structured data and simple tasks.

However, images, sequences, language and complex relationships often benefit from specialized architectures.

This phase covers:

- Convolutional Neural Networks.
- Recurrent Neural Networks.
- LSTMs.
- Embeddings.
- Attention.
- Transformers.
- Custom architectures.

---

## 5.1 Convolutional Neural Networks (CNNs)

A Convolutional Neural Network is a neural network architecture designed to exploit spatial structure in data.

CNNs are especially useful for:

- Image classification.
- Object detection.
- Medical image analysis.
- Face recognition.
- Image segmentation.
- Video analysis.

### Why not simply use a fully connected network for images?

Suppose we have a color image:

```text
Height = 224
Width = 224
Channels = 3
```

Total input values:

\[
224\times224\times3=150,528
\]

If we connect every pixel to 1,000 hidden neurons, the first dense layer alone needs more than 150 million weights.

A fully connected network also does not inherently exploit the fact that nearby pixels are spatially related.

CNNs solve these problems using:

- Local connectivity.
- Shared weights.
- Convolutional filters.
- Hierarchical feature extraction.

### What is convolution?

Convolution in CNNs applies a small learnable filter across an input image.

The filter is also called a kernel.

For example:

```text
Input Image:

1 2 3 0 1
4 5 6 1 2
7 8 9 2 3
1 2 3 4 5
0 1 2 3 4
```

A 3 × 3 filter:

```text
1 0 -1
1 0 -1
1 0 -1
```

The filter moves across the image.

At each position, corresponding values are multiplied and summed.

For the top-left region:

```text
Input region:       Filter:

1 2 3               1 0 -1
4 5 6               1 0 -1
7 8 9               1 0 -1
```

Calculate:

\[
(1\times1)+(2\times0)+(3\times-1)
\]

\[
+(4\times1)+(5\times0)+(6\times-1)
\]

\[
+(7\times1)+(8\times0)+(9\times-1)
\]

\[
=1-3+4-6+7-9=-6
\]

The result at this position is -6, assuming zero bias.

The process repeats across the input.

The output is called a feature map.

During training, the filters are learned rather than manually specified.

### What does a CNN learn?

Early convolutional layers often learn:

- Edges.
- Color transitions.
- Simple textures.

Intermediate layers may learn:

- Shapes.
- Repeated patterns.
- Object parts.

Deeper layers may learn:

- More complex object representations.
- Task-specific visual features.

### Kernel size

Kernel size determines the spatial dimensions of the filter.

Common choices:

- 1 × 1
- 3 × 3
- 5 × 5
- 7 × 7

A 3 × 3 kernel is a common choice.

### Stride

Stride determines how far the filter moves at each step.

Stride 1:

The filter moves one pixel at a time.

Stride 2:

The filter moves two pixels at a time, reducing the output's spatial dimensions more aggressively.

### Padding

Padding adds values, commonly zeros, around the input boundary.

Without padding, convolution often reduces spatial dimensions.

Padding can preserve the spatial size when combined with an appropriate kernel size and stride.

### Convolution output size

For one spatial dimension:

\[
Output =
\left\lfloor
\frac{Input+2P-D(K-1)-1}{S}
\right\rfloor+1
\]

Where:

- \(P\) = padding.
- \(K\) = kernel size.
- \(S\) = stride.
- \(D\) = dilation.

For dilation 1:

\[
Output =
\left\lfloor
\frac{Input+2P-K}{S}
\right\rfloor+1
\]

Example:

```text
Input size = 28
Kernel = 3
Padding = 1
Stride = 1
Dilation = 1
```

\[
Output = \frac{28+2-3}{1}+1=28
\]

The spatial size is preserved.

### PyTorch convolution


conv = nn.Conv2d(
    in_channels=3,
    out_channels=32,
    kernel_size=3,
    stride=1,
    padding=1
)

x = torch.randn(16, 3, 224, 224)

output = conv(x)

print(output.shape)
```

Output:

```text
torch.Size([16, 32, 224, 224])
```

The layer converts three input channels into 32 output feature maps.

### Number of convolution parameters

For a standard convolution with bias:

\[
Parameters =
(C_{in}\times K_h\times K_w+1)
\times C_{out}
\]

Example:

```text
Input channels = 3
Output channels = 32
Kernel = 3 x 3
```

\[
(3\times3\times3+1)\times32
\]

\[
=896
\]

The same learned filters are reused across spatial positions, which makes convolution parameter-efficient.

### Pooling

Pooling reduces spatial dimensions.

Max pooling selects the largest value within a region.

Example:

```text
Input:

1 3 2 4
5 6 1 2
7 2 8 3
1 4 5 9
```

Using 2 × 2 max pooling with stride 2:

```text
Output:

6 4
7 9
```

PyTorch:


pool = nn.MaxPool2d(
    kernel_size=2,
    stride=2
)

x = torch.randn(16, 32, 28, 28)

print(pool(x).shape)
```

Output:

```text
torch.Size([16, 32, 14, 14])
```

Pooling reduces computational cost and can improve robustness to small spatial changes.

### CNN architecture

A simple CNN contains:

```text
Input Image
     |
     v
Convolution
     |
     v
Activation
     |
     v
Pooling
     |
     v
Convolution
     |
     v
Activation
     |
     v
Pooling
     |
     v
Flatten / Global Pooling
     |
     v
Fully Connected Layer
     |
     v
Class Scores
```

### CNN implementation for MNIST


class MNISTCNN(nn.Module):

    def __init__(self):
        super().__init__()

        self.features = nn.Sequential(

            nn.Conv2d(1, 32, 3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(32, 64, 3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2)
        )

        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Linear(64 * 7 * 7, 128),
            nn.ReLU(),
            nn.Linear(128, 10)
        )

    def forward(self, x):

        x = self.features(x)

        x = self.classifier(x)

        return x
```

### Shape calculation

```text
Input:
[B, 1, 28, 28]

Conv1:
[B, 32, 28, 28]

MaxPool1:
[B, 32, 14, 14]

Conv2:
[B, 64, 14, 14]

MaxPool2:
[B, 64, 7, 7]

Flatten:
[B, 3136]

Linear:
[B, 128]

Output:
[B, 10]
```

The same training loop from Phase 3 can train this CNN.

Only the architecture changes.

---

## 5.2 RNNs and LSTMs

### Sequential data

Some data has a meaningful order.

Examples:

- Sentences.
- Audio.
- Stock price sequences.
- Sensor readings.
- Weather measurements.
- Time-series data.

Consider:

```text
The cat sat on the mat.
```

The meaning of each word depends partly on the surrounding words and their order.

A basic feedforward network does not inherently maintain a sequential hidden state.

Recurrent Neural Networks are designed to process sequences.

### Recurrent Neural Network (RNN)

An RNN processes one sequence element at a time while maintaining a hidden state.

The hidden state acts as a learned representation of information from previous time steps.

```text
x1         x2         x3         x4
 |          |          |          |
 v          v          v          v
RNN -----> RNN -----> RNN -----> RNN
 |          |          |          |
 v          v          v          v
h1         h2         h3         h4
```

The same recurrent parameters are reused at every time step.

Mathematical representation:

\[
h_t = \tanh(W_{xh}x_t+W_{hh}h_{t-1}+b)
\]

Where:

- \(x_t\) is the current input.
- \(h_{t-1}\) is the previous hidden state.
- \(h_t\) is the current hidden state.

The current hidden state depends on both the current input and previous information.

### RNN example

Suppose we want to classify:

```text
"I love this movie"
```

The network processes:

```text
I -> love -> this -> movie
```

Each step updates the hidden state.

The final hidden representation can be used to predict sentiment.

### PyTorch RNN


rnn = nn.RNN(
    input_size=20,
    hidden_size=64,
    num_layers=1,
    batch_first=True
)

x = torch.randn(32, 10, 20)

output, hidden = rnn(x)

print(output.shape)
print(hidden.shape)
```

Output:

```text
torch.Size([32, 10, 64])
torch.Size([1, 32, 64])
```

Interpretation:

```text
32 = Batch size
10 = Sequence length
20 = Input features per time step
64 = Hidden features
```

`output` contains the hidden representation at each time step.

`hidden` contains the final hidden state for each recurrent layer and direction.

### Backpropagation Through Time (BPTT)

RNNs are trained by unfolding the recurrent computation across time.

Gradients are propagated backward through these time steps.

Long sequences can make this difficult because repeated transformations may cause vanishing or exploding gradients.

Basic RNNs struggle to preserve information across long distances.

---

### LSTM — Long Short-Term Memory

LSTM is a specialized recurrent architecture designed to improve the handling of long-term dependencies.

It introduces a cell state and several gates that control information flow.

The three main gates are:

1. Forget gate.
2. Input gate.
3. Output gate.

### Forget gate

Determines how much previous cell-state information should be retained.

\[
f_t = \sigma(W_f[h_{t-1},x_t]+b_f)
\]

Values close to 1 retain information.

Values close to 0 discard information.

### Input gate

Determines how much new information should be written into the cell state.

\[
i_t = \sigma(W_i[h_{t-1},x_t]+b_i)
\]

A candidate cell state is computed:

\[
\tilde{C}_t =
\tanh(W_c[h_{t-1},x_t]+b_c)
\]

### Cell state update

\[
C_t = f_t\odot C_{t-1}
+ i_t\odot\tilde{C}_t
\]

The symbol \(\odot\) means element-wise multiplication.

The cell state combines retained old information with selected new information.

### Output gate

Determines which information from the cell state contributes to the hidden state.

\[
o_t = \sigma(W_o[h_{t-1},x_t]+b_o)
\]

\[
h_t = o_t\odot\tanh(C_t)
\]

### LSTM intuition

Consider:

```text
"The student who studied all night passed the exam."
```

An LSTM can learn to retain useful information about the student while processing intervening words.

The gates help manage what information is remembered, updated or exposed.

### PyTorch LSTM


lstm = nn.LSTM(
    input_size=20,
    hidden_size=64,
    num_layers=2,
    batch_first=True
)

x = torch.randn(32, 10, 20)

output, (hidden, cell) = lstm(x)

print(output.shape)
print(hidden.shape)
print(cell.shape)
```

Output:

```text
torch.Size([32, 10, 64])
torch.Size([2, 32, 64])
torch.Size([2, 32, 64])
```

### LSTM classification model


class LSTMClassifier(nn.Module):

    def __init__(
        self,
        input_size,
        hidden_size,
        num_classes
    ):
        super().__init__()

        self.lstm = nn.LSTM(
            input_size=input_size,
            hidden_size=hidden_size,
            batch_first=True
        )

        self.fc = nn.Linear(
            hidden_size,
            num_classes
        )

    def forward(self, x):

        output, (hidden, cell) = self.lstm(x)

        final_hidden = hidden[-1]

        logits = self.fc(final_hidden)

        return logits
```

This example assumes fixed-length or appropriately handled sequences.

For variable-length padded sequences, use appropriate masking or packed sequences so padding does not incorrectly determine the final representation.

### RNN vs LSTM vs GRU

| Feature | RNN | LSTM | GRU |
|---|---|---|---|
| Hidden state | Yes | Yes | Yes |
| Separate cell state | No | Yes | No |
| Gates | Basic recurrence | Three main gates | Two main gates |
| Long-term dependencies | Difficult | Improved | Improved |
| Complexity | Low | Higher | Moderate |
| Training speed | Often faster | Often slower | Often between RNN and LSTM |

GRU stands for Gated Recurrent Unit.

Transformers have become dominant for many language tasks, but recurrent models remain useful for certain time-series, streaming and resource-constrained applications.

---

## 5.3 Embeddings

An embedding is a learned dense numerical representation of an item.

Items can include:

- Words.
- Tokens.
- Products.
- Users.
- Categories.
- Images.
- Documents.

Neural networks operate on numbers, not raw words.

Embeddings provide a way to represent discrete items using continuous vectors.

### One-hot encoding

Suppose the vocabulary contains:

```text
cat
dog
car
```

One-hot representation:

```text
cat = [1, 0, 0]
dog = [0, 1, 0]
car = [0, 0, 1]
```

Problems:

- Vectors can become very large.
- The representation is sparse.
- Semantic relationships are not represented directly.

### Dense embeddings

An embedding model might learn:

```text
cat = [0.8, 0.2, 0.7]
dog = [0.7, 0.3, 0.8]
car = [0.1, 0.9, 0.2]
```

These are illustrative vectors.

In a well-trained semantic embedding space, related items can have similar representations.

The exact geometry depends on the training objective and data.

### Embedding matrix

Suppose:

```text
Vocabulary size = 10,000
Embedding dimension = 128
```

The embedding matrix has shape:

```text
[10000, 128]
```

Each token ID selects one row of the matrix.

Total parameters:

\[
10000\times128=1,280,000
\]

### PyTorch embedding layer


embedding = nn.Embedding(
    num_embeddings=10000,
    embedding_dim=128
)

tokens = torch.tensor([
    [10, 25, 7, 80],
    [4, 9, 31, 12]
], dtype=torch.long)

vectors = embedding(tokens)

print(vectors.shape)
```

Output:

```text
torch.Size([2, 4, 128])
```

Interpretation:

```text
2 = Number of sentences
4 = Tokens per sentence
128 = Embedding features per token
```

The embedding layer converts integer token IDs into trainable vectors.

### Embeddings in text classification

```text
Raw Text
    |
    v
Tokenization
    |
    v
Token IDs
    |
    v
Embedding Layer
    |
    v
Vector Representations
    |
    v
LSTM / Transformer / Classifier
    |
    v
Prediction
```

### Static vs contextual embeddings

Static embeddings assign a fixed vector to a word or token regardless of context.

Examples include traditional Word2Vec and GloVe representations.

Contextual embeddings depend on surrounding tokens.

Consider:

```text
I deposited money in the bank.

I sat on the river bank.
```

The word "bank" has different meanings.

A contextual model such as BERT produces different contextual representations depending on the sentence.

### Cosine similarity

Cosine similarity measures the angle between two vectors.

\[
CosineSimilarity(A,B)=
\frac{A\cdot B}{||A||||B||}
\]

A value close to 1 indicates similar directions.

A value close to 0 indicates approximately orthogonal vectors.

A value close to -1 indicates opposite directions.


import torch.nn.functional as F

a = torch.tensor([0.8, 0.2, 0.7])

b = torch.tensor([0.7, 0.3, 0.8])

similarity = F.cosine_similarity(
    a, b, dim=0
)

print(similarity.item())
```

Embeddings are fundamental to:

- Semantic search.
- Recommendation systems.
- Retrieval-Augmented Generation (RAG).
- Document clustering.
- Similarity search.
- Text classification.

---

## 5.4 Attention and Transformers

### Why attention?

Consider the sentence:

```text
The animal did not cross the street because it was tired.
```

To understand the word "it", the model needs to relate it to "animal".

Attention allows a model to calculate how strongly different positions in a sequence should influence the representation of a particular position.

Instead of relying entirely on a single recurrent hidden state, attention directly combines information from relevant positions.

### Query, Key and Value

Attention uses three learned representations:

- Query (Q).
- Key (K).
- Value (V).

A useful intuition:

Query: What information is this token looking for?

Key: What information does each token offer for matching?

Value: What information should be passed forward if the match is strong?

For self-attention, Q, K and V are learned projections of the same input representations.

\[
Q=XW_Q
\]

\[
K=XW_K
\]

\[
V=XW_V
\]

The projection matrices are trainable.

### Scaled dot-product attention

The standard formula is:

\[
Attention(Q,K,V)=
Softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
\]

Where:

- \(QK^T\) calculates compatibility scores.
- \(d_k\) is the key dimension.
- Scaling controls the magnitude of scores.
- Softmax converts scores into attention weights.
- Multiplication by V produces weighted combinations of value vectors.

### Step-by-step attention

Suppose we have three tokens:

```text
The cat sleeps
```

For the token "sleeps", suppose the attention scores after softmax are:

```text
The    = 0.10
cat    = 0.70
sleeps = 0.20
```

The resulting representation for "sleeps" combines the value vectors:

\[
Output =
0.10V_{The}
+0.70V_{cat}
+0.20V_{sleeps}
\]

The model gives greater weight to the representation of "cat" in this illustrative attention head.

Actual attention weights are learned dynamically and may differ across layers and heads.

### Numerical attention example

Let:

\[
Q =
\begin{bmatrix}
1&0
\end{bmatrix}
\]

\[
K =
\begin{bmatrix}
1&0\\
0&1\\
1&1
\end{bmatrix}
\]

\[
V =
\begin{bmatrix}
2&0\\
0&2\\
1&1
\end{bmatrix}
\]

Calculate:

\[
QK^T = [1,0,1]
\]

Scale by \(\sqrt{2}\):

\[
[0.707,0,0.707]
\]

Apply softmax:

\[
[0.401,0.198,0.401]
\]

Multiply by V:

\[
Output =
0.401[2,0]+
0.198[0,2]+
0.401[1,1]
\]

Approximately:

\[
Output=[1.203,0.797]
\]

This output is a weighted combination of the value vectors.

### Implementing attention from scratch


import math

def scaled_dot_product_attention(
    Q, K, V, mask=None
):

    d_k = Q.size(-1)

    scores = (
        Q @ K.transpose(-2, -1)
    ) / math.sqrt(d_k)

    if mask is not None:

        scores = scores.masked_fill(
            ~mask,
            float("-inf")
        )

    weights = torch.softmax(
        scores,
        dim=-1
    )

    output = weights @ V

    return output, weights
```

Here the mask is Boolean, with `True` indicating positions that are allowed to attend.

Each query should have at least one allowed key to avoid an all-masked softmax row.

Test:


Q = torch.randn(2, 5, 64)
K = torch.randn(2, 5, 64)
V = torch.randn(2, 5, 64)

output, weights = scaled_dot_product_attention(
    Q, K, V
)

print(output.shape)
print(weights.shape)
```

Output:

```text
torch.Size([2, 5, 64])
torch.Size([2, 5, 5])
```

Each token can receive information from the five sequence positions.

---

### Self-attention

Self-attention occurs when Q, K and V are derived from the same sequence.

It allows tokens to build contextual representations using other tokens in that sequence.

### Cross-attention

Cross-attention occurs when queries come from one sequence or representation and keys and values come from another.

For example, in a translation model:

- Queries may come from the target-language decoder.
- Keys and values may come from the source-language encoder.

### Multi-head attention

Instead of using a single attention operation, Transformers commonly use multiple attention heads.

Each head has its own learned projections and can learn different relationships.

For example, different heads may respond to:

- Nearby words.
- Long-distance dependencies.
- Syntactic relationships.
- Entity references.

These roles are not explicitly assigned and are not guaranteed to be interpretable.

Multi-head attention combines the outputs of all heads.

```text
Input Representations
        |
        +--> Attention Head 1
        |
        +--> Attention Head 2
        |
        +--> Attention Head 3
        |
        +--> Attention Head 4
        |
        v
    Concatenate
        |
        v
 Output Projection
```

PyTorch:


attention = nn.MultiheadAttention(
    embed_dim=128,
    num_heads=8,
    batch_first=True
)

x = torch.randn(32, 20, 128)

output, weights = attention(
    x, x, x
)

print(output.shape)
```

Output:

```text
torch.Size([32, 20, 128])
```

With 128 embedding features and 8 heads:

\[
HeadDimension = 128/8=16
\]

The embedding dimension must be divisible by the number of heads in this standard PyTorch implementation.

---

### Positional encoding

Attention alone does not inherently encode the order of tokens.

Consider:

```text
Dog bites man.
Man bites dog.
```

The words are similar, but the meaning changes because of their order.

Transformers therefore use positional information.

A simple approach is to add positional vectors to token embeddings.

\[
Input = TokenEmbedding+PositionEmbedding
\]

The original Transformer uses sinusoidal positional encodings.

\[
PE(pos,2i)=
\sin\left(\frac{pos}{10000^{2i/d_{model}}}\right)
\]

\[
PE(pos,2i+1)=
\cos\left(\frac{pos}{10000^{2i/d_{model}}}\right)
\]

Other architectures use learned positional embeddings or methods such as rotary positional embeddings.

### Causal attention

In an autoregressive language model, a token must not access future tokens while predicting the next token.

For a four-token sequence, the allowed attention pattern is:

```text
        T1  T2  T3  T4

T1      1   0   0   0
T2      1   1   0   0
T3      1   1   1   0
T4      1   1   1   1
```

This is called a causal mask.

It prevents information leakage from future tokens.

---

### What is a Transformer?

A Transformer is a neural network architecture built around attention mechanisms and position-wise feedforward networks.

It processes token representations through repeated Transformer blocks.

A typical block contains:

1. Multi-head attention.
2. Residual connections.
3. Layer normalization.
4. Feedforward neural network.
5. Another residual connection and normalization.

The exact order varies between architectures.

```text
Token IDs
    |
    v
Token Embeddings
    |
    v
Positional Information
    |
    v
Transformer Block
    |
    +-- Multi-Head Attention
    +-- Residual Connection
    +-- Layer Normalization
    +-- Feedforward Network
    +-- Residual Connection
    |
    v
More Transformer Blocks
    |
    v
Output Head
```

### Residual connections

A residual connection adds the original input to the output of a transformation.

\[
y=x+F(x)
\]

This helps preserve information and improves gradient flow in deep networks.

### Feedforward network in a Transformer

Each token representation passes through a small feedforward network.

A common simplified form:

\[
FFN(x)=W_2GELU(W_1x+b_1)+b_2
\]

Example dimensions:

```text
128 -> 512 -> 128
```

The attention operation mixes information across tokens.

The feedforward network transforms each token's representation independently using shared parameters.

### Transformer families

#### Encoder-only

Example: BERT.

Useful for:

- Text classification.
- Named entity recognition.
- Contextual embeddings.
- Extractive question answering.

#### Decoder-only

Examples: GPT-style language models.

Useful for:

- Text generation.
- Conversational systems.
- Autoregressive code generation.

They predict the next token based on previous tokens.

#### Encoder-decoder

Examples: T5 and original translation Transformers.

Useful for:

- Translation.
- Summarization.
- Sequence-to-sequence tasks.

### Transformer vs RNN

| Feature | RNN/LSTM | Transformer |
|---|---|---|
| Main mechanism | Recurrence | Attention |
| Training parallelism | Limited across time steps | High across sequence positions |
| Long-range relationships | Recurrent path | Direct attention connections |
| Position information | Recurrence provides order | Explicit positional mechanism |
| Sequence memory | Hidden/cell state | Token representations and attention |
| Standard attention cost | Not applicable | Quadratic in sequence length |

Standard full self-attention has a sequence-length-squared attention matrix, which can become expensive for long sequences.

Optimized implementations can reduce memory overhead, but the basic full-attention computation still scales quadratically with sequence length.

---

## 5.5 Custom Neural Network Architectures

A custom architecture is a network designed around a particular problem rather than simply stacking standard layers.

Examples:

- CNN + LSTM for video classification.
- Embedding + LSTM for sentiment analysis.
- CNN + attention for image understanding.
- Dual-input networks for image and text.
- Autoencoders for dimensionality reduction.

### A. Residual network

A residual block allows information to bypass one or more transformations.


class ResidualBlock(nn.Module):

    def __init__(self, features):
        super().__init__()

        self.fc1 = nn.Linear(features, features)
        self.fc2 = nn.Linear(features, features)

    def forward(self, x):

        identity = x

        out = F.relu(self.fc1(x))

        out = self.fc2(out)

        out = out + identity

        return F.relu(out)
```

The input and output dimensions must match for direct addition.

If they differ, a projection layer can align them.

### B. Autoencoder

An autoencoder is a neural network trained to reconstruct its input.

It consists of:

1. Encoder.
2. Latent representation.
3. Decoder.

```text
Original Input
      |
      v
   Encoder
      |
      v
Latent Representation
      |
      v
   Decoder
      |
      v
Reconstructed Input
```

The encoder compresses or transforms the input.

The decoder attempts to reconstruct the original input from the latent representation.

### Autoencoder example


class Autoencoder(nn.Module):

    def __init__(self):
        super().__init__()

        self.encoder = nn.Sequential(
            nn.Linear(784, 256),
            nn.ReLU(),
            nn.Linear(256, 32)
        )

        self.decoder = nn.Sequential(
            nn.Linear(32, 256),
            nn.ReLU(),
            nn.Linear(256, 784),
            nn.Sigmoid()
        )

    def forward(self, x):

        x = x.reshape(x.size(0), 784)

        latent = self.encoder(x)

        reconstructed = self.decoder(latent)

        return reconstructed
```

For input images scaled to [0, 1], the sigmoid output is appropriate for this example.

Training loss:


reconstruction_loss = nn.MSELoss()

reconstructed = model(images)

original = images.reshape(images.size(0), 784)

loss = reconstruction_loss(
    reconstructed,
    original
)
```

Unlike classification, the target is the input itself.

Applications include:

- Dimensionality reduction.
- Denoising.
- Representation learning.
- Anomaly detection.

For anomaly detection, a model can be trained on normal examples and evaluated using reconstruction error, although high reconstruction error is not a guaranteed indicator of an anomaly.

### C. Multi-input neural network

Suppose we want to classify a product using both its image and textual description.

```text
Product Image          Product Description
      |                          |
      v                          v
 Image Encoder             Text Encoder
      |                          |
      v                          v
 Image Features             Text Features
      |                          |
      +------------+-------------+
                   |
                   v
               Concatenate
                   |
                   v
                Classifier
```

Example:


class MultiInputModel(nn.Module):

    def __init__(self):
        super().__init__()

        self.image_encoder = nn.Sequential(
            nn.Flatten(),
            nn.Linear(3 * 32 * 32, 128),
            nn.ReLU()
        )

        self.text_encoder = nn.Sequential(
            nn.Linear(100, 64),
            nn.ReLU()
        )

        self.classifier = nn.Sequential(
            nn.Linear(128 + 64, 64),
            nn.ReLU(),
            nn.Linear(64, 5)
        )

    def forward(self, image, text_features):

        image_features = self.image_encoder(image)

        text_features = self.text_encoder(
            text_features
        )

        combined = torch.cat(
            [image_features, text_features],
            dim=1
        )

        return self.classifier(combined)
```

This simplified example assumes the text has already been converted into a 100-dimensional numerical representation.

Custom architectures are created by combining modules according to the structure of the problem.

---

# Phase 6 — Fine-Tuning and Transfer Learning

Training a large neural network from scratch can require:

- Large datasets.
- Significant GPU memory.
- Long training times.
- High computational costs.

Transfer learning allows us to reuse knowledge learned by an existing model.

This is one of the most practical approaches to building real-world deep learning applications.

---

## 6.1 Pretrained Models

A pretrained model is a model whose parameters have already been trained on an existing dataset or learning objective.

Examples:

| Model | Architecture | Common application |
|---|---|---|
| ResNet | CNN | Image classification |
| EfficientNet | CNN | Image recognition |
| MobileNet | Lightweight CNN | Mobile vision |
| BERT | Transformer encoder | Text understanding |
| DistilBERT | Smaller Transformer | Efficient NLP |
| ViT | Vision Transformer | Image classification |
| GPT-style models | Decoder Transformer | Text generation |

A pretrained model has already learned useful representations.

For example, a CNN trained on a large image dataset may have learned features related to:

- Edges.
- Textures.
- Shapes.
- Object parts.
- Complex visual patterns.

These features may be useful for a different image classification task.

### Pretraining vs fine-tuning

Pretraining:

The model learns general representations from a large dataset.

Fine-tuning:

The pretrained model is adapted to a specific task or domain.

Example:

```text
Pretrain on large image dataset
               |
               v
Learn General Visual Features
               |
               v
Fine-tune on Plant Disease Images
               |
               v
Plant Disease Classifier
```

---

## 6.2 Feature Extraction

Feature extraction uses a pretrained model as a fixed representation generator.

Instead of training the entire network, we:

1. Load a pretrained model.
2. Remove or bypass its original classification head.
3. Freeze the pretrained feature extractor.
4. Add a new task-specific classifier.
5. Train only the new classifier.

Suppose a pretrained CNN was originally trained to classify 1,000 categories.

Our task is to classify three categories.

We can replace its final classification layer with a new layer producing three outputs.

```text
Original Model:

Image
  |
  v
Pretrained Feature Extractor
  |
  v
1000-Class Head


Transfer Learning:

Image
  |
  v
Frozen Feature Extractor
  |
  v
New 3-Class Head
```

The new head learns how to use the pretrained representations.

### Advantages

- Faster training.
- Lower memory consumption.
- Fewer trainable parameters.
- Useful for smaller datasets.

### Limitation

The pretrained features may not be sufficiently specific to the new task.

For example, features learned from ordinary photographs may not fully capture specialized patterns in medical scans.

In such cases, fine-tuning some or all of the pretrained layers may improve performance.

---

## 6.3 Freezing and Unfreezing Layers

Freezing a parameter means preventing gradient computation and optimization updates for that parameter.

In PyTorch:


for parameter in model.parameters():

    parameter.requires_grad = False
```

To unfreeze:


for parameter in model.parameters():

    parameter.requires_grad = True
```

### Freeze selected layers


for parameter in model.layer1.parameters():

    parameter.requires_grad = False
```

### Why freeze early layers?

Early layers often learn more general features.

Later layers tend to become more task-specific.

A common strategy is:

- Freeze early layers.
- Train a new classification head.
- Unfreeze later layers if necessary.
- Fine-tune with a smaller learning rate.

### Important distinction

`requires_grad=False` freezes parameters, but it does not automatically stop BatchNorm running-statistic updates or disable dropout.

If a frozen backbone should remain behaviorally fixed, put it in evaluation mode during head training.


model.train()

model.backbone.eval()
```

Call this after `model.train()`, because `model.train()` recursively changes the mode of submodules.

---

## 6.4 Fine-Tuning Pretrained CNNs

Let's use ResNet18 from torchvision.

ResNet is a convolutional neural network architecture that uses residual connections.

### Step 1: Load pretrained model


import torch
import torch.nn as nn

from torchvision import models

from torchvision.models import ResNet18_Weights

weights = ResNet18_Weights.DEFAULT

model = models.resnet18(
    weights=weights
)
```

### Step 2: Inspect the classification head


print(model.fc)
```

A standard pretrained ResNet18 classification head accepts 512 features and produces 1,000 outputs.

```text
Linear(in_features=512, out_features=1000)
```

### Step 3: Freeze pretrained parameters


for parameter in model.parameters():

    parameter.requires_grad = False
```

### Step 4: Replace the final layer

Suppose we have three classes:

```text
Cat
Dog
Rabbit
```


num_classes = 3

in_features = model.fc.in_features

model.fc = nn.Linear(
    in_features,
    num_classes
)
```

The new layer has trainable parameters by default.


model = model.to(device)
```

### Step 5: Define optimizer


criterion = nn.CrossEntropyLoss()

optimizer = torch.optim.Adam(
    model.fc.parameters(),
    lr=0.001
)
```

Only the classification head is optimized.

### Step 6: Train the head


for epoch in range(5):

    model.train()

    # Keep the frozen backbone's BatchNorm
    # statistics unchanged.
    for name, module in model.named_children():

        if name != "fc":
            module.eval()

    for images, labels in train_loader:

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        logits = model(images)

        loss = criterion(logits, labels)

        loss.backward()

        optimizer.step()
```

This example assumes the loaders contain RGB images preprocessed for ResNet and labels matching the new classes.

### Step 7: Unfreeze the final residual block


for parameter in model.layer4.parameters():

    parameter.requires_grad = True
```

Create a new optimizer that includes the newly trainable parameters.


optimizer = torch.optim.AdamW(
    [
        {
            "params": model.layer4.parameters(),
            "lr": 0.00001
        },
        {
            "params": model.fc.parameters(),
            "lr": 0.0001
        }
    ],
    weight_decay=0.01
)
```

The pretrained layers receive a smaller learning rate.

The newly trained head can receive a larger learning rate.

This is called discriminative learning rates or parameter-group learning rates.

During this stage, manage training and evaluation modes deliberately for frozen and unfrozen BatchNorm layers.

### Preprocessing pretrained models

Pretrained models expect input preprocessing compatible with their training setup.

For torchvision models, use the preprocessing associated with the selected weights where appropriate.


val_transform = weights.transforms()
```

For training, augmentation can be applied while preserving compatible normalization and input conventions.


from torchvision import transforms

train_transform = transforms.Compose([

    transforms.RandomResizedCrop(224),

    transforms.RandomHorizontalFlip(),

    transforms.ToTensor(),

    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])
```

The mean and standard deviation above are commonly used for ImageNet-pretrained models such as this ResNet configuration.

Do not assume every pretrained model uses the same preprocessing.

### Fine-tuning strategy

```text
Stage 1:
Freeze Backbone
Train New Head
       |
       v
Stage 2:
Unfreeze Last Block
Use Small Learning Rate
       |
       v
Stage 3:
Evaluate Validation Performance
       |
       v
Optionally Unfreeze More Layers
```

Fine-tuning more layers is not always better.

Use validation performance to decide.

---

## 6.5 Transfer Learning

Transfer learning is the broader concept of transferring knowledge from a source task or dataset to a target task.

Feature extraction and fine-tuning are two common transfer learning strategies.

### Feature extraction

Pretrained parameters remain fixed.

Only a new task-specific component is trained.

### Fine-tuning

Some or all pretrained parameters are updated using the target dataset.

### Comparison

| Feature | Feature extraction | Fine-tuning |
|---|---|---|
| Pretrained weights | Frozen | Partially or fully updated |
| Training speed | Usually faster | Usually slower |
| Memory requirement | Lower | Higher |
| Adaptation | Limited | Greater |
| Overfitting risk | Often lower | Can be higher |
| Data requirement | Often smaller | Depends on adaptation scope |

### When to use each strategy

Use feature extraction when:

- Dataset is small.
- Target domain resembles pretraining data.
- Hardware is limited.
- You need a fast baseline.

Use fine-tuning when:

- Target data differs from pretraining data.
- More task-specific adaptation is needed.
- Sufficient data and compute are available.
- A frozen model does not perform adequately.

---

## 6.6 Fine-Tuning Transformer Models

Transformers can also be adapted to specific tasks using pretrained models.

Examples:

- Sentiment analysis.
- Spam classification.
- Document classification.
- Named entity recognition.
- Question answering.
- Text generation.

The Hugging Face Transformers library provides pretrained models and tokenizers that integrate with PyTorch.

### Install dependencies

```
pip install torch transformers datasets accelerate
```

### Tokenization

A Transformer does not directly receive raw text.

The tokenizer converts text into token IDs and associated inputs.

Example:

```text
"Deep learning is powerful"

       |
       v

Tokenization

       |
       v

Token IDs

       |
       v

Transformer
```

A token may be a word, part of a word, punctuation or another unit, depending on the tokenizer.

### Attention mask

Sequences in a batch may have different lengths.

Padding adds placeholder tokens to create a consistent tensor shape.

An attention mask identifies real tokens and padding positions.

Example:

```text
Token IDs:
[101, 2023, 2003, 2204, 102, 0, 0]

Attention mask:
[  1,    1,    1,    1,   1, 0, 0]
```

The exact IDs depend on the tokenizer.

The mask prevents padding positions from being treated as normal tokens in attention.

### Example: Sentiment classification using DistilBERT


from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification
)

model_name = "distilbert-base-uncased"

tokenizer = AutoTokenizer.from_pretrained(
    model_name
)

model = AutoModelForSequenceClassification.from_pretrained(
    model_name,
    num_labels=2
)

model = model.to(device)
```

The classification head may be newly initialized.

It must be trained on labeled examples before it can reliably classify sentiment.

### Tokenize a sentence


text = "This movie was excellent."

inputs = tokenizer(
    text,
    return_tensors="pt",
    truncation=True,
    max_length=128
)

print(inputs)
```

The tokenizer produces inputs such as:

```text
input_ids
attention_mask
```

### Prepare a labeled dataset

Suppose the dataset contains:


texts = [
    "I loved this movie",
    "This was terrible",
    "The acting was excellent",
    "The story was boring"
]

labels = [1, 0, 1, 0]
```

Here:

```text
0 = Negative
1 = Positive
```

For a real experiment, use a much larger representative dataset and separate training, validation and testing examples.

### Custom text dataset


from torch.utils.data import Dataset

class SentimentDataset(Dataset):

    def __init__(
        self,
        texts,
        labels,
        tokenizer,
        max_length=128
    ):

        self.texts = texts
        self.labels = labels
        self.tokenizer = tokenizer
        self.max_length = max_length

    def __len__(self):

        return len(self.texts)

    def __getitem__(self, index):

        encoding = self.tokenizer(
            self.texts[index],
            truncation=True,
            padding="max_length",
            max_length=self.max_length,
            return_tensors="pt"
        )

        item = {
            key: value.squeeze(0)
            for key, value in encoding.items()
        }

        item["labels"] = torch.tensor(
            self.labels[index],
            dtype=torch.long
        )

        return item
```

### Training loop


dataset = SentimentDataset(
    texts,
    labels,
    tokenizer
)

loader = DataLoader(
    dataset,
    batch_size=2,
    shuffle=True
)

optimizer = torch.optim.AdamW(
    model.parameters(),
    lr=2e-5,
    weight_decay=0.01
)

for epoch in range(3):

    model.train()

    for batch in loader:

        batch = {
            key: value.to(device)
            for key, value in batch.items()
        }

        optimizer.zero_grad()

        outputs = model(**batch)

        loss = outputs.loss

        loss.backward()

        optimizer.step()

    print(
        f"Epoch {epoch+1}, "
        f"Loss: {loss.item():.4f}"
    )
```

This tiny dataset demonstrates the mechanics only. It is not sufficient for a meaningful sentiment classifier.

Hugging Face models can calculate the classification loss internally when labels are supplied.

### Why use a smaller learning rate?

A pretrained Transformer already contains useful learned representations.

A large learning rate may destroy those representations too quickly.

Fine-tuning often starts with learning rates such as:

```text
1e-5 = 0.00001
2e-5 = 0.00002
3e-5 = 0.00003
```

These are starting points, not guaranteed optimal settings.

### Prediction


model.eval()

text = "The movie was fantastic."

inputs = tokenizer(
    text,
    return_tensors="pt",
    truncation=True,
    max_length=128
)

inputs = {
    key: value.to(device)
    for key, value in inputs.items()
}

with torch.no_grad():

    outputs = model(**inputs)

    probabilities = torch.softmax(
        outputs.logits,
        dim=-1
    )

    prediction = probabilities.argmax(dim=-1)

print(prediction.item())
```

The class mapping must match the mapping used during training.

---

## 6.7 LoRA and Parameter-Efficient Fine-Tuning

### The problem with full fine-tuning

Large language models can contain billions of parameters.

Updating all parameters requires significant memory for:

- Model weights.
- Gradients.
- Optimizer states.
- Intermediate activations.

Full fine-tuning can be expensive and impractical on limited hardware.

### PEFT — Parameter-Efficient Fine-Tuning

Parameter-Efficient Fine-Tuning refers to methods that adapt a pretrained model by training only a small subset of parameters or adding small trainable components.

Examples:

- LoRA.
- Adapters.
- Prefix tuning.
- Prompt tuning.
- Selective layer tuning.

### LoRA — Low-Rank Adaptation

LoRA freezes the original model weights and learns a low-rank update.

Suppose a pretrained linear layer has a weight matrix:

\[
W_0\in\mathbb{R}^{d_{out}\times d_{in}}
\]

Full fine-tuning learns an update:

\[
W=W_0+\Delta W
\]

LoRA represents the update using two smaller matrices:

\[
\Delta W=BA
\]

Where:

\[
A\in\mathbb{R}^{r\times d_{in}}
\]

\[
B\in\mathbb{R}^{d_{out}\times r}
\]

The rank \(r\) is much smaller than the original dimensions.

The adapted transformation is commonly:

\[
W=W_0+\frac{\alpha}{r}BA
\]

Where:

- \(W_0\) is frozen.
- \(A\) and \(B\) are trainable.
- \(r\) is the rank.
- \(\alpha\) controls scaling.

### Numerical example

Suppose:

```text
Original weight matrix = 4096 x 4096
LoRA rank = 8
```

Full matrix parameters:

\[
4096\times4096=16,777,216
\]

LoRA parameters:

\[
8\times4096+4096\times8
\]

\[
=65,536
\]

Only 65,536 adapter parameters need to be trained for this matrix instead of updating all 16,777,216 original parameters.

The frozen base weights still need to be available during computation.

### LoRA architecture

```text
Input x
   |
   +------------------------+
   |                        |
   v                        v
Frozen Original W0       Trainable A
   |                        |
   |                        v
   |                    Trainable B
   |                        |
   +------------+-----------+
                |
                v
          Combined Output
```

### Important LoRA hyperparameters

| Parameter | Meaning |
|---|---|
| `r` | Rank of low-rank update |
| `lora_alpha` | Scaling parameter |
| `lora_dropout` | Dropout on adapter path |
| `target_modules` | Layers receiving adapters |
| `bias` | Whether selected bias parameters are trained |

Higher rank increases adaptation capacity but also increases trainable parameters.

### LoRA using Hugging Face PEFT

Install:

```
pip install peft
```

Example using a sequence classification model:


from transformers import (
    AutoModelForSequenceClassification
)

from peft import (
    LoraConfig,
    TaskType,
    get_peft_model
)

base_model = (
    AutoModelForSequenceClassification
    .from_pretrained(
        "bert-base-uncased",
        num_labels=2
    )
)

config = LoraConfig(
    task_type=TaskType.SEQ_CLS,
    r=8,
    lora_alpha=16,
    lora_dropout=0.1,
    target_modules=["query", "value"],
    bias="none"
)

model = get_peft_model(
    base_model,
    config
)

model.print_trainable_parameters()
```

This example targets BERT's query and value projections.

Different model architectures use different module names, so target modules must be checked against the actual model.

For sequence classification, the task-specific classification head is also handled by the PEFT configuration as appropriate for the model.

The model can be trained using a standard PyTorch or compatible Transformers training loop.

### Save LoRA adapters


model.save_pretrained("./lora_adapter")
```

Save the tokenizer and relevant base-model information as well.

The adapter directory generally contains the adapter configuration and trained adapter weights, not a complete independent copy of the base model.

### Load LoRA adapters


from peft import PeftModel

base_model = (
    AutoModelForSequenceClassification
    .from_pretrained(
        "bert-base-uncased",
        num_labels=2
    )
)

model = PeftModel.from_pretrained(
    base_model,
    "./lora_adapter"
)
```

The base model and configuration must match the original training setup.

### LoRA vs full fine-tuning

| Feature | Full fine-tuning | LoRA |
|---|---|---|
| Original weights updated | Yes | Usually frozen |
| Trainable parameters | Large | Much smaller |
| Optimizer memory | High | Lower |
| Checkpoint size | Large | Small adapter checkpoint |
| Adaptation flexibility | Broad | Constrained by adapter design |
| Base model required | Full model itself | Yes |

### QLoRA

QLoRA combines low-rank adaptation with a quantized frozen base model.

The base model is stored in a reduced-precision representation, commonly 4-bit in QLoRA-style training.

The trainable LoRA adapters use higher precision.

This can substantially reduce memory requirements.

However, QLoRA still requires suitable hardware, compatible quantization libraries and sufficient memory for activations and training.

It does not make every large model trainable on every consumer GPU.

---

# Phase 7 — Real-World Projects

This phase combines the previous concepts into practical deep learning workflows.

A real-world project is more than a neural network architecture.

It includes:

- Data collection.
- Data cleaning.
- Dataset splitting.
- Preprocessing.
- Model training.
- Evaluation.
- Debugging.
- Saving.
- Deployment.
- Monitoring.

---

## 7.1 Image Classification

Image classification assigns a category to an image.

Examples:

- Cat vs dog.
- Plant disease classification.
- Traffic sign recognition.
- Handwritten digit recognition.
- Product categorization.

### Complete pipeline

```text
Image Dataset
      |
      v
Train / Validation / Test Split
      |
      v
Image Preprocessing
      |
      v
DataLoader
      |
      v
CNN or Pretrained Model
      |
      v
Training
      |
      v
Validation
      |
      v
Final Test Evaluation
      |
      v
Saved Model
      |
      v
Prediction / Deployment
```

### Image preprocessing

Raw images may have different sizes, formats and pixel distributions.

Common preprocessing steps:

- Convert to RGB or grayscale.
- Resize.
- Convert to tensor.
- Normalize.
- Apply suitable augmentation during training.

### Data augmentation

Data augmentation creates modified versions of training images while preserving their intended labels.

Examples:

- Horizontal flipping.
- Small rotations.
- Cropping.
- Brightness changes.
- Scaling.


train_transform = transforms.Compose([

    transforms.Resize((224, 224)),

    transforms.RandomHorizontalFlip(),

    transforms.RandomRotation(10),

    transforms.ToTensor()
])
```

Augmentation must make sense for the task.

For example, horizontal flipping may be inappropriate for handwritten characters or tasks where left and right have different meanings.

Validation and test preprocessing should normally be deterministic.

### Normalization

Normalization transforms pixel values using:

\[
x'=\frac{x-\mu}{\sigma}
\]

For an RGB image, separate means and standard deviations can be used for each channel.

For a model trained from scratch, estimate normalization statistics from training data or use an appropriate established convention.

For a pretrained model, follow its expected preprocessing.

---

## 7.2 Text Classification

Text classification assigns a category to a text input.

Examples:

- Spam detection.
- Sentiment analysis.
- Fake news classification.
- Support ticket routing.
- Document categorization.

### Traditional deep learning pipeline

```text
Text
  |
  v
Tokenization
  |
  v
Token IDs
  |
  v
Embedding Layer
  |
  v
LSTM / CNN / Transformer
  |
  v
Classification Layer
  |
  v
Predicted Class
```

### Simple LSTM text classifier


class TextClassifier(nn.Module):

    def __init__(
        self,
        vocab_size,
        embedding_dim,
        hidden_dim,
        num_classes,
        padding_idx=0
    ):

        super().__init__()

        self.embedding = nn.Embedding(
            vocab_size,
            embedding_dim,
            padding_idx=padding_idx
        )

        self.lstm = nn.LSTM(
            embedding_dim,
            hidden_dim,
            batch_first=True
        )

        self.fc = nn.Linear(
            hidden_dim,
            num_classes
        )

    def forward(self, token_ids, lengths):

        embedded = self.embedding(token_ids)

        packed = (
            nn.utils.rnn.pack_padded_sequence(
                embedded,
                lengths.cpu(),
                batch_first=True,
                enforce_sorted=False
            )
        )

        _, (hidden, cell) = self.lstm(packed)

        logits = self.fc(hidden[-1])

        return logits
```

The `lengths` tensor contains the actual sequence lengths before padding.

Each sequence must contain at least one token.

Packed sequences allow the LSTM to process the actual sequence lengths instead of treating padding as meaningful input.

### Shape flow

```text
Token IDs:
[B, SequenceLength]

Embedding:
[B, SequenceLength, EmbeddingDim]

LSTM Final Hidden:
[B, HiddenDim]

Linear:
[B, NumClasses]
```

### Modern Transformer approach

For many text classification projects, a pretrained Transformer provides a strong baseline.

The fine-tuning process from Phase 6 can be reused for:

- Sentiment analysis.
- Spam detection.
- News classification.
- Legal document categorization.

### Text preprocessing considerations

Avoid blindly applying traditional text cleaning to Transformer models.

For example, removing punctuation or stop words can destroy useful information.

The pretrained tokenizer generally expects reasonably natural text.

Important steps include:

- Handling missing values.
- Removing unwanted formatting.
- Tokenization.
- Truncation.
- Padding.
- Correct attention masks.
- Consistent label encoding.

---

## 7.3 Custom Datasets

Real-world projects rarely use only built-in datasets such as MNIST.

You may have:

- Images stored in folders.
- CSV files.
- JSON records.
- Audio files.
- Text documents.
- Video clips.
- Multiple data modalities.

### A. ImageFolder dataset

Suppose your dataset is organized as:

```text
dataset/
|
+-- train/
|   |
|   +-- cat/
|   |   +-- cat001.jpg
|   |   +-- cat002.jpg
|   |
|   +-- dog/
|       +-- dog001.jpg
|       +-- dog002.jpg
|
+-- val/
|   |
|   +-- cat/
|   +-- dog/
|
+-- test/
    |
    +-- cat/
    +-- dog/
```

Each class has its own directory.

PyTorch's torchvision provides `ImageFolder` to load this structure.


from torchvision import datasets, transforms

from torch.utils.data import DataLoader

transform = transforms.Compose([

    transforms.Resize((128, 128)),

    transforms.ToTensor()
])

train_dataset = datasets.ImageFolder(
    root="./dataset/train",
    transform=transform
)

val_dataset = datasets.ImageFolder(
    root="./dataset/val",
    transform=transform
)

test_dataset = datasets.ImageFolder(
    root="./dataset/test",
    transform=transform
)

train_loader = DataLoader(
    train_dataset,
    batch_size=32,
    shuffle=True
)

val_loader = DataLoader(
    val_dataset,
    batch_size=32,
    shuffle=False
)

test_loader = DataLoader(
    test_dataset,
    batch_size=32,
    shuffle=False
)

print(train_dataset.classes)
print(train_dataset.class_to_idx)
```

Verify that all splits use the same class-to-index mapping.

For a pretrained model, replace the preprocessing with the correct model-specific transformations.

### B. CSV dataset

Suppose we have:

```text
house_data.csv
```

| Area | Bedrooms | Age | Price |
|---:|---:|---:|---:|
| 1000 | 2 | 5 | 35 |
| 1500 | 3 | 3 | 60 |
| 1800 | 4 | 2 | 85 |

The first three columns are features.

The final column is the regression target.


import pandas as pd

from torch.utils.data import Dataset

class HouseDataset(Dataset):

    def __init__(self, csv_path):

        df = pd.read_csv(csv_path)

        features = df[
            ["Area", "Bedrooms", "Age"]
        ].values

        targets = df["Price"].values

        self.X = torch.tensor(
            features,
            dtype=torch.float32
        )

        self.y = torch.tensor(
            targets,
            dtype=torch.float32
        ).unsqueeze(1)

    def __len__(self):

        return len(self.X)

    def __getitem__(self, index):

        return self.X[index], self.y[index]
```

A corresponding regression model:


model = nn.Sequential(

    nn.Linear(3, 64),
    nn.ReLU(),

    nn.Linear(64, 32),
    nn.ReLU(),

    nn.Linear(32, 1)

)

criterion = nn.MSELoss()
```

For practical tabular data, handle missing values, categorical variables and feature scaling before training.

Fit preprocessing statistics on the training set only.

### Feature standardization

For numerical features:

\[
z=\frac{x-\mu_{train}}{\sigma_{train}}
\]

Suppose area ranges from 500 to 5000, while bedrooms range from 1 to 5.

The different scales can make neural network optimization difficult.

Standardization helps bring features onto comparable scales.

Store the training mean and standard deviation so the same transformation is applied during validation, testing and deployment.

### Data leakage

Data leakage occurs when information unavailable at prediction time influences model training or evaluation.

Examples:

- Scaling using the entire dataset before splitting.
- Including the target as an input feature.
- Having near-duplicate images in both training and test sets.
- Using future information to predict the past.
- Splitting records from the same patient across train and test when evaluating generalization to new patients.

Leakage can produce misleadingly high accuracy.

A model that appears excellent in evaluation may fail in real-world use.

---

## 7.4 Model Evaluation

Accuracy alone is not sufficient to evaluate every model.

The correct metric depends on:

- Classification or regression.
- Class balance.
- Cost of different errors.
- Real-world objectives.

### Confusion matrix

For binary classification:

| | Predicted Positive | Predicted Negative |
|---|---:|---:|
| Actual Positive | TP | FN |
| Actual Negative | FP | TN |

TP — True Positive.

The model correctly predicts a positive example.

TN — True Negative.

The model correctly predicts a negative example.

FP — False Positive.

The model predicts positive when the actual class is negative.

FN — False Negative.

The model predicts negative when the actual class is positive.

### Numerical example

Suppose a classifier is evaluated on 100 samples.

```text
TP = 40
TN = 45
FP = 10
FN = 5
```

Total:

\[
40+45+10+5=100
\]

### Accuracy

Accuracy measures the fraction of correct predictions.

\[
Accuracy=
\frac{TP+TN}{TP+TN+FP+FN}
\]

\[
Accuracy=\frac{40+45}{100}=0.85
\]

Accuracy = 85%.

### Precision

Precision measures how many predicted positives are actually positive.

\[
Precision=\frac{TP}{TP+FP}
\]

\[
Precision=\frac{40}{40+10}=0.8
\]

Precision = 80%.

High precision means fewer false positives relative to positive predictions.

### Recall

Recall measures how many actual positives were successfully detected.

\[
Recall=\frac{TP}{TP+FN}
\]

\[
Recall=\frac{40}{40+5}\approx0.889
\]

Recall = 88.9%.

High recall means the model misses fewer actual positives.

### F1-score

F1 is the harmonic mean of precision and recall.

\[
F1=
2\frac{Precision\times Recall}
{Precision+Recall}
\]

Using the previous example:

\[
F1\approx0.842
\]

F1-score is approximately 84.2%.

### Why accuracy can be misleading

Suppose a dataset contains:

```text
990 normal transactions
10 fraudulent transactions
```

A model predicts every transaction as normal.

Accuracy:

\[
\frac{990}{1000}=99\%
\]

However, it detects no fraud.

Its recall for fraud is zero.

This is why precision, recall and F1 are important for imbalanced datasets.

### Classification metrics using scikit-learn


from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

y_true = [1, 0, 1, 1, 0, 0, 1, 0]

y_pred = [1, 0, 0, 1, 0, 1, 1, 0]

print("Accuracy:", accuracy_score(
    y_true, y_pred
))

print("Precision:", precision_score(
    y_true, y_pred, zero_division=0
))

print("Recall:", recall_score(
    y_true, y_pred, zero_division=0
))

print("F1:", f1_score(
    y_true, y_pred, zero_division=0
))

print(confusion_matrix(
    y_true, y_pred
))

print(classification_report(
    y_true, y_pred, zero_division=0
))
```

### Multiclass evaluation

For multiclass classification, precision, recall and F1 can be calculated per class and averaged.

Macro average:

Calculates the metric for each class and gives every class equal importance.

Weighted average:

Weights each class's metric by the number of true examples in that class.

Micro average:

Aggregates counts across classes before calculating the metric.

For standard single-label multiclass classification, micro precision, recall and F1 equal accuracy.


f1 = f1_score(
    y_true,
    y_pred,
    average="macro"
)
```

### ROC-AUC

ROC-AUC evaluates how well a binary classifier ranks positive examples above negative examples across decision thresholds.

The ROC curve plots:

- True positive rate.
- False positive rate.

An AUC of 0.5 corresponds to chance-level ranking.

An AUC of 1.0 represents perfect ranking.

For heavily imbalanced problems, precision-recall curves and average precision can be especially informative.

### Regression metrics

For regression, common metrics include:

#### MAE

\[
MAE=\frac{1}{n}\sum|y-\hat{y}|
\]

Expressed in the same units as the target.

#### MSE

\[
MSE=\frac{1}{n}\sum(y-\hat{y})^2
\]

Penalizes larger errors more strongly.

#### RMSE

\[
RMSE=\sqrt{MSE}
\]

Returns the error to the original target units.

#### R-squared

\[
R^2 =
1-
\frac{\sum(y-\hat{y})^2}
{\sum(y-\bar{y})^2}
\]

Measures performance relative to predicting the mean target value.

R-squared can be negative on evaluation data if the model performs worse than that baseline.

### Regression metrics implementation


from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

mae = mean_absolute_error(
    y_true,
    y_pred
)

mse = mean_squared_error(
    y_true,
    y_pred
)

rmse = mse ** 0.5

r2 = r2_score(
    y_true,
    y_pred
)
```

Use numerical regression targets and predictions for this example.

---

## 7.5 Saving and Loading Models

Training a neural network can take considerable time.

We should save trained parameters so the model can be reused without retraining.

### Saving state_dict

The recommended general PyTorch approach is to save the model's state dictionary.


torch.save(
    model.state_dict(),
    "model_weights.pth"
)
```

A state dictionary contains model parameters and persistent buffers, such as BatchNorm running statistics.

### Loading the model

First, recreate the same architecture.


model = MNISTNetwork()
```

Then load the weights:


state = torch.load(
    "model_weights.pth",
    map_location=device,
    weights_only=True
)

model.load_state_dict(state)

model = model.to(device)

model.eval()
```

The architecture must match the saved state dictionary.

### Saving a training checkpoint

A model state dictionary is sufficient for inference when the architecture and preprocessing are available.

To resume training, save additional information.


checkpoint = {

    "epoch": epoch,

    "model_state_dict":
        model.state_dict(),

    "optimizer_state_dict":
        optimizer.state_dict(),

    "loss": loss.item()
}

torch.save(
    checkpoint,
    "training_checkpoint.pth"
)
```

Load:


checkpoint = torch.load(
    "training_checkpoint.pth",
    map_location=device,
    weights_only=True
)

model.load_state_dict(
    checkpoint["model_state_dict"]
)

optimizer.load_state_dict(
    checkpoint["optimizer_state_dict"]
)

start_epoch = checkpoint["epoch"] + 1
```

For more reproducible resumption, also preserve:

- Scheduler state.
- Mixed-precision scaler state.
- Random number generator states.
- Relevant training configuration.
- Data sampling state when necessary.

### Save class names

A classifier predicts class indices.

Suppose:

```text
0 = Cat
1 = Dog
2 = Rabbit
```

Without the class mapping, an output of 1 is not meaningful to the application.


import json

class_names = [
    "Cat",
    "Dog",
    "Rabbit"
]

with open("classes.json", "w") as file:

    json.dump(class_names, file)
```

For `ImageFolder`, save the actual `class_to_idx` or `classes` mapping.

### Save preprocessing information

A production model needs more than weights.

Save:

- Input dimensions.
- Normalization values.
- Class mapping.
- Tokenizer information.
- Feature ordering.
- Model architecture configuration.
- Model version.

Incorrect preprocessing during deployment can make a well-trained model perform poorly.

### Model artifact structure

```text
model_artifacts/
|
+-- model_weights.pth
+-- classes.json
+-- config.json
+-- preprocessing.json
+-- model_definition.py
```

Only load model files from trusted sources, and prefer weight-only loading where applicable.

---

## 7.6 Debugging and Optimization

Deep learning debugging is different from ordinary programming debugging.

A model may run without errors but still learn incorrectly.

### Problem 1: Loss is not decreasing

Possible causes:

- Learning rate too small.
- Learning rate too large.
- Incorrect labels.
- Incorrect loss function.
- Gradients not flowing.
- Optimizer step missing.
- Parameters frozen accidentally.
- Incorrect preprocessing.

Check the training loop:


optimizer.zero_grad()

outputs = model(inputs)

loss = criterion(outputs, targets)

loss.backward()

optimizer.step()
```

All five steps are important.

### Problem 2: Shape mismatch

Common error:

```text
RuntimeError:
mat1 and mat2 shapes cannot be multiplied
```

Suppose:


layer = nn.Linear(784, 128)
```

But input shape is:

```text
[B, 1, 28, 28]
```

The layer expects the last dimension to contain 784 features.

Fix:


x = torch.flatten(x, start_dim=1)
```

New shape:

```text
[B, 784]
```

Print shapes at each stage:


print("Input:", x.shape)

x = self.conv1(x)

print("After conv1:", x.shape)

x = self.pool(x)

print("After pooling:", x.shape)
```

Shape debugging is one of the most important PyTorch skills.

### Problem 3: Device mismatch

Common error:

```text
Expected all tensors to be on the same device
```

Fix:


model = model.to(device)

inputs = inputs.to(device)

targets = targets.to(device)
```

New tensors created inside `forward()` may also need to use the input tensor's device.


mask = torch.zeros(
    x.size(0),
    x.size(1),
    device=x.device
)
```

### Problem 4: NaN loss

NaN means Not a Number.

Possible causes:

- Exploding gradients.
- Excessively large learning rate.
- Division by zero.
- Invalid logarithms.
- Non-finite input data.
- Numerical overflow.

Check:


print(torch.isfinite(inputs).all())

print(torch.isfinite(outputs).all())

print(torch.isfinite(loss))
```

Use numerically stable loss functions.

For example:


nn.BCEWithLogitsLoss()
```

Instead of manually calculating sigmoid and logarithms.

### Problem 5: Gradients are missing

Check parameter gradients:


for name, parameter in model.named_parameters():

    if parameter.grad is not None:

        print(
            name,
            parameter.grad.norm().item()
        )
```

If gradients are unexpectedly absent, investigate:

- `requires_grad`.
- Detached tensors.
- Operations inside `torch.no_grad()`.
- Unused model layers.
- Disconnected computational graphs.

### Problem 6: Model predicts only one class

Possible causes:

- Class imbalance.
- Incorrect labels.
- Excessive regularization.
- Poor learning rate.
- Incorrect output interpretation.
- Model has not learned useful features.

Inspect class distribution and the confusion matrix.

Possible improvements include:

- Class-weighted loss.
- Balanced sampling.
- Better data collection.
- Appropriate augmentation.
- Threshold tuning using validation data.

### Class-weighted cross-entropy


class_weights = torch.tensor(
    [1.0, 3.0, 2.0],
    dtype=torch.float32,
    device=device
)

criterion = nn.CrossEntropyLoss(
    weight=class_weights
)
```

The weights above are illustrative.

Choose weights based on the dataset and error costs.

---

### Gradient clipping

Gradient clipping limits the magnitude of gradients.


loss.backward()

torch.nn.utils.clip_grad_norm_(
    model.parameters(),
    max_norm=1.0
)

optimizer.step()
```

This is particularly useful for recurrent networks and some Transformer training setups.

### Mixed-precision training

Mixed precision uses lower-precision numerical formats for suitable operations while retaining higher precision where necessary.

Benefits can include:

- Lower memory consumption.
- Faster computation on supported hardware.
- Larger feasible batch sizes.

Common formats:

- FP32.
- FP16.
- BF16.

Example using modern PyTorch CUDA AMP:


use_amp = device.type == "cuda"

scaler = torch.amp.GradScaler(
    "cuda",
    enabled=use_amp
)

for inputs, targets in train_loader:

    inputs = inputs.to(device)
    targets = targets.to(device)

    optimizer.zero_grad()

    with torch.autocast(
        device_type=device.type,
        dtype=torch.float16,
        enabled=use_amp
    ):

        outputs = model(inputs)

        loss = criterion(outputs, targets)

    scaler.scale(loss).backward()

    scaler.step(optimizer)

    scaler.update()
```

This example uses FP16 mixed precision when CUDA is available and ordinary precision otherwise.

For gradient clipping with a scaler, unscale the gradients before clipping.

### Gradient accumulation

Suppose your GPU can only handle a batch size of 8, but you want an effective batch size of 32.

You can accumulate gradients across four mini-batches before updating the weights.

\[
EffectiveBatchSize =
MiniBatchSize\times AccumulationSteps
\]

\[
8\times4=32
\]

Example:


accumulation_steps = 4

optimizer.zero_grad()

for i, (inputs, targets) in enumerate(train_loader):

    inputs = inputs.to(device)
    targets = targets.to(device)

    outputs = model(inputs)

    loss = criterion(outputs, targets)

    loss = loss / accumulation_steps

    loss.backward()

    if (i + 1) % accumulation_steps == 0:

        optimizer.step()

        optimizer.zero_grad()
```

This simplified example assumes complete accumulation groups and equally sized mini-batches.

In a full implementation, handle the final partial group and normalize according to its actual sample count.

Gradient accumulation approximates larger-batch optimization, but operations such as BatchNorm still observe individual mini-batches.

### Data loading optimization

A slow DataLoader can leave the GPU idle.

Possible improvements:


loader = DataLoader(
    dataset,
    batch_size=64,
    shuffle=True,
    num_workers=2,
    pin_memory=(device.type == "cuda")
)
```

Tune worker count according to the operating system, storage and CPU resources.

On Windows, multiprocessing DataLoaders may require:


if __name__ == "__main__":
    main()
```

For notebooks and initial debugging, `num_workers=0` is a simple starting point.

### Reproducibility

Set random seeds:


import random
import numpy as np
import torch

seed = 42

random.seed(seed)

np.random.seed(seed)

torch.manual_seed(seed)

if torch.cuda.is_available():

    torch.cuda.manual_seed_all(seed)
```

Seeds improve repeatability but do not guarantee identical results across all hardware, versions and nondeterministic operations.

### Debugging strategy

A useful workflow is:

1. Verify input data and labels.
2. Check tensor shapes and data types.
3. Confirm the correct loss function.
4. Train on a very small subset.
5. Check that the model can reduce training loss.
6. Inspect gradients and parameter updates.
7. Evaluate on validation data.
8. Plot training and validation losses.
9. Introduce improvements one at a time.
10. Evaluate the final selected model on the test set.

If a sufficiently capable model cannot fit a tiny clean dataset, investigate the implementation before increasing model complexity.

---

## 7.7 Deploying Trained Models

Deployment means making a trained model available to a real application or user.

A model trained in a notebook is not automatically a usable product.

A deployed system needs:

- Input validation.
- Preprocessing.
- Model loading.
- Inference.
- Output formatting.
- Error handling.
- Monitoring.
- Security and resource controls.

### Deployment architecture

```text
User / Frontend
       |
       v
API Request
       |
       v
Input Validation
       |
       v
Preprocessing
       |
       v
Trained PyTorch Model
       |
       v
Prediction
       |
       v
JSON Response
       |
       v
Frontend Display
```

### Common deployment approaches

- REST API using FastAPI.
- Interactive demo using Streamlit.
- Interactive demo using Gradio.
- Mobile inference using supported edge runtimes.
- Browser inference using suitable exported models.
- Batch prediction jobs.
- Managed cloud inference services.

---

### Deploy a PyTorch model using FastAPI

We'll create a simple API for the MNIST neural network from Phase 3.

The API will accept a flattened array of 784 pixel values between 0 and 1.

For a real image-upload application, add image decoding and the exact preprocessing used during training.

### Step 1: Project structure

```text
mnist_api/
|
+-- app.py
+-- model.py
+-- mnist_model.pth
+-- requirements.txt
```

### Step 2: Install dependencies

```
pip install torch fastapi uvicorn
```

### Step 3: Define model architecture

`model.py`


import torch.nn as nn

class MNISTNetwork(nn.Module):

    def __init__(self):
        super().__init__()

        self.network = nn.Sequential(
            nn.Flatten(),
            nn.Linear(784, 128),
            nn.ReLU(),
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Linear(64, 10)
        )

    def forward(self, x):

        return self.network(x)
```

This architecture must match the saved model.

### Step 4: Create the API

`app.py`


import torch

from fastapi import FastAPI

from pydantic import BaseModel, Field

from model import MNISTNetwork

app = FastAPI(
    title="MNIST Prediction API"
)

device = torch.device("cpu")

model = MNISTNetwork().to(device)

model.load_state_dict(
    torch.load(
        "mnist_model.pth",
        map_location=device,
        weights_only=True
    )
)

model.eval()


class PredictionRequest(BaseModel):

    pixels: list[float] = Field(
        min_length=784,
        max_length=784
    )


@app.get("/")
def home():

    return {
        "message": "MNIST API is running"
    }


@app.post("/predict")
def predict(request: PredictionRequest):

    from fastapi import HTTPException

    x = torch.tensor(
        request.pixels,
        dtype=torch.float32
    )

    if (
        not torch.isfinite(x).all()
        or x.min() < 0
        or x.max() > 1
    ):

        raise HTTPException(
            status_code=422,
            detail="Pixels must be finite values in [0, 1]."
        )

    x = x.reshape(1, 1, 28, 28)

    x = x.to(device)

    with torch.inference_mode():

        logits = model(x)

        probabilities = torch.softmax(
            logits,
            dim=1
        )

        predicted_digit = (
            probabilities.argmax(dim=1).item()
        )

        confidence = (
            probabilities.max(dim=1).values.item()
        )

    return {

        "predicted_digit": predicted_digit,

        "confidence": confidence
    }
```

The reported confidence is the model's maximum softmax score, not a guarantee of correctness or a calibrated probability.

### Step 5: Run the server

```
uvicorn app:app --reload
```

Open:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

The reload option is intended for development.

### Step 6: Send a prediction request

The frontend sends a POST request to:

```text
/predict
```

Example request structure:

```json
{
    "pixels": [0.0, 0.1, 0.5]
}
```

The above is abbreviated for illustration.

The actual endpoint requires exactly 784 pixel values.

Example response:

```json
{
    "predicted_digit": 7,
    "confidence": 0.98
}
```

The response values are illustrative.

### Connecting a React frontend

A React frontend can:

1. Provide a drawing canvas.
2. Capture the user's handwritten digit.
3. Resize the image to 28 × 28.
4. Convert it to grayscale.
5. Match MNIST's foreground/background convention.
6. Normalize pixel values to [0, 1].
7. Send the 784 values to the API.
8. Display the predicted digit.

Example request:

```javascript
async function predictDigit(pixels) {

    const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                pixels: pixels
            })
        }
    );

    if (!response.ok) {
        throw new Error("Prediction failed");
    }

    return await response.json();
}
```

If frontend and backend run on different origins, configure CORS for the intended frontend origins.

### Full-stack AI architecture

```text
React Frontend
      |
      | HTTP Request
      v
FastAPI Backend
      |
      v
PyTorch Model
      |
      v
Prediction
      |
      | JSON Response
      v
React Frontend
```

This architecture can be reused for image classification, text classification and many other ML applications.

---

### Exporting a model

A PyTorch model can sometimes be exported to a deployment-oriented format such as ONNX.

ONNX is an interchange format supported by multiple inference runtimes.

A simplified export example for the MNIST model:


model.eval()

example_input = torch.randn(
    1, 1, 28, 28,
    device=device
)

torch.onnx.export(
    model,
    example_input,
    "mnist_model.onnx",
    input_names=["input"],
    output_names=["logits"],
    opset_version=18,
    dynamo=True
)
```

Depending on your PyTorch version, ONNX export may require additional packages such as ONNX and ONNX Script.

Check operator support and verify numerical outputs against the original model before deployment.

### Deployment optimization

Important production considerations:

- Load the model once at application startup.
- Do not retrain the model for every request.
- Validate input dimensions and types.
- Limit upload sizes.
- Handle malformed files.
- Use appropriate authentication and rate limiting.
- Monitor latency and resource consumption.
- Avoid logging sensitive user inputs unnecessarily.
- Track model and preprocessing versions.
- Test on representative production data.
- Use batching where beneficial.
- Consider quantization or optimized runtimes when appropriate.

### Quantization

Quantization reduces the numerical precision used to represent model weights or activations.

For example:

```text
FP32 = 32 bits per value
FP16 = 16 bits per value
INT8 = 8 bits per value
```

Lower precision can reduce memory usage and sometimes improve inference speed.

However, performance depends on the hardware and runtime, and accuracy may change.

Always evaluate the quantized model against the original model.

---

# Phase 7 — Complete Real-World Project Example

## Custom Image Classifier Using Transfer Learning

This project combines:

- Custom datasets.
- Image preprocessing.
- DataLoaders.
- Pretrained CNNs.
- Feature extraction.
- Fine-tuning.
- Evaluation.
- Early stopping.
- Model saving.

Suppose we want to classify:

```text
Healthy Leaf
Early Blight
Late Blight
```

### Step 1: Dataset structure

```text
plant_dataset/
|
+-- train/
|   +-- Healthy/
|   +-- Early_Blight/
|   +-- Late_Blight/
|
+-- val/
|   +-- Healthy/
|   +-- Early_Blight/
|   +-- Late_Blight/
|
+-- test/
    +-- Healthy/
    +-- Early_Blight/
    +-- Late_Blight/
```

Ensure images from the same plant or near-duplicate captures do not leak across splits when evaluating generalization to new plants.

### Step 2: Imports


import copy
import json

import torch
import torch.nn as nn

from torchvision import (
    datasets,
    transforms,
    models
)

from torchvision.models import ResNet18_Weights

from torch.utils.data import DataLoader

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

torch.manual_seed(42)
```

### Step 3: Preprocessing


weights = ResNet18_Weights.DEFAULT

train_transform = transforms.Compose([

    transforms.RandomResizedCrop(224),

    transforms.RandomHorizontalFlip(),

    transforms.ToTensor(),

    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

eval_transform = weights.transforms()
```

### Step 4: Load datasets


train_dataset = datasets.ImageFolder(
    "./plant_dataset/train",
    transform=train_transform
)

val_dataset = datasets.ImageFolder(
    "./plant_dataset/val",
    transform=eval_transform
)

test_dataset = datasets.ImageFolder(
    "./plant_dataset/test",
    transform=eval_transform
)

assert (
    train_dataset.class_to_idx
    == val_dataset.class_to_idx
    == test_dataset.class_to_idx
)

class_names = train_dataset.classes

num_classes = len(class_names)

print(class_names)
```

### Step 5: DataLoaders


train_loader = DataLoader(
    train_dataset,
    batch_size=32,
    shuffle=True
)

val_loader = DataLoader(
    val_dataset,
    batch_size=32,
    shuffle=False
)

test_loader = DataLoader(
    test_dataset,
    batch_size=32,
    shuffle=False
)
```

### Step 6: Load pretrained ResNet


model = models.resnet18(
    weights=weights
)

for parameter in model.parameters():

    parameter.requires_grad = False

model.fc = nn.Linear(
    model.fc.in_features,
    num_classes
)

model = model.to(device)
```

### Step 7: Loss and optimizer


criterion = nn.CrossEntropyLoss()

optimizer = torch.optim.AdamW(
    model.fc.parameters(),
    lr=0.001,
    weight_decay=0.01
)
```

### Step 8: Evaluation function


@torch.no_grad()
def evaluate(model, loader):

    model.eval()

    total_loss = 0.0
    correct = 0
    total = 0

    for images, labels in loader:

        images = images.to(device)
        labels = labels.to(device)

        logits = model(images)

        loss = criterion(logits, labels)

        total_loss += (
            loss.item() * labels.size(0)
        )

        predictions = logits.argmax(dim=1)

        correct += (
            predictions == labels
        ).sum().item()

        total += labels.size(0)

    return (
        total_loss / total,
        correct / total
    )
```

### Step 9: Train with early stopping


best_loss = float("inf")

best_state = None

patience = 5

counter = 0

epochs = 20

for epoch in range(epochs):

    model.train()

    # Keep the frozen backbone in evaluation mode.
    for name, module in model.named_children():

        if name != "fc":
            module.eval()

    train_loss = 0.0

    for images, labels in train_loader:

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        logits = model(images)

        loss = criterion(logits, labels)

        loss.backward()

        optimizer.step()

        train_loss += (
            loss.item() * labels.size(0)
        )

    train_loss /= len(train_dataset)

    val_loss, val_accuracy = evaluate(
        model,
        val_loader
    )

    print(
        f"Epoch {epoch+1}/{epochs} | "
        f"Train Loss: {train_loss:.4f} | "
        f"Val Loss: {val_loss:.4f} | "
        f"Val Accuracy: {val_accuracy*100:.2f}%"
    )

    if val_loss < best_loss:

        best_loss = val_loss

        best_state = copy.deepcopy(
            model.state_dict()
        )

        counter = 0

    else:

        counter += 1

    if counter >= patience:

        print("Early stopping")

        break

if best_state is not None:

    model.load_state_dict(best_state)
```

### Step 10: Final test evaluation


test_loss, test_accuracy = evaluate(
    model,
    test_loader
)

print(
    f"Test Accuracy: "
    f"{test_accuracy*100:.2f}%"
)
```

### Step 11: Save model and metadata


torch.save(
    model.state_dict(),
    "plant_classifier.pth"
)

with open("classes.json", "w") as file:

    json.dump(
        class_names,
        file
    )
```

Also preserve the ResNet18 architecture, selected weights configuration and evaluation preprocessing.

### Step 12: Predict a new image


from PIL import Image

model.eval()

image = Image.open(
    "new_leaf.jpg"
).convert("RGB")

image_tensor = eval_transform(image)

image_tensor = (
    image_tensor.unsqueeze(0).to(device)
)

with torch.inference_mode():

    logits = model(image_tensor)

    probabilities = torch.softmax(
        logits,
        dim=1
    )

    class_index = (
        probabilities.argmax(dim=1).item()
    )

    confidence = (
        probabilities.max().item()
    )

print(
    "Prediction:",
    class_names[class_index]
)

print(
    "Confidence:",
    f"{confidence*100:.2f}%"
)
```

This is a complete feature-extraction pipeline.

For a second fine-tuning stage, unfreeze `model.layer4`, rebuild the optimizer with smaller learning rates and continue training while monitoring validation performance.

Do not use the test set to choose between these stages.

---

# Final Revision Cheat Sheet

## 1. Core concepts

| Concept | Meaning |
|---|---|
| AI | Systems performing intelligent tasks |
| ML | Learning patterns from data |
| DL | Learning using multilayer neural networks |
| Tensor | Multidimensional numerical array |
| Weight | Trainable parameter controlling a transformation |
| Bias | Trainable additive offset |
| Activation | Nonlinear transformation |
| Forward propagation | Producing predictions |
| Loss | Measuring prediction error |
| Backpropagation | Computing parameter gradients |
| Optimizer | Updating model parameters |
| Epoch | One pass through training data |
| Batch | Group of samples processed together |
| Learning rate | Size of parameter updates |
| Generalization | Performance on unseen data |

## 2. PyTorch essentials


# Create a tensor
x = torch.tensor([1.0, 2.0, 3.0])

# Check shape
x.shape

# Move to device
x = x.to(device)

# Define layer
layer = nn.Linear(10, 5)

# Define model
model = NeuralNetwork().to(device)

# Loss
criterion = nn.CrossEntropyLoss()

# Optimizer
optimizer = torch.optim.Adam(
    model.parameters(),
    lr=0.001
)

# Training
model.train()

optimizer.zero_grad()

outputs = model(inputs)

loss = criterion(outputs, targets)

loss.backward()

optimizer.step()

# Evaluation
model.eval()

with torch.no_grad():

    predictions = model(inputs)

# Save
torch.save(
    model.state_dict(),
    "model.pth"
)
```

## 3. Choosing a neural network architecture

| Data type | Suitable starting architecture |
|---|---|
| Tabular data | MLP or tree-based baseline |
| Images | CNN or pretrained vision model |
| Text classification | Pretrained Transformer |
| Time series | Statistical baseline, MLP, LSTM or Transformer |
| Sequential sensor data | 1D CNN, GRU or LSTM |
| Text generation | Decoder Transformer |
| Image reconstruction | Autoencoder |
| Semantic search | Embedding model |
| Image + text | Multimodal architecture |

## 4. Choosing an output and loss

| Task | Model output | Loss |
|---|---|---|
| Regression | One or more numerical values | MSE, MAE |
| Binary classification | One logit | BCEWithLogitsLoss |
| Multiclass classification | One logit per class | CrossEntropyLoss |
| Multilabel classification | Independent logits | BCEWithLogitsLoss |
| Autoencoder | Reconstructed input | Suitable reconstruction loss |

## 5. Choosing an improvement technique

| Problem | Possible solution |
|---|---|
| Overfitting | Dropout, augmentation, regularization, early stopping |
| Underfitting | More capacity, better features, appropriate training |
| Unstable loss | Learning-rate adjustment, normalization |
| Exploding gradients | Gradient clipping |
| Slow convergence | Optimizer and learning-rate tuning |
| Small dataset | Transfer learning |
| Limited GPU memory | Smaller batches, mixed precision, accumulation |
| Large Transformer adaptation | LoRA or other PEFT methods |
| Poor class recall | Class weights, threshold tuning, better data |
| High inference latency | Smaller model, batching, quantization |

## 6. Important tensor shapes

```text
Tabular data:
[B, Features]

Grayscale images:
[B, 1, H, W]

RGB images:
[B, 3, H, W]

Text token IDs:
[B, SequenceLength]

Text embeddings:
[B, SequenceLength, EmbeddingDim]

Multiclass logits:
[B, NumClasses]

Multiclass labels:
[B]

Binary classification logits:
[B] or [B, 1]

Regression outputs:
[B, OutputFeatures]
```

`B` represents batch size.

For binary classification, the target shape should match the logits when using BCEWithLogitsLoss.

## 7. Complete deep learning workflow

```text
Define Problem
      |
      v
Collect Data
      |
      v
Clean and Inspect Data
      |
      v
Create Train / Validation / Test Splits
      |
      v
Preprocess Data
      |
      v
Build Dataset and DataLoader
      |
      v
Choose Model Architecture
      |
      v
Define Loss Function
      |
      v
Define Optimizer
      |
      v
Train Model
      |
      +-- Forward Propagation
      +-- Loss Calculation
      +-- Backpropagation
      +-- Parameter Update
      |
      v
Validate Model
      |
      v
Tune Hyperparameters
      |
      +-- Regularization
      +-- Learning Rate
      +-- Architecture
      +-- Early Stopping
      |
      v
Final Test Evaluation
      |
      v
Save Model and Preprocessing
      |
      v
Deploy Model
      |
      v
Monitor Real-World Performance
```

---

# Recommended Practical Projects

These projects progress from basic neural networks to advanced real-world applications.

## Project 1 — House Price Prediction

Concepts:

- Tensor operations.
- Regression.
- Fully connected layers.
- MSE.
- Training loops.
- Feature scaling.

Input:

```text
Area
Bedrooms
Age
Location Features
```

Output:

```text
Predicted House Price
```

## Project 2 — MNIST Digit Classifier

Concepts:

- Image tensors.
- Feedforward networks.
- CNNs.
- Cross-entropy.
- Accuracy.
- Model saving.

Output:

```text
Handwritten Digit: 0–9
```

## Project 3 — Plant Disease Classifier

Concepts:

- Custom datasets.
- Image augmentation.
- Transfer learning.
- ResNet.
- Fine-tuning.
- FastAPI deployment.

Output:

```text
Disease Class
Model Score
```

## Project 4 — Sentiment Analysis

Concepts:

- Tokenization.
- Embeddings.
- LSTM.
- Transformers.
- Text classification.
- Fine-tuning.

Output:

```text
Positive
Negative
```

## Project 5 — Document Classification System

Concepts:

- PDF text extraction.
- Text preprocessing.
- Transformer embeddings.
- Transfer learning.
- Document categorization.
- API integration.

Possible categories:

```text
Invoice
Legal Document
Academic Paper
Resume
Medical Report
```

## Project 6 — Semantic Document Search

Concepts:

- Embeddings.
- Cosine similarity.
- Vector databases.
- Retrieval.
- Transformer representations.

Pipeline:

```text
Documents
    |
    v
Text Extraction
    |
    v
Chunking
    |
    v
Embedding Model
    |
    v
Vector Database
    |
    v
Semantic Search
```

## Project 7 — Deep Learning Document Redactor

This project combines computer vision, OCR and natural language processing.

Goal:

Automatically identify and redact personally identifiable information from documents.

Potential entities:

- Names.
- Email addresses.
- Phone numbers.
- Addresses.
- Identification numbers.

Pipeline:

```text
PDF Upload
    |
    v
PDF Text Extraction / OCR
    |
    v
Tokenization
    |
    v
Transformer-Based Entity Recognition
    |
    v
Entity Detection
    |
    v
Map Entities to Document Coordinates
    |
    v
Permanent PDF Redaction
    |
    v
Redacted PDF
```

Deep learning components:

- OCR recognition models.
- Transformer-based Named Entity Recognition.
- Layout-aware document models.
- Optional image segmentation.

For a college project, this demonstrates a combination of NLP, computer vision and real-world document processing.

Redaction must actually remove underlying sensitive content, not merely draw a black rectangle over it.

The output should be verified for residual text, metadata and other hidden information.

---

# Final Understanding

The central idea of deep learning is that a neural network learns a parameterized transformation from inputs to outputs.

The network begins with initial parameters.

It makes predictions through forward propagation.

A loss function measures the quality of those predictions.

Backpropagation computes how the parameters influence the loss.

An optimizer updates the parameters.

This process repeats over many batches and epochs.

Regularization, validation and appropriate architecture help the network generalize.

Transfer learning allows us to reuse representations learned by existing models.

Fine-tuning and LoRA adapt those representations to new tasks.

Deployment converts the trained model into a usable application.

All seven phases are therefore connected:

```text
Data
  |
  v
Tensors
  |
  v
Neural Network
  |
  v
Forward Propagation
  |
  v
Loss
  |
  v
Backpropagation
  |
  v
Optimizer
  |
  v
Improved Model
  |
  v
Advanced Architecture
  |
  v
Transfer Learning
  |
  v
Evaluation
  |
  v
Deployment
```

Understanding this complete pipeline is more important than memorizing individual PyTorch functions.

Once the pipeline is clear, moving from a simple neural network to a CNN, LSTM or Transformer becomes much easier because the fundamental training principles remain largely the same.

---

# Further Reference Material

- PyTorch documentation: https://pytorch.org/docs/stable/
- PyTorch tutorials: https://pytorch.org/tutorials/
- Torchvision documentation: https://pytorch.org/vision/stable/
- Hugging Face Transformers: https://huggingface.co/docs/transformers
- Hugging Face PEFT: https://huggingface.co/docs/peft
- FastAPI documentation: https://fastapi.tiangolo.com/