---
title: "ML Week 1: Solutions to the End-of-Lecture Questions"
course: CSE 815 Machine Learning
sources:
  - W01_Part1.pdf (slides 19 to 21)
  - W01_Part2.pdf (slides 17 to 20)
tags:
  - machine-learning
  - week-1
  - lecture-questions
---

# ML Week 1: Solved Lecture Questions

**Scope:** every descriptive and design question at the end of Week 1 Part 1 and Part 2.
**Numeric questions** (Part 1 D/5, Part 2 D/7) show every calculation line, with the formula used.

---

## Part 1: Introduction, Linear Regression, Cost

### P1 Descriptive 1. Mitchell's definition, and T, P, E for Bangla digit detection

**Mitchell's definition:** A computer program is said to learn from experience **E** with respect to a class of tasks **T** and performance measure **P**, if its performance at tasks in T, as measured by P, improves with E.

**For Bangla handwritten digit detection:**
- **T (task):** read a handwritten Bangla digit image and output its digit (0 to 9).
- **P (performance):** fraction of test images classified correctly (accuracy).
- **E (experience):** a set of handwritten digit images, each with its correct digit label (training data).

---

### P1 Descriptive 2. Supervised vs unsupervised, with agriculture examples

| | Supervised | Unsupervised |
|---|---|---|
| Data | Input $x$ with a known label $y$ | Only $x$, no labels |
| Goal | Learn $f: x \to y$ for new inputs | Find hidden structure |

- **Supervised example (agriculture):** predict rice yield (tonnes per hectare) from rainfall, soil moisture and fertiliser amount, using past farm records with recorded yields. **Justification:** the yield is recorded for each past season, so the label exists.
- **Unsupervised example (agriculture):** group farms into types using soil test values, with no prior labels. **Justification:** no farm is marked in advance with a group name; the algorithm finds groups itself.

---

### P1 Descriptive 3. Regression vs classification; house price vs sale within a month

- **Regression:** the output is a number (continuous). Example: house price in lakh BDT.
- **Classification:** the output is a category (discrete). Example: "sold within a month" (yes or no).
- **Why house price is regression:** price can take any value in a range, and a difference of 1 lakh is meaningful.
- **Why "sells within a month" is classification:** the answer is one of two classes (yes or no). A difference between "yes" and "no" has no numeric meaning.

---

### P1 Descriptive 4. Squared-error cost and the roles of the square, 1/m and 1/2

$$
J(w,b) = \frac{1}{2m} \sum_{i=1}^{m} \left( f_{w,b}(x^{(i)}) - y^{(i)} \right)^2
$$

- **Square:** makes every error positive, so positive and negative errors do not cancel. It also punishes large errors more than small ones.
- **$1/m$:** takes the average error, so the cost does not grow just because there is more data.
- **$1/2$:** cancels the 2 that appears when the derivative of the square is taken (chain rule). It changes the size of $J$, but not the best $w$ and $b$.

---

### P1 Descriptive 5. Closed-form $J(w)$ and the minimising $w$ for $f(x) = wx$

**Data:** $(1,1), (2,2), (3,3)$, so $m = 3$. **Model:** $f(x) = wx$ (so $b = 0$). **Cost:** $J(w) = \frac{1}{2m}\sum (wx^{(i)} - y^{(i)})^2$ (cost formula).

**Step 1: write each residual.**
- $i=1$: $w(1) - 1 = w - 1$
- $i=2$: $w(2) - 2 = 2w - 2$
- $i=3$: $w(3) - 3 = 3w - 3$

**Step 2: square and sum.**

$$
\sum_{i=1}^{3} (wx^{(i)} - y^{(i)})^2 = (w-1)^2 + (2w-2)^2 + (3w-3)^2
$$

**Step 3: factor out $(w-1)^2$.** Since $2w-2 = 2(w-1)$ and $3w-3 = 3(w-1)$:

$$
= (w-1)^2 \left(1 + 4 + 9\right) = 14\,(w-1)^2
$$

**Step 4: apply the cost formula with $m = 3$ (so $2m = 6$).**

$$
J(w) = \frac{1}{6} \cdot 14\,(w-1)^2 = \frac{7}{3}\,(w-1)^2
$$

