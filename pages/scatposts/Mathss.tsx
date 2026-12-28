import MarkdownRenderer from "../../src/components/MarkdownRenderer"

const testMarkdown = `
# Neural Network: Parameter Initialization

We have 3 inputs and 2 hidden neurons.

## Input data

The input vector is:

$$
X =
\\begin{bmatrix}
1 \\\\
0.5 \\\\
-1
\\end{bmatrix}
$$

Our target output:

$$
y = 0.8
$$

## Input → Hidden Layer

Each input connects to both hidden neurons.

| Parameter | Hidden neuron 1 | Hidden neuron 2 |
|:---|---:|---:|
| $w_1$ (from $x_1$) | 0.2 | -0.3 |
| $w_2$ (from $x_2$) | 0.4 | 0.2 |
| $w_3$ (from $x_3$) | -0.5 | 0.1 |
| Bias ($b$) | 0.1 | -0.2 |

## Forward propagation

The weighted sum for the first hidden neuron:

$$
z_1 = x_1w_1 + x_2w_2 + x_3w_3 + b_1
$$

The activation function:

$$
h_1 = \\tanh(z_1)
$$

## Backpropagation

Our loss function:

$$
L = \\frac{1}{2}(\\hat{y}-y)^2
$$

The chain rule:

$$
\\frac{\\partial L}{\\partial w}
=
\\frac{\\partial L}{\\partial a}
\\cdot
\\frac{\\partial a}{\\partial z}
\\cdot
\\frac{\\partial z}{\\partial w}
$$

## Gradient summary

| Parameter | Gradient |
|:---|---:|
| $w_1$ | -0.022405 |
| $w_2$ | -0.011202 |
| $w_3$ | +0.022405 |
| $b_1$ | -0.022405 |
`;

export default function Maths() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}