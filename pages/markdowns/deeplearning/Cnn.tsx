import MarkdownRenderer from "../../../src/components/MarkdownRenderer";

const FENCE = "```";
const testMarkdown = String.raw `

# **Convolutional Neural Networks (CNNs)**

A photograph of a cat can contain millions of numbers. Yet you can recognize the cat even if it moves across the frame, turns its head, or sits in a different room.

How can a neural network learn to recognize a cat without memorizing the exact position of every pixel?

A **Convolutional Neural Network (CNN)** addresses this problem by learning small, reusable patterns and combining them into increasingly complex representations.

Early layers may respond to edges and color changes. Later layers can combine those responses into textures, shapes, and task-relevant object parts.

By the end of this lesson, you should be able to:

- Represent an image as a tensor and interpret its dimensions.
- Calculate a convolution by hand.
- Predict the output shape of convolution and pooling layers.
- Explain how receptive fields grow across a network.
- Build and train a basic image classifier.
- Decide when to use augmentation, transfer learning, and fine-tuning.

## **1. From images to numbers**

### **What does a computer see?**

When you look at a photograph, you see objects, colors, and shapes. A neural network receives numerical values.

A digital image is a grid of pixels. Each pixel stores one or more values describing the light or color at that location.

A grayscale image typically has one value per pixel. An RGB image has three: red, green, and blue.

For example, in an 8-bit RGB image:

| Color  | Red | Green | Blue |
| ------ | --- | ----- | ---- |
| Black  | 0   | 0     | 0    |
| White  | 255 | 255   | 255  |
| Red    | 255 | 0     | 0    |
| Yellow | 255 | 255   | 0    |
| Gray   | 128 | 128   | 128  |

These are examples of encoded pixel values. Other image formats can use different ranges or channel arrangements.

### **Image tensors**

A **tensor** is a multidimensional array of numbers. The word *shape* tells us how many elements exist along each dimension.

Consider a grayscale image with a height of 3 pixels and a width of 3 pixels:

$$
I =
\begin{bmatrix}
0 & 0 & 255 \\
0 & 0 & 255 \\
0 & 0 & 255
\end{bmatrix}
$$

The left two columns are black and the right column is white. A CNN can learn to respond strongly to the boundary between them.

An RGB image can be understood as three matrices stacked along a channel dimension:

- Red channel: the red component at every pixel.
- Green channel: the green component at every pixel.
- Blue channel: the blue component at every pixel.

The channels describe the same spatial locations. At a given location, the three values together determine the pixel's RGB color.

### **Height, width, channels, and batch size**

Suppose you have 32 RGB images, each resized to 224 by 224 pixels.

Two common tensor layouts are:

| Layout | Dimension order                | Example shape       |
| ------ | ------------------------------ | ------------------- |
| NHWC   | Batch, height, width, channels | $(32, 224, 224, 3)$ |
| NCHW   | Batch, channels, height, width | $(32, 3, 224, 224)$ |

Keras commonly uses NHWC by default. PyTorch convolution layers conventionally use NCHW.

The number of values in one RGB image is:

$$
224 \times 224 \times 3 = 150{,}528
$$

For a batch of 32 images:

$$
32 \times 224 \times 224 \times 3 = 4{,}816{,}896
$$

A batch is a group of examples processed together. It is not an additional color channel.

### **Why not simply use a fully connected network?**

A dense layer connects each input value to each output unit. If we flatten a $224 \times 224 \times 3$ image and connect it to 128 units, the layer needs:

$$
150{,}528 \times 128 + 128 = 19{,}267{,}712
$$

trainable parameters, including biases.

A dense network can learn from images, but flattening at the beginning does not explicitly tell the model that neighboring pixels are related or that the same pattern might appear elsewhere.

CNNs build those assumptions into their architecture through **local connections and shared weights**.

## **2. Convolution: detecting patterns across an image**

Imagine looking at a photograph through a small square window. You move the window across the image, examining one region at a time.

A convolutional layer does something similar. It applies a small set of weights to each local region and produces a response.

The small set of weights is called a **kernel**. In a standard convolutional layer, each filter contains a kernel spanning all input channels and produces one output channel.

### **Why sliding a filter works**

Suppose a model learns a filter that responds strongly when dark pixels appear on the left and bright pixels appear on the right.

That arrangement might occur at the left edge of a car, the side of a building, or the outline of a letter. The same filter can be applied at every location.

Instead of learning a separate edge detector for every possible position, the network reuses the same weights.

This is called **weight sharing**.

### **A convolution by hand**

Consider this $4 \times 4$ input image:

$$
I =
\begin{bmatrix}
1 & 1 & 0 & 0 \\
1 & 1 & 0 & 0 \\
1 & 1 & 0 & 0 \\
1 & 1 & 0 & 0
\end{bmatrix}
$$

The left half is bright and the right half is dark.

Use this $2 \times 2$ kernel:

$$
K =
\begin{bmatrix}
1 & -1 \\
1 & -1
\end{bmatrix}
$$

The kernel rewards bright values on the left and subtracts values on the right.

For this example, use stride 1, no padding, and no bias.

**Step 1: Place the kernel over the top-left region.**

The first input region is:

$$
\begin{bmatrix}
1 & 1 \\
1 & 1
\end{bmatrix}
$$

Multiply corresponding values and add them:

$$
(1 \times 1) + (1 \times -1) +
(1 \times 1) + (1 \times -1) = 0
$$

The response is zero because the region has no left-to-right brightness change.

**Step 2: Move the kernel one column to the right.**

The new region is:

$$
\begin{bmatrix}
1 & 0 \\
1 & 0
\end{bmatrix}
$$

The result is:

$$
(1 \times 1) + (0 \times -1) +
(1 \times 1) + (0 \times -1) = 2
$$

The kernel responds strongly because it has found the kind of boundary it was designed to detect.

**Step 3: Move the kernel one more column to the right.**

The region now contains only zeros, so the response is zero.

**Step 4: Repeat across the remaining rows.**

The complete output is:

$$
O =
\begin{bmatrix}
0 & 2 & 0 \\
0 & 2 & 0 \\
0 & 2 & 0
\end{bmatrix}
$$

The bright response in the middle column indicates the location of the vertical boundary.

### **What is actually calculated?**

At each position, the layer:

1. Selects a local input region.
2. Multiplies each input value by its corresponding weight.
3. Adds the products.
4. Adds a bias, if the layer uses one.
5. Stores the result at the corresponding output location.

For a single-channel input, stride 1, and no padding:

$$
O\_{i,j} =
b + \sum\_{u=0}^{K_h-1}
\sum\_{v=0}^{K_w-1}
I\_{i+u,j+v}K\_{u,v}
$$

Here, $K_h$ and $K_w$ are the kernel height and width, and $b$ is the bias.

Strictly speaking, this operation is cross-correlation because the kernel is not flipped. Most deep learning libraries call it convolution. Because the weights are learned, this naming difference usually does not change how you design a CNN.

## **3. Filters, kernels, and channels**

### **What is the difference between a filter and a kernel?**

The terms are often used interchangeably. A useful distinction for standard 2D convolution is:

- A spatial kernel describes the height and width of the local operation.
- A filter contains weights across the input channels and produces one output channel.
- A convolutional layer contains multiple filters.

For example, a $3 \times 3$ filter applied to an RGB image contains:

$$
3 \times 3 \times 3 = 27
$$

weights, not nine.

At each position, it combines values from all three input channels into one output value.

### **Multiple filters**

One filter cannot be expected to detect every useful pattern. A layer therefore learns many filters in parallel.

Suppose a layer receives an RGB image and has 64 filters of spatial size $3 \times 3$.

Each filter has:

$$
3 \times 3 \times 3 = 27
$$

weights and, if enabled, one bias.

The entire layer has:

$$
(3 \times 3 \times 3 + 1) \times 64 = 1{,}792
$$

trainable parameters.

It produces 64 output channels, one for each filter.

If the next layer uses 128 filters of size $3 \times 3$, each filter must span the 64 incoming channels:

$$
(3 \times 3 \times 64 + 1) \times 128
= 73{,}856
$$

Notice that deeper layers can have many more parameters even when their spatial kernel size stays the same.

### **How do filters learn?**

The edge detector in the previous example was manually designed. In a real CNN, most filter weights are learned during training.

The training process repeatedly:

1. Makes a prediction using the current weights.
2. Measures the prediction error using a loss function.
3. Uses backpropagation to calculate how the weights contributed to the loss.
4. Updates the weights using an optimizer.

A simplified gradient descent update is:

$$
w\_{\text{new}} =
w\_{\text{old}} -
\eta \frac{\partial L}{\partial w}
$$

Here, $L$ is the loss and $\eta$ is the learning rate.

The network is not normally told which filter should detect an edge or a texture. It learns weights that help solve the training task.

Some learned filters have interpretable patterns, while others are difficult to describe individually.

### **Why use small kernels?**

A $3 \times 3$ kernel is a common choice because it captures local spatial relationships without requiring a large number of weights.

Two stride-1 $3 \times 3$ convolutions can give an output unit a $5 \times 5$ receptive field in the original input. If both layers use the same number of input and output channels, their combined weight count is proportional to $2 \times 9$ rather than $25$ for a single $5 \times 5$ convolution.

The two-layer version also allows an activation function between the convolutions, introducing an additional nonlinear transformation.

This does not make the two architectures mathematically identical, but it helps explain why small kernels are widely used.

## **4. Stride and padding**

The kernel size tells us how large a region to examine. **Stride** tells us how far to move between examinations.

### **Stride**

With stride 1, the kernel moves one pixel at a time.

With stride 2, it moves two pixels at a time.

For a $5 \times 5$ input and a $3 \times 3$ kernel with no padding:

| Stride | Valid positions along each dimension | Output size  |
| ------ | ------------------------------------ | ------------ |
| 1      | 3                                    | $3 \times 3$ |
| 2      | 2                                    | $2 \times 2$ |

A larger stride usually reduces the spatial resolution and the amount of computation in subsequent layers.

The trade-off is that the layer samples fewer positions. Small details may be lost, and the result can become more sensitive to small shifts in the input.

### **Padding**

Without padding, a kernel can only be placed where it fits completely inside the input.

As a result, a convolution with a kernel larger than $1 \times 1$ usually reduces the spatial dimensions when stride is 1.

**Padding** adds values around the input boundary. Zero padding is common.

For example, padding a $3 \times 3$ input with one row or column of zeros on each side gives:

$$
\begin{bmatrix}
0 & 0 & 0 & 0 & 0 \\
0 & 1 & 2 & 3 & 0 \\
0 & 4 & 5 & 6 & 0 \\
0 & 7 & 8 & 9 & 0 \\
0 & 0 & 0 & 0 & 0
\end{bmatrix}
$$

A $3 \times 3$ kernel with stride 1 can now produce a $3 \times 3$ output.

Padding helps preserve spatial dimensions and allows the layer to compute responses centered near the image boundaries. However, padded values are artificial and can influence boundary responses.

### **Valid and same padding**

Two common framework settings are:

| Setting | Meaning                                                                                  |
| ------- | ---------------------------------------------------------------------------------------- |
| Valid   | No padding is added.                                                                     |
| Same    | Padding is chosen so the output size is the ceiling of the input size divided by stride. |

For stride 1, same padding preserves the spatial size. With larger strides, it generally produces a smaller output.

For an odd-sized kernel, stride 1, and dilation 1, symmetric padding of $(K-1)/2$ preserves the input size.

### **Output size formula**

For one spatial dimension, with dilation 1 and symmetric padding:

$$
O =
\left\lfloor
\frac{N + 2P - K}{S}
\right\rfloor + 1
$$

Where:

- $N$ is the input size.
- $P$ is the padding on each side.
- $K$ is the kernel size.
- $S$ is the stride.
- $O$ is the output size.

Apply the formula separately to height and width.

The floor operation rounds down because a partial kernel placement is not counted.

### **Worked example 1: No padding**

Input: $28 \times 28$

Kernel: $3 \times 3$

Stride: 1

Padding: 0

$$
O =
\left\lfloor
\frac{28 + 0 - 3}{1}
\right\rfloor + 1 = 26
$$

The output spatial size is $26 \times 26$.

### **Worked example 2: Preserving the input size**

Input: $28 \times 28$

Kernel: $3 \times 3$

Stride: 1

Padding: 1

$$
O =
\left\lfloor
\frac{28 + 2 - 3}{1}
\right\rfloor + 1 = 28
$$

The output spatial size is $28 \times 28$.

### **Worked example 3: Downsampling**

Input: $32 \times 32$

Kernel: $3 \times 3$

Stride: 2

Padding: 1

$$
O =
\left\lfloor
\frac{32 + 2 - 3}{2}
\right\rfloor + 1 = 16
$$

The output spatial size is $16 \times 16$.

### **A useful comparison**

For a $32 \times 32$ input and a $3 \times 3$ kernel:

| Stride | Padding per side | Output size    |
| ------ | ---------------- | -------------- |
| 1      | 0                | $30 \times 30$ |
| 1      | 1                | $32 \times 32$ |
| 2      | 0                | $15 \times 15$ |
| 2      | 1                | $16 \times 16$ |

The number of filters determines the output channel count. It does not directly determine the output height or width.

## **5. Feature maps**

A **feature map** is the spatial grid of responses produced by a filter or channel in a layer.

In our earlier example, the edge detector produced:

$$
\begin{bmatrix}
0 & 2 & 0 \\
0 & 2 & 0 \\
0 & 2 & 0
\end{bmatrix}
$$

This is a feature map. Its values indicate how strongly the filter responded at different positions.

A high response does not automatically mean that an object is present. It means the local input matched the learned operation strongly enough to produce that response.

### **From simple features to complex features**

Consider a CNN trained to classify images of vehicles.

| Network stage       | Possible learned responses                |
| ------------------- | ----------------------------------------- |
| Early layers        | Edges, color transitions, simple textures |
| Intermediate layers | Corners, repeated patterns, curves        |
| Deeper layers       | Task-relevant shapes and object parts     |
| Classification head | Evidence for each vehicle category        |

This is a useful intuition, not a strict rule. Real networks distribute information across many channels, and individual filters do not always correspond to a human-readable concept.

### **Feature maps are not ordinary photographs**

An RGB image has three channels with a known meaning. A CNN feature tensor might have 64 channels, each containing learned responses.

For example:

$$
(32, 32, 3)
\rightarrow
(32, 32, 64)
$$

This transformation can be produced by a stride-1, same-padded convolution with 64 filters.

The spatial dimensions remain the same, but the representation changes from three color channels to 64 learned feature channels.

## **6. Activation functions in a CNN**

Convolution combines inputs using learned weights and biases. Without nonlinear activations, a stack of convolutional layers would still be an affine transformation of its input.

That limits the kinds of relationships the network can represent.

A common activation is **ReLU**, or Rectified Linear Unit:

$$
\operatorname{ReLU}(x) = \max(0, x)
$$

For example:

$$
\begin{bmatrix}
-2 & 3 \\
1 & -4
\end{bmatrix}
\rightarrow
\begin{bmatrix}
0 & 3 \\
1 & 0
\end{bmatrix}
$$

ReLU sets negative values to zero and preserves positive values.

The key benefit is nonlinearity. It allows later layers to combine earlier responses in more complex, input-dependent ways.

A common block is:

${"\`\`\`"}text
Input → Convolution → ReLU → Pooling
${"\`\`\`"}

Modern architectures may also include normalization, residual connections, or other operations. Pooling is useful but is not required after every convolution.

## **7. Pooling**

Convolution learns which patterns to detect. Pooling summarizes a local region of a feature map.

Suppose a feature map contains a strong response to a small edge. We may care more about whether the edge occurs within a small region than about its exact pixel location.

Pooling reduces spatial resolution by replacing each local window with a summary value.

Unlike a standard convolution, standard max and average pooling have no trainable weights.

### **Max pooling**

Max pooling selects the largest value in each window.

Consider this feature map:

$$
F =
\begin{bmatrix}
1 & 3 & 2 & 4 \\
5 & 6 & 1 & 2 \\
7 & 2 & 8 & 1 \\
3 & 4 & 6 & 9
\end{bmatrix}
$$

Apply a $2 \times 2$ max pooling window with stride 2.

The four non-overlapping windows are:

$$
\begin{bmatrix}
1 & 3 \\
5 & 6
\end{bmatrix}
\quad
\begin{bmatrix}
2 & 4 \\
1 & 2
\end{bmatrix}
$$

$$
\begin{bmatrix}
7 & 2 \\
3 & 4
\end{bmatrix}
\quad
\begin{bmatrix}
8 & 1 \\
6 & 9
\end{bmatrix}
$$

Their maximum values are 6, 4, 7, and 9.

The pooled output is:

$$
\begin{bmatrix}
6 & 4 \\
7 & 9
\end{bmatrix}
$$

The spatial size has changed from $4 \times 4$ to $2 \times 2$.

Max pooling preserves the strongest response in each window but discards the exact position of that response within the window.

### **Average pooling**

Average pooling replaces each window with its mean.

Using the same top-left window:

$$
\frac{1+3+5+6}{4} = 3.75
$$

Applying average pooling to all four windows gives:

$$
\begin{bmatrix}
3.75 & 2.25 \\
4 & 6
\end{bmatrix}
$$

Average pooling summarizes the overall response rather than selecting the strongest value.

### **Max pooling vs. average pooling**

| Property                 | Max pooling         | Average pooling       |
| ------------------------ | ------------------- | --------------------- |
| Operation                | Selects the maximum | Computes the mean     |
| Strong isolated response | Preserves it        | Dilutes it            |
| Broad response           | Keeps the peak      | Summarizes the region |
| Trainable parameters     | None                | None                  |
| Common use               | Local downsampling  | Spatial aggregation   |

Neither operation is universally better. The right choice depends on the task and architecture.

### **Why pooling is useful**

Pooling can:

- Reduce the size of feature maps and the computation required by later layers.
- Make a representation less sensitive to small shifts within a pooling window.
- Summarize local responses.

However, pooling also removes spatial detail. In tasks such as image segmentation, where precise boundaries matter, aggressive downsampling can be harmful.

### **Pooling output size**

For ordinary pooling with no padding and floor-based output sizing, use the same spatial formula as convolution:

$$
O =
\left\lfloor
\frac{N-K}{S}
\right\rfloor + 1
$$

A $2 \times 2$ pooling window with stride 2 reduces a $28 \times 28$ feature map to $14 \times 14$.

Pooling usually operates independently on each channel. An input of shape $(28, 28, 64)$ becomes $(14, 14, 64)$.

### **Global average pooling**

Local average pooling summarizes small windows. **Global average pooling** averages the entire spatial feature map of each channel.

For an input of shape:

$$
(7, 7, 128)
$$

global average pooling produces a vector of length 128.

Each output value is the mean of the 49 spatial values in one channel.

This is often used near the end of a classifier because it can produce a compact representation without a large dense layer.

## **8. Receptive fields**

A neuron in a convolutional layer only sees a small region of its immediate input. But how much of the original image can a deeper neuron depend on?

The **receptive field** is the region of the original input that can influence a particular output unit.

### **Growing receptive fields**

Consider two convolutional layers, each with a $3 \times 3$ kernel and stride 1.

A unit in the first layer depends on a $3 \times 3$ region of the original image.

A unit in the second layer depends on a $3 \times 3$ region of the first layer. Those first-layer units have overlapping receptive fields.

Together, they cover a $5 \times 5$ region of the original image.

A third such layer gives a $7 \times 7$ receptive field.

| Layer  | Kernel size  | Receptive field |
| ------ | ------------ | --------------- |
| Input  | —            | $1 \times 1$    |
| Conv 1 | $3 \times 3$ | $3 \times 3$    |
| Conv 2 | $3 \times 3$ | $5 \times 5$    |
| Conv 3 | $3 \times 3$ | $7 \times 7$    |

This assumes stride 1 and dilation 1 throughout.

The network can therefore combine local features into representations that depend on progressively larger regions.

### **Calculating receptive fields**

For a sequential network with dilation 1, track two quantities:

- $r$: the receptive field size.
- $j$: the jump, or spacing between adjacent output positions measured in original input pixels.

At the input:

$$
r_0 = 1,\qquad j_0 = 1
$$

For each convolution or pooling layer:

$$
r_l = r\_{l-1} + (K_l-1)j\_{l-1}
$$

$$
j_l = j\_{l-1}S_l
$$

Here, $K_l$ is the kernel size and $S_l$ is the stride of layer $l$.

Apply these equations separately along each spatial dimension when kernels or strides differ by dimension.

### **Worked example with pooling**

Consider:

${"\`\`\`"}text
Conv 3×3, stride 1
&#x20;       ↓
MaxPool 2×2, stride 2
&#x20;       ↓
Conv 3×3, stride 1
${"\`\`\`"}

| Stage       | Receptive field $r$ | Jump $j$ |
| ----------- | ------------------- | -------- |
| Input       | 1                   | 1        |
| Conv 3×3    | 3                   | 1        |
| MaxPool 2×2 | 4                   | 2        |
| Conv 3×3    | 8                   | 2        |

For the last convolution:

$$
r = 4 + (3-1)\times 2 = 8
$$

Each output unit can depend on an $8 \times 8$ region of the original input, subject to boundary effects.

The jump matters because after downsampling, neighboring feature-map positions correspond to more widely spaced positions in the original image.

### **Theoretical vs. effective receptive field**

The theoretical receptive field describes which input positions could influence an output.

The effective receptive field describes how strongly different positions actually influence it. In a trained network, some parts of the theoretical region may contribute much more than others.

A large theoretical receptive field does not guarantee that the network uses all of that context equally.

## **9. Flattening and classification**

Convolutional layers produce spatial feature tensors. A traditional dense classification head expects a vector for each example.

**Flattening** reshapes the feature tensor into a one-dimensional vector without changing its values.

For example:

$$
7 \times 7 \times 64 = 3{,}136
$$

A feature tensor of shape $(7, 7, 64)$ becomes a vector of length 3,136.

Flattening does not learn weights, detect new features, or discard values. It only changes how the values are arranged.

The batch dimension is normally preserved:

$$
(32, 7, 7, 64)
\rightarrow
(32, 3136)
$$

### **Why flattening can be expensive**

Suppose a dense layer connects those 3,136 values to 128 units.

Its parameter count is:

$$
3136 \times 128 + 128 = 401{,}536
$$

A global average pooling layer would instead produce 64 values. Connecting those to 128 units requires:

$$
64 \times 128 + 128 = 8{,}320
$$

The global average pooling version is much smaller, but it discards the explicit spatial arrangement of the final feature maps.

| Flattening                                  | Global average pooling                |
| ------------------------------------------- | ------------------------------------- |
| Preserves every feature-map value           | Averages each channel                 |
| Output length depends on spatial size       | Output length equals channel count    |
| Can support position-specific dense weights | Reduces explicit position information |
| Can lead to a large dense head              | Usually produces a compact head       |

### **From features to predictions**

For a three-class classifier, the final layer might produce three scores:

$$
z = [2.0,\ 1.0,\ 0.0]
$$

These raw scores are called **logits**.

Softmax converts them into nonnegative values that sum to 1:

$$
p_i =
\frac{e^{z_i}}{\sum_j e^{z_j}}
$$

For the example above, the approximate output is:

$$
[0.665,\ 0.245,\ 0.090]
$$

The predicted class is the one with the highest score. These values are model-estimated probabilities, not a guarantee that the model is correct or well calibrated.

## **10. Putting together a CNN architecture**

A CNN classifier commonly contains two conceptual parts:

1. A **feature extractor**, which transforms pixels into learned representations.
2. A **classification head**, which converts those representations into class scores.

Consider a handwritten digit classifier for MNIST. Each input is a $28 \times 28$ grayscale image, and the output is one of ten classes, from 0 to 9.

### **Example architecture**

${"```"}text
Input: 28×28×1
       ↓