**Step 5: find the minimum.** $J(w)$ is a parabola opening upward, so the minimum is where $dJ/dw = 0$.

$$
\frac{dJ}{dw} = \frac{14}{3}(w-1) = 0 \quad\Rightarrow\quad w = 1
$$

**Result:** $w = 1$, and $J(1) = 0$. The minimising line is $f(x) = x$.

**Check:** $J(0) = \frac{7}{3}(1) \approx 2.33$ and $J(0.5) = \frac{7}{3}(0.25) \approx 0.58$, matching the slide.

---

### P1 Descriptive 6. Why the sum of signed errors cannot be the cost

**Argument:** the sum $\sum (\hat{y}^{(i)} - y^{(i)})$ lets positive and negative errors cancel. A bad line can then have a sum of zero, so the cost would not measure fit.

**Two-point counterexample:** data $(1,1)$ and $(2,5)$. Model $f(x) = 3$ (a flat line, $w = 0$, $b = 3$).
- Residual at $x=1$: $3 - 1 = +2$
- Residual at $x=2$: $3 - 5 = -2$
- Signed sum: $(+2) + (-2) = 0$. This suggests a perfect score, but the line misses both points by 2.
- Squared sum: $(+2)^2 + (-2)^2 = 8 > 0$. This correctly shows the line is bad.

---

### P1 Descriptive 7. "Linear regression can only fit straight lines." Evaluate.

**Verdict: false as stated, but partly true for the basic model.**
- **Why it is false:** linear regression is linear in the parameters, not in $x$. The model $f(x) = w_1 x + w_2 x^2 + b$ is still linear regression, and it draws a curve (a parabola). Adding features such as $x^2$ or $\log x$ lets the model fit curves.
- **Why the basic version is limited:** with only one input $x$ and the form $wx + b$, the output is always a straight line. Curves need extra features (feature engineering, Week 2).

---

### P1 Descriptive 8. Two students: $J = 4.2$ (with $\frac{1}{2m}$) and $J = 8.4$ (with $\frac{1}{m}$)

**Answer: they very likely found the same line.**

Let $S = \sum (\hat{y}^{(i)} - y^{(i)})^2$ for their line.
- Student A: $J_A = \frac{1}{2m} S = 4.2$, so $S = 8.4\,m$.
- Student B: $J_B = \frac{1}{m} S = \frac{1}{m} \cdot 8.4\,m = 8.4$.

The two numbers differ by exactly a factor of 2, which is the difference between the two conventions. The line that minimises one cost also minimises the other, because multiplying a cost by a positive constant does not move its lowest point. So they have the same $w$ and $b$.

---

### P1 Design 1. Ward water demand (Chattogram)

| Part | Design |
|---|---|
| **X (inputs)** | day of week; holiday flag; daily maximum temperature; rainfall; number of households in the ward; population growth index; previous day's demand |
| **Y (output)** | daily water demand in litres for the ward (a number) |
| **Paradigm** | supervised regression ($Y$ is continuous) |
| **Performance measure P** | mean absolute percentage error (MAPE) on held-out days; also RMSE |

**Two assumptions:**
1. Past meter readings are accurate and represent normal demand (no long outages).
2. Ward boundaries and the household count stay roughly the same across the test period.

---

### P1 Design 2. Asymmetric cost for delivery times

**Setup:** let $\hat{y}$ be predicted delivery time and $y$ the actual time. Define the error $e = \hat{y} - y$.
- $e < 0$ means the delivery was **late** (actual time longer than predicted).
- $e > 0$ means it was **early**.

**Asymmetric cost:** penalise lateness $a$ times more than earliness $b$, with $a > b$ (for example $a = 10$, $b = 1$):

$$
L(e) = a \cdot \max(0, -e)^2 + b \cdot \max(0, e)^2
$$

**Total cost:** $J = \frac{1}{2m}\sum_{i=1}^{m} L(e^{(i)})$.

**Property preserved:** the cost stays non-negative, and it stays differentiable everywhere, because $\max(0, \cdot)^2$ has a continuous derivative (its slope is zero at $0$). It also stays convex, since each piece is a convex quadratic and their sum is convex. The derivative with respect to $\hat{y}$ is:

$$
\frac{\partial L}{\partial \hat{y}} = -2a\max(0,-e) + 2b\max(0,e)
$$

