import MarkdownRenderer from "../../../src/components/MarkdownRenderer";
const testMarkdown = `
# Neural Networks Fundamentals

A beginner-friendly guide to understanding artificial neurons, perceptrons, multilayer perceptrons, neural network parameters, activation functions, loss functions, and common training problems.

## 1. Biological Neuron vs Artificial Neuron

Artificial neural networks are inspired by the way biological neurons communicate with each other in the human brain.

Although artificial neurons are mathematical models and do not work exactly like real brain cells, their basic concepts are inspired by biological neural communication.

### 1.1 Biological Neuron

A biological neuron is a specialized cell found in the brain and nervous system. Its primary function is to receive, process, and transmit information.

A biological neuron has four important parts:

1. **Dendrites:** Receive signals from other neurons.
2. **Cell body (Soma):** Processes incoming signals and maintains the cell.
3. **Axon:** Carries electrical impulses away from the cell body.
4. **Synapse:** The connection through which signals are transmitted to another neuron, usually through chemical neurotransmitters or, in some cases, electrical transmission.

#### How does a biological neuron work?

1. Dendrites receive signals from other neurons.
2. The cell body integrates the incoming signals.
3. If the neuron reaches its firing threshold, it generates an electrical impulse.
4. The axon carries the impulse toward other cells.
5. Signals are transmitted across synapses.

### 1.2 Artificial Neuron

An artificial neuron is a mathematical model inspired by a biological neuron.

It receives numerical inputs, assigns importance to those inputs using weights, adds a bias, and applies an activation function to produce an output.

An artificial neuron has five main components:

1. **Inputs ($x$):** Receive numerical data.
2. **Weights ($w$):** Determine the importance of each input.
3. **Bias ($b$):** Helps adjust the neuron's output independently of the input values.
4. **Summation:** Calculates the weighted sum of inputs and bias.
5. **Activation function:** Determines the final output.

#### Mathematical representation

The output of an artificial neuron is:

$$y = f\\left(\\sum_{i=1}^{n} w_i x_i + b\\right)$$

Where:

- $x_i$ = Input values
- $w_i$ = Corresponding weights
- $b$ = Bias
- $f$ = Activation function
- $y$ = Final output

#### Example

Suppose we have:

- Input 1 = 2
- Input 2 = 3
- Weight 1 = 0.5
- Weight 2 = 0.8
- Bias = 1

First, calculate the weighted sum:

$$z = (2 \\times 0.5) + (3 \\times 0.8) + 1$$

Correct calculation:

$$z = 1 + 2.4 + 1 = 4.4$$

If we use ReLU:

$$y = \\max(0, 4.4) = 4.4$$

The final output is 4.4.

### 1.3 Biological vs Artificial Neuron

| Biological Neuron | Artificial Neuron |
| --- | --- |
| Dendrites | Inputs |
| Synaptic strength | Weights |
| Cell body | Summation and processing |
| Firing threshold | Bias and activation |
| Axon output | Neuron output |

**Important:** This is a conceptual comparison, not an exact biological equivalence.

## 2. Perceptron

A perceptron is one of the simplest types of artificial neural network models.

It is essentially an artificial neuron that takes inputs, applies weights and bias, and produces an output.

A basic perceptron is commonly used for binary classification problems.

For example:

- Predict whether an email is spam or not spam.
- Predict whether a student passes or fails.
- Predict whether a transaction is legitimate or suspicious.

### 2.1 Components of a Perceptron

A perceptron has five main components:

1. **Inputs:** Data given to the perceptron.
2. **Weights:** Importance assigned to each input.
3. **Bias:** Helps adjust the decision boundary.
4. **Summation:** Calculates the weighted sum.
5. **Activation function:** Determines the final output.

### 2.2 How Does a Perceptron Work?

Consider three inputs:

$$x_1, x_2, x_3$$

Their corresponding weights are:

$$w_1, w_2, w_3$$

First, calculate the weighted sum:

$$z = w_1x_1 + w_2x_2 + w_3x_3 + b$$

Next, apply the step activation function:

$$y' = f(z)$$

The step activation function is:

$$f(z) = \\begin{cases} 1 & \\text{if } z \\geq 0 \\\\ 0 & \\text{if } z < 0 \\end{cases}$$

Here:

- $z$ = Weighted sum
- $y'$ = Predicted output

The perceptron produces either 0 or 1.

### 2.3 How Does a Perceptron Learn?

A perceptron learns by adjusting its weights whenever it makes an incorrect prediction.

This process is called the Perceptron Learning Algorithm.

#### Weight update rule

$$w_i^{new} = w_i^{old} + \\eta(y - y')x_i$$

#### Bias update rule

$$b^{new} = b^{old} + \\eta(y - y')$$

Where:

- $w_i^{new}$ = Updated weight
- $w_i^{old}$ = Previous weight
- $\\eta$ = Learning rate
- $y$ = Actual output
- $y'$ = Predicted output
- $x_i$ = Input value

#### Understanding the update rule

There are three possible situations:

- **Case 1: Correct prediction**
  If actual output = predicted output:
  $$y - y' = 0$$
  No weight update is required.

- **Case 2: Predicted 0, actual 1**
  $$y - y' = 1$$
  Weights are adjusted in the direction of the input values.

- **Case 3: Predicted 1, actual 0**
  $$y - y' = -1$$
  Weights are adjusted in the opposite direction.

#### Important limitation of a perceptron

A single-layer perceptron can solve only linearly separable classification problems.

For example:

- **AND gate:** Can be solved.
- **OR gate:** Can be solved.
- **XOR gate:** Cannot be solved by a single-layer perceptron.

**Correction:** The XOR problem cannot be solved by a single-layer perceptron. However, a multilayer perceptron with an appropriate nonlinear activation function can solve XOR.

#### History

The perceptron was introduced by Frank Rosenblatt in 1958.

## 3. Multilayer Perceptron (MLP)

A Multilayer Perceptron (MLP) is a type of artificial neural network that consists of multiple layers of interconnected artificial neurons.

Unlike a single-layer perceptron, an MLP can learn complex and nonlinear patterns.

It generally consists of three types of layers:

1. Input layer
2. Hidden layer(s)
3. Output layer

### 3.1 Structure of a Multilayer Perceptron

#### Input Layer

The input layer receives the input data and passes it to the next layer.

**Example:**
Suppose we want to predict a student's exam result.

Input features could include:

- Study hours
- Attendance
- Previous exam scores
- Assignment marks

The input layer simply receives these features.

#### Hidden Layers

Hidden layers perform calculations using weights and biases and apply activation functions.

Their main purpose is to extract useful patterns and relationships from the input data.

An MLP can contain one or more hidden layers.

Each neuron performs:

$$z = Wx + b$$
$$a = f(z)$$

Where:

- $W$ = Weights
- $x$ = Inputs
- $b$ = Bias
- $f$ = Activation function
- $a$ = Output activation

#### Output Layer

The output layer produces the final prediction.

**Examples:**

- Pass or Fail
- Yes or No
- Cat or Dog
- House price prediction

The output layer's activation function depends on the problem being solved.

### 3.2 How Does an MLP Work?

The working process can be divided into two important stages.

1. **Forward Propagation**
   Data moves from the input layer through hidden layers to the output layer.
   Each layer:
   - Receives inputs.
   - Multiplies inputs by weights.
   - Adds bias.
   - Applies an activation function.
   - Passes the result to the next layer.

2. **Backpropagation**
   The model compares its prediction with the actual answer using a loss function.
   The error is propagated backward through the network to calculate gradients.
   An optimizer then updates the weights and biases to reduce the loss.
   This process repeats over multiple training iterations.

## 4. Weights and Biases

Weights and biases are the two main learnable parameters of a neural network.

They are adjusted during training to improve the model's predictions.

### 4.1 Weights

Weights determine how important an input is when making a prediction.

For example:

$$z = w_1x_1 + w_2x_2 + b$$

Suppose:

- $x_1$ = Study hours
- $x_2$ = Attendance
- $w_1 = 0.8$
- $w_2 = 0.2$

The first feature has a larger weight, so it contributes more strongly to the weighted sum for the same input magnitude.

**Important:** A larger weight does not always mean a feature is more important in practice. Feature scales and interactions also matter.

### 4.2 Bias

Bias is an additional value added to the weighted sum.

It allows the neuron to adjust its output independently of the input values.

Without bias, the decision boundary of a simple linear neuron would be constrained to pass through the origin.

With bias, the model has more flexibility.

## 5. Weight Initialization

Initially, a neural network does not know anything about the patterns in the training data.

We need to assign starting values to its weights so that learning can begin.

This process is called weight initialization.

Common initialization techniques include:

### 5.1 Zero Initialization

All weights are initialized to zero.

$$W = 0$$

This is generally unsuitable for hidden-layer weights because neurons in the same layer receive identical gradients and learn identical features.

This is known as the symmetry problem.

Biases, however, can often be initialized to zero.

### 5.2 Random Initialization

Weights are assigned small random values.

This helps break symmetry between neurons.

However, choosing an inappropriate random scale can cause vanishing or exploding activations and gradients.

### 5.3 Xavier Initialization (Glorot Initialization)

Xavier initialization is commonly used with:

- Sigmoid activation
- Tanh activation

It attempts to maintain a reasonable variance of activations and gradients across layers.

A common uniform version is:

$$W \\sim U\\left(-\\sqrt{\\frac{6}{n_{in}+n_{out}}}, \\sqrt{\\frac{6}{n_{in}+n_{out}}}\\right)$$

Where:

- $n_{in}$ = Number of input connections
- $n_{out}$ = Number of output connections

### 5.4 He Initialization

He initialization is commonly used with ReLU and related activation functions.

It is designed to maintain activation variance in networks using ReLU.

A common normal version is:

$$W \\sim N\\left(0, \\frac{2}{n_{in}}\\right)$$

#### Quick summary

| Initialization | Common use |
| --- | --- |
| Zero | Bias initialization |
| Random | Basic random initialization |
| Xavier | Sigmoid and Tanh |
| He | ReLU and related activations |

## 6. Dropout

Dropout is a regularization technique used to reduce overfitting in neural networks.

During training, dropout randomly disables a proportion of neurons in a layer.

### Why is dropout needed?

Without dropout, a neural network may become too dependent on particular neurons or combinations of neurons.

This can cause the model to memorize training data rather than learn general patterns.

Dropout encourages the network to learn more robust representations.

### How does dropout work?

Suppose a hidden layer has 100 neurons.

If the dropout rate is 0.2:

- 20% of neurons are randomly disabled during a training pass.
- The remaining neurons continue processing information.

Inverted dropout scales the remaining activations during training to maintain their expected magnitude.

**Important:**

- Dropout is active during training.
- Dropout is normally disabled during inference or prediction.

## 7. Batch Normalization

Batch Normalization is a technique that normalizes layer activations using statistics calculated from a mini-batch.

It was introduced to make neural network training more stable and often faster.

### How does Batch Normalization work?

Consider this network:

Input → Hidden Layer 1 → Batch Normalization → Hidden Layer 2 → Batch Normalization → Output

Batch normalization is applied to the activations of a layer before they are passed further through the network.

For each feature, it calculates the mini-batch mean and variance.

$$\\mu_B = \\frac{1}{m}\\sum_{i=1}^{m}x_i$$

$$\\sigma_B^2 = \\frac{1}{m}\\sum_{i=1}^{m}(x_i-\\mu_B)^2$$

Then it normalizes the values:

$$\\hat{x}_i = \\frac{x_i-\\mu_B}{\\sqrt{\\sigma_B^2+\\epsilon}}$$

Finally, it applies learnable scale and shift parameters:

$$y_i = \\gamma\\hat{x}_i+\\beta$$

Where:

- $\\mu_B$ = Mini-batch mean
- $\\sigma_B^2$ = Mini-batch variance
- $\\epsilon$ = Small constant for numerical stability
- $\\gamma$ = Learnable scale
- $\\beta$ = Learnable shift

### Simple way to understand it

Imagine a dataset containing 100 students and 3 features:

- Age
- Salary
- Study hours

Batch normalization calculates statistics for each feature across the mini-batch.

For example, it calculates the mean and variance of Age using the age values of the examples in that mini-batch.

**Important:** Batch normalization works across the batch dimension for each feature, not by taking one average across all features of one example.

## 8. Layer Normalization

Layer Normalization normalizes the values across the features of an individual training example.

Unlike Batch Normalization, it does not calculate normalization statistics across different examples in a mini-batch.

### How does Layer Normalization work?

Suppose one training example contains:

| Feature | Value |
| --- | --- |
| Feature 1 | 10 |
| Feature 2 | 20 |
| Feature 3 | 30 |
| Feature 4 | 40 |

Layer normalization calculates the mean and variance across these four feature values.

$$\\mu = \\frac{1}{n}\\sum_{i=1}^{n}x_i$$

$$\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i-\\mu)^2$$

Then it normalizes each feature value.

### Batch Normalization vs Layer Normalization

| Batch Normalization | Layer Normalization |
| --- | --- |
| Normalizes across the batch for each feature | Normalizes across features for each example |
| Uses mini-batch statistics during training | Uses each example's own feature statistics |
| Common in CNNs | Common in Transformers |
| Can be sensitive to small batch sizes | Works independently of batch size |

#### Easy way to remember

- **Batch Normalization:** One feature across multiple rows.
- **Layer Normalization:** Multiple features within one row.

## 9. Overfitting

Overfitting occurs when a neural network learns the training data too well, including noise and unnecessary details.

As a result, the model performs very well on training data but poorly on new, unseen data.

### Example

Imagine training a model to identify cats and dogs.

Instead of learning general features such as shapes, ears, and facial structures, the model memorizes specific images in the training dataset.

When it receives a new cat or dog image, it may make an incorrect prediction.

This is overfitting.

### 9.1 Signs of Overfitting

- Very high training accuracy.
- Lower validation or testing accuracy.
- Training loss continues decreasing.
- Validation loss starts increasing.

#### Understanding the loss graph

During training:

- Training loss decreases.
- Validation loss initially decreases.
- After a certain point, validation loss starts increasing.

This indicates that the model may be memorizing the training data.

### 9.2 How to Prevent Overfitting

Common techniques include:

1. **Dropout:** Randomly disables neurons during training.
2. **Regularization:** Penalizes unnecessarily large weights.
3. **More training data:** Helps the model learn broader patterns.
4. **Data augmentation:** Creates variations of training examples.
5. **Early stopping:** Stops training when validation performance stops improving.
6. **Reduce model complexity:** Use fewer layers or neurons when appropriate.

## 10. Regularization

Regularization is a technique used to prevent overfitting by discouraging unnecessarily complex models or excessively large weights.

Two common types are:

- L1 Regularization
- L2 Regularization

### 10.1 L1 Regularization (Lasso)

L1 regularization adds the absolute values of the model weights to the original loss function.

$$L_{new} = L_{original} + \\lambda\\sum_i|w_i|$$

Where:

- $L_{original}$ = Original loss
- $\\lambda$ = Regularization strength
- $w_i$ = Model weights

#### Effect of L1 Regularization

- Encourages weights to become smaller.
- Can make some weights exactly zero.
- Produces sparse models.
- Can perform implicit feature selection.

### 10.2 L2 Regularization (Ridge)

L2 regularization adds the squared values of the weights to the original loss function.

$$L_{new} = L_{original} + \\lambda\\sum_iw_i^2$$

#### Effect of L2 Regularization

- Discourages excessively large weights.
- Pushes weights toward zero.
- Usually does not make weights exactly zero.
- Encourages smoother and less complex models.

### L1 vs L2 Regularization

| L1 Regularization | L2 Regularization |
| --- | --- |
| Uses absolute weights | Uses squared weights |
| Can produce zero weights | Usually produces small nonzero weights |
| Encourages sparsity | Encourages smaller weights |
| Useful for feature selection | Useful for controlling weight magnitude |

**Note:** In neural network training, L2 regularization is often implemented using weight decay. Depending on the optimizer, coupled L2 penalties and decoupled weight decay are not always mathematically identical.

## 11. Vanishing Gradient Problem

The vanishing gradient problem occurs when gradients become extremely small during backpropagation.

It is particularly problematic in deep neural networks.

### 11.1 Why Does It Happen?

During backpropagation, gradients are propagated from the output layer toward the input layers.

If gradients repeatedly get multiplied by small numbers, they become smaller and smaller.

For example:

$$0.5 \\times 0.5 \\times 0.5 \\times 0.5 = 0.0625$$

After many layers, the gradient can become extremely close to zero.

### 11.2 Effects

- Earlier layers learn very slowly.
- Training becomes difficult.
- Deep networks may fail to learn useful features.
- The model may converge very slowly.

### 11.3 Causes

- Very deep networks.
- Sigmoid and Tanh activations in certain settings.
- Poor weight initialization.
- Repeated multiplication by small derivatives.

### 11.4 Solutions

- Use ReLU or related activation functions where appropriate.
- Use He initialization for ReLU networks.
- Use residual connections.
- Use suitable normalization techniques.
- Choose appropriate network architectures.

## 12. Exploding Gradient Problem

The exploding gradient problem occurs when gradients become extremely large during backpropagation.

Instead of becoming smaller, gradients grow excessively as they propagate through the network.

### 12.1 Effects

- Training becomes unstable.
- Weight updates become excessively large.
- Loss may fluctuate wildly.
- Loss may become NaN or infinity.
- The model may fail to converge.

### 12.2 Causes

- Very deep networks.
- Poor weight initialization.
- Large learning rates.
- Repeated multiplication by large derivatives.
- Unstable recurrent network dynamics.

### 12.3 Solutions

- **Gradient clipping:** Limits the magnitude of gradients.
- **Proper weight initialization:** Helps maintain stable activations and gradients.
- **Suitable learning rate:** Prevents excessively large updates.
- **Normalization:** Can improve training stability where appropriate.
- **Residual connections:** Help gradient flow in deep networks.

## 13. Activation Functions

An activation function is a mathematical function applied to the weighted sum of a neuron to determine what value it should pass to the next layer.

Without nonlinear activation functions, a neural network made entirely of linear layers would behave like a single linear transformation, regardless of how many layers it contains.

Activation functions introduce nonlinearity, allowing neural networks to learn complex patterns.

The most common activation functions are:

1. Sigmoid
2. Tanh
3. ReLU
4. Leaky ReLU
5. GELU
6. Softmax

### 13.1 Sigmoid Activation Function

The sigmoid activation function converts any real-valued input into a value between 0 and 1.

#### Formula

$$f(x) = \\frac{1}{1+e^{-x}}$$

#### Characteristics

- Output range: 0 to 1.
- Produces an S-shaped curve.
- Useful for binary classification output probabilities.
- Not zero-centered.
- Can suffer from vanishing gradients for large positive or negative inputs.

#### Example

Suppose we are predicting whether an email is spam.

If the sigmoid output is:

$$f(x) = 0.9$$

The model predicts a 90% probability of spam, assuming the model is well calibrated.

If:

$$f(x) = 0.1$$

The model predicts a 10% probability of spam.

#### Where is it used?

- Binary classification output layers.
- Binary probability prediction.
- Multi-label classification, with independent sigmoid outputs.

### 13.2 Tanh Activation Function

Tanh stands for Hyperbolic Tangent.

It converts any real-valued input into a value between -1 and +1.

#### Formula

$$f(x) = \\tanh(x)$$

Equivalent exponential form:

$$f(x) = \\frac{e^x-e^{-x}}{e^x+e^{-x}}$$

#### Characteristics

- Output range: -1 to +1.
- Zero-centered.
- Has stronger gradients near zero compared with sigmoid.
- Can still suffer from vanishing gradients for large positive or negative inputs.

#### Where is it used?

- Some recurrent neural networks (RNNs).
- Hidden states in traditional LSTMs.
- Neural networks where zero-centered activations are useful.

### 13.3 ReLU Activation Function

ReLU stands for Rectified Linear Unit.

It is one of the most commonly used activation functions in deep learning.

#### Formula

$$f(x) = \\max(0, x)$$

#### In simple terms

- If the input is negative, output is 0.
- If the input is positive, output is the same as the input.

#### Examples

$$f(-5) = 0$$
$$f(5) = 5$$

#### Characteristics

- Output range: 0 to positive infinity.
- Computationally simple and fast.
- Helps reduce vanishing gradients for positive inputs.
- Can suffer from the Dead ReLU problem.

#### What is Dead ReLU?

Sometimes a neuron keeps producing zero output because its input remains negative.

As a result, its gradient becomes zero, and it may stop learning.

#### Where is it used?

- Hidden layers in MLPs.
- Convolutional Neural Networks (CNNs).
- Image recognition.
- Computer vision.

### 13.4 Leaky ReLU Activation Function

Leaky ReLU addresses the Dead ReLU problem by allowing a small negative output when the input is negative.

#### Formula

$$f(x) = \\begin{cases} x & \\text{if } x > 0 \\\\ \\alpha x & \\text{if } x \\leq 0 \\end{cases}$$

Where $\\alpha$ is a small constant or hyperparameter.

#### Example

Suppose:

$$x = -5, \\quad \\alpha = 0.01$$

Then:

$$f(-5) = 0.01 \\times (-5)$$
$$f(-5) = -0.05$$

#### Characteristics

- Allows small negative outputs.
- Helps prevent neurons from becoming permanently inactive.
- Computationally simple.
- Requires choosing a negative slope.

#### Where is it used?

- Hidden layers in neural networks.
- CNN architectures.
- Networks where ordinary ReLU causes inactive neurons.

### 13.5 GELU Activation Function

GELU stands for Gaussian Error Linear Unit.

It is a smooth activation function widely used in modern deep learning, especially in Transformer architectures.

Unlike ReLU, which completely removes negative inputs, GELU smoothly scales inputs based on their value.

#### Formula

$$\\text{GELU}(x) = x\\Phi(x)$$

Where:

- $x$ = Input value
- $\\Phi(x)$ = Cumulative distribution function of the standard normal distribution.

A commonly used approximation is:

$$\\text{GELU}(x) \\approx 0.5x\\left[1+\\tanh\\left(\\sqrt{\\frac{2}{\\pi}}(x+0.044715x^3)\\right)\\right]$$

#### Characteristics

- Smooth and differentiable.
- Allows small negative outputs.
- Does not have a sharp cutoff like ReLU.
- Common in Transformer architectures.

#### Where is it used?

- BERT.
- Transformer-based models.
- Modern deep learning architectures.

### 13.6 Softmax Activation Function

Softmax converts a collection of numerical scores (logits) into probabilities that add up to 1.

It is commonly used in multi-class classification.

#### Formula

$$P_i = \\frac{e^{z_i}}{\\sum_{j=1}^{n}e^{z_j}}$$

Where:

- $z_i$ = Score for class $i$.
- $n$ = Total number of classes.
- $P_i$ = Predicted probability of class $i$.

#### Example

Suppose a model predicts three classes:

- Cat: 2.0
- Dog: 1.0
- Bird: 0.1

Softmax converts these scores into probabilities.

The resulting probabilities will sum to 1.

For example, the model may produce approximately:

| Class | Probability |
| --- | --- |
| Cat | 0.659 |
| Dog | 0.242 |
| Bird | 0.099 |

#### Characteristics

- Converts logits into probabilities.
- Output values range between 0 and 1.
- All output probabilities sum to 1.
- Commonly used in multi-class classification.

#### Where is it used?

- Image classification.
- Multi-class classification.
- Output layers of classification networks.

### 13.7 Activation Function Comparison

| Activation | Output Range | Common Use |
| --- | --- | --- |
| Sigmoid | (0, 1) | Binary classification |
| Tanh | (-1, 1) | RNNs and hidden states |
| ReLU | [0, $\\infty$) | MLPs and CNNs |
| Leaky ReLU | (-$\\infty$, $\\infty$) | Hidden layers |
| GELU | Approximately (-0.17, $\\infty$) | Transformers |
| Softmax | (0, 1), sums to 1 | Multi-class classification |

## 14. Loss Functions

A loss function is a mathematical function that measures the difference between the actual output and the predicted output of a model.

It tells us how far the model's prediction is from the correct answer.

The objective of training is to minimize the loss function.

Different machine learning problems require different loss functions.

Common loss functions include:

1. Mean Squared Error (MSE)
2. Mean Absolute Error (MAE)
3. Binary Cross-Entropy (BCE)
4. Categorical Cross-Entropy (CCE)

### 14.1 Mean Squared Error (MSE)

Mean Squared Error is commonly used for regression problems, where the model predicts continuous numerical values.

#### Formula

$$\\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n}(y_i-\\hat{y}_i)^2$$

Where:

- $n$ = Number of observations.
- $y_i$ = Actual value.
- $\\hat{y}_i$ = Predicted value.

#### Example

Actual values:

$$[10, 20, 30]$$

Predicted values:

$$[12, 18, 32]$$

Then:

$$\\text{MSE} = \\frac{(10-12)^2+(20-18)^2+(30-32)^2}{3}$$

$$\\text{MSE} = \\frac{4+4+4}{3}$$

$$\\text{MSE} = 4$$

#### Characteristics

- Penalizes large errors more heavily because errors are squared.
- Differentiable.
- Sensitive to outliers.

#### Where is it used?

- House price prediction.
- Sales forecasting.
- Temperature prediction.
- Other regression problems.

### 14.2 Mean Absolute Error (MAE)

Mean Absolute Error measures the average absolute difference between actual and predicted values.

#### Formula

$$\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i-\\hat{y}_i|$$

#### Example

Actual values:

$$[10, 20, 30]$$

Predicted values:

$$[12, 18, 32]$$

Then:

$$\\text{MAE} = \\frac{|10-12|+|20-18|+|30-32|}{3}$$

$$\\text{MAE} = \\frac{2+2+2}{3}$$

$$\\text{MAE} = 2$$

#### Characteristics

- Easy to understand.
- Less sensitive to outliers compared with MSE.
- Measures errors in the same units as the target variable.

#### Where is it used?

- House price prediction.
- Demand forecasting.
- Sales prediction.
- General regression problems.

### 14.3 Binary Cross-Entropy (BCE)

Binary Cross-Entropy is used for binary classification problems.

It measures how well the predicted probabilities match the actual binary labels.

The actual labels are generally:

- 0 = Negative class.
- 1 = Positive class.

#### Formula

$$\\text{BCE} = -\\frac{1}{n}\\sum_{i=1}^{n}\\left[y_i\\log(p_i)+(1-y_i)\\log(1-p_i)\\right]$$

Where:

- $n$ = Number of observations.
- $y_i$ = Actual binary label.
- $p_i$ = Predicted probability of the positive class.

#### Example

Suppose the actual label is:

$$y = 1$$

The model predicts:

$$p = 0.9$$

The loss is:

$$\\text{BCE} = -\\log(0.9)$$
$$\\text{BCE} \\approx 0.105$$

This is a relatively small loss because the model predicted a high probability for the correct class.

If the model predicted 0.1 instead, the loss would be much larger.

#### Where is it used?

- Spam detection.
- Fraud detection.
- Disease classification.
- Binary classification problems.

### 14.4 Categorical Cross-Entropy (CCE)

Categorical Cross-Entropy is commonly used for multi-class classification problems.

It measures the difference between the actual class distribution and the predicted probability distribution.

#### Formula

$$\\text{CCE} = -\\sum_{i=1}^{C}y_i\\log(p_i)$$

Where:

- $C$ = Number of classes.
- $y_i$ = Actual class indicator.
- $p_i$ = Predicted probability for class $i$.

For one-hot encoded labels, only the term corresponding to the correct class contributes to the loss.

#### Example

Suppose we have three classes:

- Cat
- Dog
- Bird

Actual label:

$$[1, 0, 0]$$

Predicted probabilities:

$$[0.7, 0.2, 0.1]$$

Then:

$$\\text{CCE} = -\\log(0.7)$$
$$\\text{CCE} \\approx 0.357$$

The model assigns a probability of 0.7 to the correct class, resulting in a relatively small loss.

#### Where is it used?

- Image classification.
- Object classification.
- Multi-class prediction.
- Handwritten digit recognition.

## 15. Loss Function Comparison

| Loss Function | Problem Type | Main Purpose |
| --- | --- | --- |
| MSE | Regression | Penalizes squared errors |
| MAE | Regression | Measures absolute errors |
| Binary Cross-Entropy | Binary classification | Measures binary probability prediction error |
| Categorical Cross-Entropy | Multi-class classification | Measures multi-class probability prediction error |

## 16. Important Concepts to Remember

| Concept | Simple Explanation |
| --- | --- |
| Artificial Neuron | Mathematical model inspired by a biological neuron |
| Perceptron | Simplest binary classification neural model |
| MLP | Neural network with one or more hidden layers |
| Weights | Control the contribution of inputs |
| Bias | Adjusts the weighted sum |
| Weight Initialization | Assigns starting values to model parameters |
| Dropout | Randomly disables neurons during training |
| Batch Normalization | Normalizes features across a mini-batch |
| Layer Normalization | Normalizes features within an individual example |
| Overfitting | Model performs well on training data but poorly on unseen data |
| Regularization | Helps control model complexity |
| Vanishing Gradient | Gradients become too small |
| Exploding Gradient | Gradients become too large |
| Activation Function | Introduces nonlinearity |
| Loss Function | Measures prediction error |

## 17. Overall Neural Network Training Workflow

A typical neural network training process follows these steps:

1. **Prepare the dataset:** Collect and preprocess the input data.
2. **Initialize weights and biases:** Assign starting values to learnable parameters.
3. **Forward propagation:** Pass input data through the network to generate predictions.
4. **Calculate loss:** Compare predictions with actual labels.
5. **Backpropagation:** Calculate gradients of the loss with respect to model parameters.
6. **Update parameters:** Use an optimizer such as SGD or Adam to update weights and biases.
7. **Repeat:** Continue training over multiple batches and epochs.
8. **Evaluate:** Test the trained model on unseen data.

#### Complete workflow

Input Data → Neural Network → Prediction → Loss Calculation → Backpropagation → Weight Updates → Repeat

## 18. Final Takeaways

- Biological neurons inspired the design of artificial neurons.
- An artificial neuron uses inputs, weights, bias, and an activation function.
- A perceptron is a simple model for linearly separable binary classification.
- An MLP uses multiple layers to learn nonlinear relationships.
- Weights and biases are learnable parameters.
- Weight initialization helps neural networks begin training effectively.
- Dropout and regularization help prevent overfitting.
- Batch Normalization and Layer Normalization normalize activations differently.
- Vanishing and exploding gradients can make deep network training difficult.
- Activation functions introduce nonlinearity.
- Loss functions measure how incorrect a model's predictions are.
- Backpropagation and optimization help neural networks learn from data.

**Remember:** A neural network learns by repeatedly making predictions, calculating errors, computing gradients, and updating its weights and biases to improve future predictions.
`;

export default function Maths() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}