Conv2D: 32 filters, 3×3, same padding
       ↓
ReLU
       ↓
MaxPool: 2×2, stride 2
       ↓
Conv2D: 64 filters, 3×3, same padding
       ↓
ReLU
       ↓
MaxPool: 2×2, stride 2
       ↓
Flatten
       ↓
Dense: 128 units, ReLU
       ↓
Dense: 10 units, Softmax
${"```"}

### **Track the tensor shapes**

Assume channels-last format and convolution stride 1.

| Layer              | Output shape per image   | Trainable parameters |
| ------------------ | ------------------------ | -------------------- |
| Input              | $28 \times 28 \times 1$  | 0                    |
| Conv2D, 32 filters | $28 \times 28 \times 32$ | 320                  |
| ReLU               | $28 \times 28 \times 32$ | 0                    |
| Max pooling        | $14 \times 14 \times 32$ | 0                    |
| Conv2D, 64 filters | $14 \times 14 \times 64$ | 18,496               |
| ReLU               | $14 \times 14 \times 64$ | 0                    |
| Max pooling        | $7 \times 7 \times 64$   | 0                    |
| Flatten            | 3,136                    | 0                    |
| Dense              | 128                      | 401,536              |
| Dense              | 10                       | 1,290                |

Total trainable parameters:

$$
320 + 18{,}496 + 401{,}536 + 1{,}290
= 421{,}642
$$

Most parameters in this particular architecture are in the first dense layer. That is one reason modern classifiers often use global average pooling instead of flattening followed by a large dense layer.

### **Why this architecture makes sense**

The first convolution learns local patterns from grayscale pixels. Pooling reduces the spatial size. The second convolution combines the first layer's features into more complex patterns.

The final layers combine the learned representation into evidence for each digit class.

The model learns all of these weights together during training.

## **11. Practical implementation: MNIST CNN**

The following example uses TensorFlow and Keras. It can be run in Google Colab with TensorFlow installed and an internet connection for the initial dataset download.

### **Step 1: Load and prepare the data**

${FENCE}python
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models

tf.keras.utils.set_random_seed(42)

(x_train, y_train), (x_test, y_test) = (
    tf.keras.datasets.mnist.load_data()
)

# Convert pixel values from 0–255 to 0–1.
x_train = x_train.astype("float32") / 255.0
x_test = x_test.astype("float32") / 255.0

# Add the grayscale channel dimension.
x_train = np.expand_dims(x_train, axis=-1)
x_test = np.expand_dims(x_test, axis=-1)

print("Training images:", x_train.shape)
print("Test images:", x_test.shape)