**Note:** a plain absolute-value penalty with different slopes would break differentiability at $e = 0$.

---

### P1 Design 3. Hospital tool: 97% accuracy with 3% disease

**Why stakeholders should not be satisfied:** if 3% of patients have the disease, a model that always says "healthy" gets 97% accuracy. It finds no sick patients at all. Accuracy hides the missed cases.

**Better evaluation protocol:**
1. **Measures:** report the confusion matrix, sensitivity (recall for the disease class), specificity, precision, F1-score and the ROC-AUC. Sensitivity matters most, because a missed disease is the costly error.
2. **Data split:** use a stratified split, so each part keeps about 3% disease cases. Hold out a separate test set that was never used for tuning. Where possible, test on a different hospital or a later period to check the model travels.
3. **Threshold choice:** choose the decision threshold on a validation set, based on how many missed cases are acceptable.

---

### P1 Design 4. Collecting training data for a Bangla short-answer grader

**Collection procedure:**
- Collect student answers $x^{(i)}$ (text) to a fixed set of questions.
- Get each answer scored $y^{(i)}$ by at least two trained graders, and keep answers where the graders agree. Use a third grader to settle disagreements.

**Two ways the collection could bias the model:**
1. **Sample bias:** answers come only from a few urban or top schools. The model then fails on answers written in other styles or dialects.
2. **Grader bias:** one strict or lenient grader scores most answers, so the model learns that grader's standard. Spelling variants (for example different Bangla spellings of the same word) may also be scored differently by different graders.

---

## Part 2: Gradient Descent

### P2 Descriptive 1. Meaning of a contour plot; spacing

- A **contour plot** of $J(w,b)$ draws curves that join all $(w,b)$ pairs with the same cost, like height lines on a map.
- **Spacing:** where contours are **close together**, $J$ changes quickly, so the slope (gradient) is steep. Where they are **far apart**, the slope is gentle. The innermost ellipse marks the minimum.

---

### P2 Descriptive 2. Update rule, simultaneous update, and a sequential example

**Update rule:**

$$
\begin{aligned}
\text{tmp}_w &:= w - \alpha \frac{\partial J}{\partial w}(w,b) \\
\text{tmp}_b &:= b - \alpha \frac{\partial J}{\partial b}(w,b) \\
w &:= \text{tmp}_w, \quad b := \text{tmp}_b
\end{aligned}
$$

**Why simultaneous:** both gradients must be computed at the same point $(w,b)$. The gradient method assumes one point and one slope per step.

**Sequential example** (data $(1,1),(2,2),(3,3)$, start $w=b=0$, $\alpha = 0.1$):

*Simultaneous (correct):*
- $\partial J/\partial b$ at $(0,0)$: residuals are $(-1,-2,-3)$, so $\frac{1}{3}(-6) = -2$.
- $b := 0 - 0.1(-2) = 0.2$.

*Sequential (wrong):*
- Update $w$ first: $\partial J/\partial w$ at $(0,0)$ is $-4.667$, so $w := 0.4667$.
- Now compute $\partial J/\partial b$ at $(0.4667, 0)$. Residuals are $0.4667x - y = (-0.5333, -1.0667, -1.6)$, so $\frac{1}{3}(-3.2) = -1.0667$.
- $b := 0 - 0.1(-1.0667) = 0.1067$.

Same starting point, same $w$, but $b = 0.2$ (simultaneous) versus $b = 0.1067$ (sequential). The next steps then differ, so the trajectory differs.

---

### P2 Descriptive 3. The sign of $dJ/dw$ moves $w$ toward the minimum

Let $w^*$ be the minimum, so $dJ/dw = 0$ there.
- **If $w > w^*$ (right side):** the curve rises to the right, so $dJ/dw > 0$. Then $w := w - \alpha(\text{positive})$ decreases $w$, moving it left, toward $w^*$.
- **If $w < w^*$ (left side):** the curve falls to the right, so $dJ/dw < 0$. Then $w := w - \alpha(\text{negative})$ increases $w$, moving it right, toward $w^*$.

The minus sign always points the step against the slope, so either side moves toward the minimum.

---

### P2 Descriptive 4. Derive $\partial J/\partial w$ and $\partial J/\partial b$ (chain rule)

