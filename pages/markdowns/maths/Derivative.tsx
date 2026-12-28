
import React from "react";
import MarkdownRenderer from "../../../src/components/MarkdownRenderer";

const testMarkdown = String.raw`
## 1. First, what is a function?

Imagine we have this function:

$$
f(x) = x^2
$$

A function is basically a machine.

- You give it an input $x$.
- It performs some calculation.
- It gives you an output $y$.

For example:

| Input (x) | Output (y = x²) |
|---:|---:|
| 1 | 1 |
| 2 | 4 |
| 3 | 9 |
| 4 | 16 |

As $x$ increases, the output increases.

But here's the interesting question:

**How fast is the function increasing at a particular point?**

That's where derivatives come in.

---

## 2. What does pumping the function with h mean?

Let's say we want to understand the slope at $x = 2$.

Our function is:

$$
f(x) = x^2
$$

At $x = 2$:

$$
f(2) = 4
$$

Now, let's add a tiny amount called $h$ to $x$.

Instead of looking at $x = 2$, we look at:

$$
x = 2 + h
$$

Our function becomes:

$$
f(2+h) = (2+h)^2
$$

Why do we do this?

Because now we have TWO points:

- First point: $(2,4)$
- Second point: $(2+h,(2+h)^2)$

We can calculate the slope between them!

---

## 3. Let's calculate that slope

Remember the formula for slope?

$$
\text{Slope} = \frac{\text{Change in Y}}{\text{Change in X}}
$$

So:

$$
\text{Slope} =
\frac{f(2+h)-f(2)}{(2+h)-2}
$$

Simplifying:

$$
= \frac{(2+h)^2-4}{h}
$$

Expand the square:

$$
= \frac{4+4h+h^2-4}{h}
$$

Cancel things:

$$
= \frac{4h+h^2}{h}
$$

Finally:

$$
\boxed{4+h}
$$

Look what happened!

Our slope depends on how big $h$ is.

---

## 4. Now comes the magic: make h smaller and smaller

As $h$ approaches zero, the second point gets closer and closer to the first point.

Let's see what happens:

| h | Slope (4 + h) |
|---:|---:|
| 2 | 6 |
| 1 | 5 |
| 0.1 | 4.1 |
| 0.01 | 4.01 |
| 0.001 | 4.001 |

Notice something?

As $h$ approaches zero, the slope approaches 4.

This means the derivative at $x = 2$ is:

$$
\boxed{f'(2) = 4}
$$

The general mathematical formula is:

$$
\boxed{
f'(x) = \lim_{h \to 0}
\frac{f(x+h)-f(x)}{h}
}
$$

This is called the **definition of a derivative**.

### Why is this important?

We are calculating the slope between two different points.

But as $h$ gets smaller and smaller, those two points get closer together.

Eventually, the slope approaches the slope of the curve at one specific point.

That's what we call the **instantaneous rate of change**.

---

## 5. What does the derivative actually tell us?

Think of it like this:

- **Positive derivative:** The function is going upward.
- **Negative derivative:** The function is going downward.
- **Zero derivative:** The graph is momentarily flat.

The size of the derivative tells us how steep the graph is.

| Derivative | Meaning |
|---|---|
| +10 | Increasing steeply |
| +2 | Increasing |
| 0 | Flat |
| -2 | Decreasing |
| -10 | Decreasing steeply |

For example:

If the derivative is $+10$, the function is increasing rapidly.

If the derivative is $-10$, the function is decreasing rapidly.

If the derivative is $0$, the graph has a horizontal tangent at that point.

---

## 6. The BIG idea to remember

Andrej's explanation is essentially this:

1. Take a function.
2. Choose a point on that function.
3. Move a tiny distance $h$ from that point.
4. Calculate the slope between the two points.
5. Keep making $h$ smaller.
6. The slope approaches the derivative, which tells you the instantaneous rate of change.

**One important distinction:**

We don't actually put $h = 0$ in the division, because that would mean dividing by zero.

Instead, we see what the slope approaches as $h$ gets closer and closer to zero.

That's the central idea behind derivatives!

---

**Remember: A derivative tells you how fast something is changing at a particular point.**
`;

export default function Derivative() {
    return (
        <div className="bg-black text-white min-h-screen w-full">
            <MarkdownRenderer content={testMarkdown} />
        </div>
    );
}