${FENCE}

MNIST contains 60,000 training images and 10,000 test images.

After adding the channel dimension, the shapes are:

${"\`\`\`"}text
Training images: (60000, 28, 28, 1)
Test images:     (10000, 28, 28, 1)
${"\`\`\`"}

Dividing by 255 scales the original 8-bit pixel values to the range 0 to 1. Consistent scaling can make optimization easier.

The extra dimension is necessary because a 2D convolution expects a channel dimension even when the image is grayscale.

### **Step 2: Build the model**


${"```"}python
model = models.Sequential([
    layers.Input(shape=(28, 28, 1)),

    layers.Conv2D(
        32, (3, 3),
        padding="same",
        activation="relu"
    ),
    layers.MaxPooling2D(pool_size=(2, 2)),

    layers.Conv2D(
        64, (3, 3),
        padding="same",
        activation="relu"
    ),
    layers.MaxPooling2D(pool_size=(2, 2)),

    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dense(10, activation="softmax")
])

model.summary()
${"```"}


Keras applies the activation after the convolution and bias addition. Max pooling uses a stride equal to the pool size by default.

Compare the shapes in the model summary with the architecture table above.

### **Step 3: Compile and train**

${"```"}python
model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

history = model.fit(
    x_train,
    y_train,
    epochs=5,
    batch_size=32,
    validation_split=0.1
)
${"```"}