Let $u_i = w x^{(i)} + b - y^{(i)}$. Then $J = \frac{1}{2m}\sum_{i} u_i^2$.

**Chain rule** on $u_i^2$: $\frac{\partial}{\partial w}(u_i^2) = 2u_i \frac{\partial u_i}{\partial w}$.

**Partial with respect to $w$:** since $\frac{\partial u_i}{\partial w} = x^{(i)}$,

$$
\frac{\partial J}{\partial w} = \frac{1}{2m}\sum_{i} 2u_i \cdot x^{(i)} = \frac{1}{m}\sum_{i} \left(w x^{(i)} + b - y^{(i)}\right) x^{(i)}
$$

**Partial with respect to $b$:** since $\frac{\partial u_i}{\partial b} = 1$,

$$
\frac{\partial J}{\partial b} = \frac{1}{2m}\sum_{i} 2u_i \cdot 1 = \frac{1}{m}\sum_{i} \left(w x^{(i)} + b - y^{(i)}\right)
$$

The factor 2 from the chain rule cancels the $\frac{1}{2}$ in $J$. This is why the $\frac{1}{2}$ was put there.

---

### P2 Descriptive 5. Behaviour when $\alpha$ is too small or too large

- **$\alpha$ too small:** every step is tiny. $J$ falls steadily, but very slowly, and many iterations are needed.
- **$\alpha$ too large:** each step overshoots the minimum. $J$ may oscillate, or rise and diverge.

**Sketch of $J$ against iteration:**

```
 Too small:  J                          Too large:  J
             |*                                    |  *
             | *                                   |    *      *
             |  *                                  |      *  *
             |   **                                |        ...  (rising)
             |     ****                            |
             |         ***********  (flat)         |
             +-------------------> iter            +-------------------> iter
```

---

### P2 Descriptive 6. Why steps shrink near the minimum with a fixed $\alpha$

The step size is $\alpha \cdot \frac{\partial J}{\partial w}$. Near the minimum the slope $\frac{\partial J}{\partial w}$ tends to zero, because the curve is flat there. Since $\alpha$ is constant, the step shrinks automatically. For linear regression, the slope is proportional to the distance from the minimum, so the steps become smaller as $w$ approaches $w^*$.

---

### P2 Descriptive 7. Two iterations by hand ($f = wx + b$, $w_0 = b_0 = 0$, $\alpha = 0.1$)

**Data:** $(1,1),(2,2),(3,3)$, $m = 3$.

**Formulas used:**
- Residual: $u_i = w x^{(i)} + b - y^{(i)}$
- $\frac{\partial J}{\partial w} = \frac{1}{m}\sum u_i x^{(i)}$ (P2 D4)
- $\frac{\partial J}{\partial b} = \frac{1}{m}\sum u_i$ (P2 D4)
- Update: $w := w - \alpha \frac{\partial J}{\partial w}$, $b := b - \alpha \frac{\partial J}{\partial b}$
- Cost: $J = \frac{1}{2m}\sum u_i^2$

**Iteration 1** (at $w = 0$, $b = 0$):

*Step 1.1: residuals.* $u = (0-1,\; 0-2,\; 0-3) = (-1, -2, -3)$.

*Step 1.2: gradient for $w$.*
$\frac{\partial J}{\partial w} = \frac{1}{3}\left[(-1)(1) + (-2)(2) + (-3)(3)\right] = \frac{1}{3}(-14) = -4.6667$

*Step 1.3: gradient for $b$.*
$\frac{\partial J}{\partial b} = \frac{1}{3}\left[-1 - 2 - 3\right] = \frac{1}{3}(-6) = -2$

*Step 1.4: update (simultaneous).*
$w_1 = 0 - 0.1(-4.6667) = 0.4667$
$b_1 = 0 - 0.1(-2) = 0.2$

*Step 1.5: cost after the update.*
Predictions: $f(1) = 0.4667 + 0.2 = 0.6667$; $f(2) = 0.9333 + 0.2 = 1.1333$; $f(3) = 1.4 + 0.2 = 1.6$.
Residuals: $u = (-0.3333,\; -0.8667,\; -1.4)$.
Squares: $0.1111 + 0.7511 + 1.96 = 2.8222$.
$J_1 = \frac{1}{6}(2.8222) = 0.4704$

**Iteration 2** (at $w = 0.4667$, $b = 0.2$):

*Step 2.1: residuals.* $u = (-0.3333,\; -0.8667,\; -1.4)$ (from Step 1.5).

*Step 2.2: gradient for $w$.*
$\frac{\partial J}{\partial w} = \frac{1}{3}\left[(-0.3333)(1) + (-0.8667)(2) + (-1.4)(3)\right] = \frac{1}{3}(-6.2667) = -2.0889$

*Step 2.3: gradient for $b$.*
$\frac{\partial J}{\partial b} = \frac{1}{3}\left[-0.3333 - 0.8667 - 1.4\right] = \frac{1}{3}(-2.6) = -0.8667$

*Step 2.4: update.*
$w_2 = 0.4667 - 0.1(-2.0889) = 0.6756$
$b_2 = 0.2 - 0.1(-0.8667) = 0.2867$

*Step 2.5: cost after the update.*
Predictions: $f(1) = 0.9622$; $f(2) = 1.6378$; $f(3) = 2.3133$.
Residuals: $u = (-0.0378,\; -0.3622,\; -0.6867)$.
Squares: $0.0014 + 0.1312 + 0.4716 = 0.6042$.
$J_2 = \frac{1}{6}(0.6042) = 0.1007$

**Result:**

| Iteration | $w$ | $b$ | $J$ |
|---|---|---|---|
| 0 | 0 | 0 | 2.3333 |
| 1 | 0.4667 | 0.2000 | 0.4704 |
| 2 | 0.6756 | 0.2867 | 0.1007 |

The cost falls at every step, as expected for a small $\alpha$.

---

### P2 Descriptive 8. Why linear regression is guaranteed a global optimum, but a neural network is not

- **Linear regression with squared error:** $J$ is **convex**. It has one bowl, so every local minimum is the global minimum. Gradient descent with a suitable $\alpha$ always reaches it.
- **Neural network:** the activation functions and the layers make $J$ **non-convex**. It can have many local minima, flat regions and saddle points. Gradient descent may stop in a poor local minimum, depending on the starting weights.

---

### P2 Design 1. Learning-rate schedule for 200 districts, run overnight

**Procedure (per district, no human watching):**
1. **Scale the features** first (for example, z-score), so one $\alpha$ fits all.
2. **Trial run:** for each $\alpha$ in $\{0.001, 0.003, 0.01, 0.03, 0.1, 0.3\}$, run 50 iterations of gradient descent.
3. **Decision rule:** keep the largest $\alpha$ for which $J$ decreases on every one of the 50 iterations, and that has no NaN or overflow. Then run the full training with it.
4. **Divergence detection:** if $J$ rises for 3 iterations in a row, or any value is NaN or infinite, stop the run, halve $\alpha$, and restart from the initial weights.

**Quantities to log:** $\alpha$ tried; $J$ every 10 iterations; the number of iterations to converge; the final $w$ and $b$; a divergence flag; runtime.

**Failure case not handled:** the trial run uses only 50 iterations. An $\alpha$ that is stable early can still diverge later, when the weights grow large. The design also does not handle a district whose data is badly scaled in a way the z-score does not fix (for example, a feature with extreme outliers).

---

### P2 Design 2. Scale-invariant stopping criterion

**Proposed criterion:** stop when the relative change in cost is small:

$$
\frac{|J_t - J_{t-1}|}{J_{t-1} + \varepsilon} < \text{tol}, \qquad \text{for example } \text{tol} = 10^{-4},\; \varepsilon = 10^{-12}
$$

**Why it is scale-invariant:** if prices are multiplied by a constant $c$ (taka to lakh taka), then $y$ scales by $c$, the residuals scale by $c$, and $J$ scales by $c^2$. The numerator $|J_t - J_{t-1}|$ also scales by $c^2$, so the ratio is unchanged. The stopping point stays the same whatever the currency unit.

**Contrast with $|\Delta J| < 10^{-3}$:** the absolute threshold $10^{-3}$ is tied to the unit. If prices are in taka, $J$ can be around $10^{10}$, so the change per step is far above $10^{-3}$ until very late, and the test may never trigger. If prices are in lakh, $J$ is tiny, so the test triggers too early, before the model has converged.

---

### P2 Design 3. Three unit tests for a buggy `compute_gradient`