The labels are integers from 0 to 9. Sparse categorical cross-entropy is appropriate for integer class labels when the model outputs a probability for each class.

An **epoch** is one pass through the training examples used for optimization. A **batch** is the subset processed before a parameter update.

The validation split is used to monitor performance during development. The test set should remain separate until the model and training choices are finalized.

### **Step 4: Evaluate on the test set**

${"```"}python
test_loss, test_accuracy = model.evaluate(
    x_test, y_test, verbose=0
)

print(f"Test loss: {test_loss:.4f}")
print(f"Test accuracy: {test_accuracy:.2%}")
${"```"}

The exact result depends on training conditions, software versions, and randomness. Evaluate the actual model rather than assuming a fixed accuracy.

### **Step 5: Predict a single image**

${"```"}python
image = x_test[0:1]

probabilities = model.predict(image, verbose=0)[0]
predicted_digit = int(np.argmax(probabilities))

print("Predicted digit:", predicted_digit)
print("Actual digit:", int(y_test[0]))
print("Highest score:", float(probabilities.max()))
${"```"}

The slice keeps the batch dimension. The model receives a tensor of shape $(1, 28, 28, 1)$ rather than a single unbatched image.

### **Experiment: Inspect a feature map**

To see how a trained layer transforms an image, create a model whose output is the first convolutional layer's output.

${"```"}python
import matplotlib.pyplot as plt

feature_extractor = tf.keras.Model(
    inputs=model.inputs,
    outputs=model.layers[0].output
)

features = feature_extractor.predict(
    x_test[0:1], verbose=0
)

print("Feature tensor shape:", features.shape)

plt.imshow(features[0, :, :, 0], cmap="viridis")
plt.title("First convolution: channel 0")
plt.colorbar()
plt.show()
${"```"}

The expected feature tensor shape is $(1, 28, 28, 32)$.

Try displaying several channels. Some may respond to different parts of the digit, while others may be weak or difficult to interpret.

## **12. Data augmentation**

Imagine training a digit classifier using only perfectly centered, upright images. It may perform well on similar images but struggle when a person writes a digit at a slight angle.

**Data augmentation** creates modified training examples using transformations that should preserve the correct label.

The goal is to expose the model to realistic variation so it learns the underlying task rather than memorizing incidental details.

### **Common transformations**

| Transformation        | What it simulates               |
| --------------------- | ------------------------------- |
| Small rotation        | A tilted object or camera       |
| Translation           | An object appearing elsewhere   |
| Zoom or crop          | Different framing or distance   |
| Horizontal flip       | A mirrored view, when valid     |
| Brightness adjustment | Different lighting conditions   |
| Mild noise            | Sensor or acquisition variation |

The important phrase is *when valid*.

A horizontal flip can be useful for many natural-object images, but it can change the meaning of text, digits, directional signs, or medical images with important left-right distinctions.

### **Why augmentation can improve generalization**

A model trained on a small dataset may learn accidental correlations. For example, it might associate a particular background with a class because most training images of that class share the same background.

Appropriate augmentation can make some of these accidental cues less reliable, encouraging the model to use more stable features.

Augmentation does not create genuinely new objects or guarantee robustness to every possible change. It should reflect variation that is plausible in the intended application.

### **Online vs. offline augmentation**

**Offline augmentation** saves transformed copies of images before training.

**Online augmentation** applies random transformations as images are processed during training. The same original image may appear differently in different epochs.

Online augmentation is convenient because it avoids storing every transformed copy.

### **Keras example**

For a natural-image classifier, a modest augmentation pipeline might look like this:

${"```"}python
augmentation = tf.keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.05),
    layers.RandomZoom(0.1)
], name="augmentation")
${"```"}

In Keras, the rotation factor is a fraction of a full turn, so 0.05 corresponds to up to approximately 18 degrees in either direction.

Place the augmentation pipeline near the input of the model, or apply it in the training data pipeline.

Random augmentation layers are normally active during training and inactive during ordinary inference.

### **Avoiding data leakage**

Split the original data into training, validation, and test sets before creating augmented copies.

If an original image appears in the training set and a slightly rotated copy appears in the test set, the test result can be misleadingly high.

For datasets with multiple images of the same person, object, or recording session, it may also be necessary to split by that underlying group.

Validation and test preprocessing should be consistent and generally deterministic. They should not receive random training augmentation during standard evaluation.

## **13. Transfer learning**

Training a large CNN from scratch can require substantial data and computation.

But many image tasks share useful visual patterns. A model trained on a large image dataset may already have learned representations of edges, textures, shapes, and object parts that help with a new task.

**Transfer learning** reuses knowledge from a previously trained model to solve another task.

### **A practical analogy**

Suppose a person has learned to recognize many everyday objects. They do not need to relearn how to perceive edges and shapes when they begin identifying different species of flowers.

A pretrained CNN can similarly provide useful visual representations for a new task.

The transfer is not always beneficial. It depends on how relevant the source data and learned features are to the target task.

### **Feature extraction**

In feature extraction, the pretrained network acts as a fixed feature generator.

A common workflow is:

1. Load a pretrained model.
2. Remove its original classification head.
3. Freeze the pretrained layers.
4. Add a new head for the target classes.
5. Train only the new head.

For example, a model pretrained on ImageNet may be adapted to classify flower images into five categories.

The pretrained backbone converts the image into features. The new head learns how those features relate to the five target labels.

### **Frozen vs. trainable layers**

A frozen layer's weights are not updated by the optimizer during training.

A trainable layer's weights can be updated using gradients.

Freezing most of a pretrained model can reduce training cost and help preserve useful representations, especially when the target dataset is small.

### **Transfer learning with MobileNetV2**

This example assumes RGB images organized into class subdirectories:

${"```"}text
dataset/
    train/
        class_a/
        class_b/
        class_c/
    validation/
        class_a/
        class_b/
        class_c/
    test/
        class_a/
        class_b/
        class_c/
${"```"}

Use separate, appropriately split datasets. The example requires access to the pretrained ImageNet weights on the first run.

${"```"}python
import tensorflow as tf
from tensorflow.keras import layers

image_size = (224, 224)
batch_size = 32

train_ds = tf.keras.utils.image_dataset_from_directory(
    "dataset/train",
    image_size=image_size,
    batch_size=batch_size,
    label_mode="int",
    shuffle=True,
    seed=42
)

class_names = train_ds.class_names
num_classes = len(class_names)

val_ds = tf.keras.utils.image_dataset_from_directory(
    "dataset/validation",
    class_names=class_names,
    image_size=image_size,
    batch_size=batch_size,
    label_mode="int",
    shuffle=False
)