Use a function that returns $(\partial J/\partial w,\ \partial J/\partial b)$ and the cost formula $J = \frac{1}{2m}\sum u_i^2$.

**Test 1: perfect fit gives zero gradient.**
- Data: $(x,y) = (1,3), (2,5)$ (so $y = 2x + 1$). Parameters $w = 2$, $b = 1$.
- Residuals: $u = (2\cdot1+1-3,\; 2\cdot2+1-5) = (0, 0)$.
- **Expected:** $(\partial J/\partial w, \partial J/\partial b) = (0, 0)$.
- **Catches:** sign errors and wrong use of $y$ or $x$ (any mistake in the residual shows up as a nonzero gradient here).

**Test 2: a single example with hand-computed gradient.**
- Data: $(x,y) = (2, 1)$, $m = 1$. Parameters $w = 0$, $b = 0$.
- Residual: $u = 0 \cdot 2 + 0 - 1 = -1$.
- $\partial J/\partial w = (1)(-1)(2) = -2$; $\partial J/\partial b = (1)(-1) = -1$.
- **Expected:** $(-2, -1)$.
- **Catches:** a missing $x^{(i)}$ factor in the $w$-gradient, or a missing or wrong sign.

**Test 3: finite-difference check.**
- Data: $(1,1), (2,2)$, so $m = 2$. Parameters $w = 0$, $b = 0$.
- Analytic: residuals $u = (-1, -2)$. $\partial J/\partial w = \frac{1}{2}[(-1)(1) + (-2)(2)] = -2.5$. $\partial J/\partial b = \frac{1}{2}(-3) = -1.5$.
- Numeric: compute $J(w+h, b) - J(w-h, b)$ over $2h$ with $h = 10^{-6}$. It should match $-2.5$ to about $10^{-5}$. Repeat for $b$ (expected $-1.5$).
- **Catches:** factor-of-2 errors, using a sum where the mean is needed (the $\frac{1}{m}$ factor), and mistakes in the chain rule.

---

### P2 Design 4. Reducing the per-iteration cost when $m = 10^8$

**Proposal: mini-batch (or stochastic) gradient descent.** At each step, use a random batch of $B$ examples (for example $B = 1000$) instead of all $10^8$.

- **Cost per step:** drops from $O(m)$ to $O(B)$. With $B = 1000$, each step is about $10^5$ times cheaper.
- **Trade-off in convergence:**
  - The gradient is noisy, so $J$ does not fall smoothly on each step; it jitters around the minimum.
  - Convergence to the exact minimum needs a decaying $\alpha$ (for example $\alpha_t = \alpha_0 / (1 + t)$), otherwise the weights hover near the minimum.
  - More steps may be needed, but each step is far cheaper, so the total work per unit of progress is usually lower.

---

### P2 Design 5. Learning curve: falls for 50 iterations, then rises steadily

**Two most likely causes:**
1. **Learning rate too large.** Early on the steps are large but still reduce $J$. Once the weights reach the steep part of the bowl, the overshoot is larger than the descent, and the cost climbs.
2. **Gradient bug or numerical problem.** A sign error or an overflow can start to affect the gradient only after the weights reach certain values, so the cost rises after about 50 iterations.

**Experiment that distinguishes them:**
- **Step A:** rerun with $\alpha$ divided by 10, using the same data and starting weights. If the rise disappears and $J$ falls smoothly, the cause is $\alpha$.
- **Step B:** at the iteration where the rise starts, compare the analytic gradient with a finite-difference estimate (Part 2 Design 3, Test 3). If they disagree, the cause is a bug. If they agree, the bug theory is ruled out.

---

## Quick Reference

| Question | Key idea | Final value or answer |
|---|---|---|
| P1 D5, $f = wx$ | $J(w) = \frac{7}{3}(w-1)^2$ | $w = 1$ |
| P2 D7, two iterations | $\partial J/\partial w = \frac{1}{m}\sum u_i x_i$ | $w_2 = 0.6756$, $b_2 = 0.2867$, $J_2 = 0.1007$ |
| P2 D2, sequential vs simultaneous | both gradients at the same point | $b = 0.2$ vs $b = 0.1067$ |
| P1 D8, two conventions | the two costs differ by a factor of 2 | same line |