test_ds = tf.keras.utils.image_dataset_from_directory(
    "dataset/test",
    class_names=class_names,
    image_size=image_size,
    batch_size=batch_size,
    label_mode="int",
    shuffle=False
)

train_ds = train_ds.prefetch(tf.data.AUTOTUNE)
val_ds = val_ds.prefetch(tf.data.AUTOTUNE)
test_ds = test_ds.prefetch(tf.data.AUTOTUNE)
${"```"}

The datasets use the same class ordering. Images are loaded with pixel values in the range 0 to 255.

### **Build the feature extractor**

${"```"}python
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

augmentation = tf.keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.05),
    layers.RandomZoom(0.1)
])

inputs = tf.keras.Input(shape=(224, 224, 3))

x = augmentation(inputs)

# MobileNetV2 preprocessing maps 0–255 to -1–1.
x = tf.keras.applications.mobilenet_v2.preprocess_input(x)

# Keep the backbone's batch normalization in inference mode.
x = base_model(x, training=False)

x = layers.GlobalAveragePooling2D()(x)
x = layers.Dropout(0.2)(x)

outputs = layers.Dense(
    num_classes,
    activation="softmax"
)(x)

transfer_model = tf.keras.Model(inputs, outputs)

transfer_model.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.001
    ),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

transfer_history = transfer_model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=5
)
${"```"}

The original ImageNet classification head is excluded with the include_top setting. Global average pooling and a new dense layer form the target task's classification head.

The preprocessing must match the pretrained model. MobileNetV2's preprocessing expects values on the 0–255 scale and maps them to the range -1 to 1. Do not first divide these images by 255 unless you also adjust the preprocessing accordingly.

### **Why use dropout?**

Dropout randomly sets a fraction of its input activations to zero during training.

It can reduce reliance on particular features and help limit overfitting. During ordinary inference, dropout is disabled.

## **14. Fine-tuning**

Feature extraction keeps the pretrained backbone fixed. **Fine-tuning** allows some or all of its weights to change for the new task.

This is useful when the pretrained representation is helpful but does not fully capture the details of the target dataset.

For example, a model pretrained on everyday photographs may recognize general shapes and textures, but a classifier for industrial surface defects may benefit from adapting deeper features to scratches, dents, or material patterns.

### **A two-stage training strategy**

**Stage 1: Train the new head.**

Freeze the pretrained backbone and train the randomly initialized classification head.

This gives the head a chance to learn a useful mapping before gradients are allowed to modify the pretrained weights.

**Stage 2: Unfreeze selected layers.**

Unfreeze some deeper layers of the backbone and continue training with a smaller learning rate.

Earlier layers are often kept frozen because their features may be broadly useful. However, the best number of layers to unfreeze depends on the task, dataset size, and similarity to the pretraining data.

### **Why use a smaller learning rate?**

Pretrained weights already encode useful patterns.

A large update can disrupt those patterns before the model adapts to the new task. A smaller learning rate allows more gradual changes.

Fine-tuning can still overfit or reduce performance. Monitor validation metrics rather than assuming that unfreezing more layers is always better.

### **Fine-tuning the MobileNetV2 example**

Continue from the trained transfer-learning model above.

${"```"}python
# Enable training for the backbone.
base_model.trainable = True

# Freeze all but the last 30 layers.
for layer in base_model.layers[:-30]:
    layer.trainable = False

# Keep batch normalization layers frozen.
for layer in base_model.layers:
    if isinstance(layer, tf.keras.layers.BatchNormalization):
        layer.trainable = False

# Recompile after changing trainable settings.
transfer_model.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.00001
    ),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

fine_tune_history = transfer_model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=5
)
${"```"}

The earlier model construction calls the backbone with training set to false. This keeps batch normalization in inference mode while allowing gradients to update the unfrozen trainable weights.

The number of unfrozen layers, learning rate, and epoch count are starting points, not universal settings.

After choosing the final model using validation performance, evaluate it on the held-out test set:

${"```"}python
loss, accuracy = transfer_model.evaluate(
    test_ds, verbose=0
)

print(f"Test accuracy: {accuracy:.2%}")
${"```"}

### **Feature extraction vs. fine-tuning**

| Property                               | Feature extraction  | Fine-tuning                  |
| -------------------------------------- | ------------------- | ---------------------------- |
| Pretrained backbone                    | Frozen              | Partially or fully trainable |
| New head                               | Trainable           | Trainable                    |
| Training cost                          | Usually lower       | Usually higher               |
| Risk of disrupting pretrained features | Lower               | Higher                       |
| Adaptation to target domain            | Limited to the head | Can modify learned features  |

A sensible starting point is to train a frozen-backbone baseline, then test whether fine-tuning improves validation performance.

## **15. Choosing the right approach**

Different computer vision problems require different outputs.

| Task               | Desired output                    | Example                      |
| ------------------ | --------------------------------- | ---------------------------- |
| Classification     | One or more image-level labels    | Identify a flower species    |
| Object detection   | Object classes and bounding boxes | Locate vehicles              |
| Segmentation       | A label or mask for each pixel    | Outline a road               |
| Feature extraction | A learned representation          | Find visually similar images |

The convolutional concepts in this lesson apply across these tasks, but the architecture and output head must match the problem.

### **Example: Manufacturing defect detection**

Suppose a factory wants to identify whether a product has a visible surface defect.

A practical starting workflow is:

1. Collect representative images of normal and defective products.
2. Split the data by product or production batch where appropriate.
3. Resize images while preserving the details needed to see defects.
4. Train a classifier using a pretrained backbone.
5. Apply realistic augmentation, such as modest lighting changes.
6. Fine-tune selected layers if validation results justify it.
7. Evaluate on held-out products and inspect false positives and false negatives.

If defects occupy only a few pixels, aggressive resizing or pooling may remove the evidence. A higher-resolution model, image patches, or a detection or segmentation approach may be more suitable.

### **Common training problems**

| Observation                                             | Possible explanation                                 | What to investigate                                  |
| ------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| Training accuracy rises but validation accuracy falls   | Overfitting                                          | Augmentation, regularization, data quality           |
| Both training and validation accuracy are low           | Underfitting or optimization problems                | Model capacity, preprocessing, learning rate         |
| Validation is strong but real-world performance is poor | Distribution shift or leakage                        | Data splits and deployment conditions                |
| Fine-tuning reduces validation accuracy                 | Learning rate too high or unsuitable layers unfrozen | Restore the baseline and adjust the fine-tuning plan |
| Predictions are confidently wrong                       | Miscalibration or unfamiliar inputs                  | Error analysis and representative evaluation data    |

These observations suggest investigations, not definitive diagnoses.

## **16. Common misconceptions**

### **A filter is a single number**

A filter contains many weights. In standard convolution, it spans the spatial kernel and all input channels.

### **More filters always mean a better model**

More filters increase representational capacity, but also increase computation and may increase overfitting. The useful number depends on the task and data.

### **Pooling learns which pixels are important**

Standard max and average pooling use fixed operations. The preceding convolutional layers learn the feature responses that pooling summarizes.

### **Convolution makes a model completely translation invariant**

Convolution with stride 1 is translation equivariant under appropriate boundary conditions: shifting the input shifts the feature responses.

Pooling and classification heads can provide some tolerance to shifts, but complete translation invariance is not guaranteed.

### **Flattening reduces the number of values**

Flattening only reshapes a tensor. Pooling can reduce the number of values; flattening does not.

### **Fine-tuning means training only the new output layer**

Training only the new head is feature extraction. Fine-tuning involves updating at least some pretrained weights.

### **More augmentation is always better**

Transformations that change the correct label or create unrealistic examples can harm training. Augmentation should reflect the intended task.

## **17. Knowledge check**

Try solving these questions before reading the answers.

### **Question 1: Image tensor shape**

A batch contains 16 RGB images, each $64 \times 64$ pixels. What is the NHWC shape?

**Answer:**

$$
(16, 64, 64, 3)
$$

The dimensions represent batch size, height, width, and channels.

### **Question 2: Convolution output size**

An input has spatial size $32 \times 32$. A convolution uses a $5 \times 5$ kernel, stride 1, and no padding. What is the output size?

**Answer:**

$$
O = \left\lfloor \frac{32-5}{1} \right\rfloor + 1 = 28
$$

The output spatial size is $28 \times 28$.

### **Question 3: Number of parameters**

A standard convolutional layer receives 16 input channels and uses 32 filters of size $3 \times 3$, with one bias per filter. How many trainable parameters does it have?

**Answer:**

$$
(3 \times 3 \times 16 + 1)\times 32
= 4{,}640
$$

Each filter has 144 weights and one bias.

### **Question 4: Max pooling**

Apply $2 \times 2$ max pooling with stride 2:

$$
\begin{bmatrix}
1 & 5 & 2 & 3 \\
4 & 2 & 8 & 1 \\
6 & 3 & 4 & 7 \\
2 & 9 & 5 & 0
\end{bmatrix}
$$

**Answer:**

$$
\begin{bmatrix}
5 & 8 \\
9 & 7
\end{bmatrix}
$$

Each output value is the largest value in its corresponding window.

### **Question 5: Receptive field**

Three consecutive convolutional layers each use a $3 \times 3$ kernel, stride 1, and dilation 1. What is the theoretical receptive field of an output unit in the third layer?

**Answer:**

The receptive field grows from 1 to 3, then 5, then 7.

The result is $7 \times 7$.

### **Question 6: Flattening**

A feature tensor has shape $(8, 8, 128)$ per image. What is the length of its flattened vector?

**Answer:**

$$
8 \times 8 \times 128 = 8{,}192
$$

Flattening preserves all 8,192 values.

### **Question 7: Transfer learning**

You have a small dataset of natural images and a pretrained image classifier. Why might you train a new head before unfreezing the backbone?

**Answer:**

The new head starts with untrained weights. Training it first allows it to learn a useful mapping from existing features to the target classes before those pretrained features are modified.

### **Question 8: Augmentation**

Why might horizontal flipping be inappropriate for a dataset of written characters?

**Answer:**

A mirrored character may have a different meaning or may no longer be a valid character. The transformation would then introduce incorrectly labeled training examples.

## **18. Final mental model**

A CNN is a sequence of learned transformations that turns raw pixels into task-relevant representations.

${"```"}text
Image tensor
    ↓
Convolution: detect local patterns
    ↓
Activation: introduce nonlinearity
    ↓
Pooling or strided convolution: reduce spatial size
    ↓
Deeper layers: combine features and expand context
    ↓
Flattening or global average pooling
    ↓
Task-specific output head
    ↓
Prediction
${"```"}

The most important relationships to remember are:

- **Channels** describe the depth of an input or learned representation.
- **Filters** use shared weights to produce feature maps.
- **Stride and padding** determine where the filter is applied and how large the output becomes.
- **Pooling** summarizes local responses, often reducing spatial resolution.
- **Receptive fields** describe how much of the original input can influence a deeper output.
- **Flattening and global average pooling** convert spatial features into vectors in different ways.
- **Data augmentation** exposes the model to realistic, label-preserving variation.
- **Transfer learning** reuses pretrained representations.
- **Fine-tuning** adapts pretrained weights to the target task.

To understand a CNN architecture independently, trace the tensor shape through every layer, calculate its trainable parameters, and ask what information each operation preserves, transforms, or discards.\
\ `;


export default function Cnn() {
    return (
        <div className="bg-black text-white min-h-screen w-full">
            <MarkdownRenderer content={testMarkdown} />
        </div>
    );
}

