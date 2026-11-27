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
**Length:** written at exam length. Numeric questions show every calculation line, with the formula used on that line.

---

## Part 1: Introduction, Linear Regression, Cost

### P1 Descriptive 1. Mitchell's definition, and T, P, E for Bangla digit detection [marks not shown on slide]

> **Question:** State Mitchell's definition of machine learning. For an ML system that learns to detect Bangla handwritten digits, identify T, P and E explicitly.

**Mitchell's definition.** A computer program is said to learn from experience **E** with respect to a class of tasks **T** and a performance measure **P**, if its performance at tasks in T, as measured by P, improves with E. The definition names three things. If you cannot name P, you cannot tell whether the system works. If you cannot name E, you have no data.

**For a system that detects Bangla handwritten digits:**
- **T (task):** take a handwritten Bangla digit image and output its digit (0 to 9). This is a classification task, because the output is one of ten classes.
- **P (performance):** the fraction of test images classified correctly, which is accuracy. Accuracy must be measured on images the system has not seen, or the number is misleading.
- **E (experience):** a large set of handwritten digit images, each with its correct digit label. More varied writing styles in E should improve P on new handwriting.

---

### P1 Descriptive 2. Supervised vs unsupervised, with agriculture examples

> **Question:** Distinguish between supervised and unsupervised learning. Give one task from agriculture that fits each, and justify your placement.

**Supervised learning** uses data with known answers. Each example has an input $x$ and a correct label $y$, and the system learns the mapping $f: x \to y$ so that it can predict $y$ for a new $x$. The label is what "supervises" the learning.

**Unsupervised learning** uses data with inputs only. No answers are given, and the system must find structure, such as groups, on its own.

| | Supervised | Unsupervised |
|---|---|---|
| Data | Input $x$ with a known label $y$ | Only $x$, no labels |
| Goal | Learn $f: x \to y$ for new inputs | Find hidden structure |
| Typical tasks | Regression, classification | Clustering, anomaly detection, dimension reduction |

**Supervised example (agriculture).** Predict rice yield in tonnes per hectare from rainfall, soil moisture and the amount of fertiliser used. The training data is a set of past seasons, each with recorded inputs and a recorded yield. **Justification:** the yield is measured for every past season, so each example has a correct answer to learn from.

**Unsupervised example (agriculture).** Group farms into types using soil test values such as nitrogen, pH and organic matter. **Justification:** no farm is marked in advance with a group name. The algorithm finds the groups from the soil values alone, so the groups are discovered rather than given.

---

### P1 Descriptive 3. Regression vs classification; house price vs sale within a month

> **Question:** Explain the difference between regression and classification. Why is predicting a house's price a regression problem while predicting whether it will sell within a month is classification?

**Regression** predicts a number that can take any value in a range. Its output is continuous. Example: the price of a house in lakh BDT.

**Classification** predicts one category from a fixed set. Its output is discrete. Example: whether a house will sell within a month (yes or no).

**Why house price is regression.** The price can be 52 lakh, 52.5 lakh or 53 lakh. A difference of one lakh has a meaning, so the output is a number on a scale.

**Why "sells within a month" is classification.** The answer is one of two named classes. Yes and no cannot be averaged or subtracted in a useful way. Predicting "yes" when the truth is "no" is a mistake of kind, not of size.

**Quick test.** Ask whether the distance between two outputs has a meaning. If yes, use regression. If the outputs are only labels, use classification.

---

### P1 Descriptive 4. Squared-error cost and the roles of the square, 1/m and 1/2

> **Question:** Write the squared-error cost function for univariate linear regression and explain the role of each of the three parts: the square, the factor 1/m, and the factor 1/2.

$$
J(w,b) = \frac{1}{2m} \sum_{i=1}^{m} \left( f_{w,b}(x^{(i)}) - y^{(i)} \right)^2
$$

**The residual.** For each example, the residual is $f_{w,b}(x^{(i)}) - y^{(i)}$, the difference between the prediction and the true value.

**The square.** Squaring makes every error positive, so positive and negative errors cannot cancel. Squaring also punishes large errors more than small ones: an error of 2 costs four times an error of 1. The cost is smooth, so its slope exists everywhere, which gradient descent needs.

**The factor $1/m$.** Summing over $m$ examples and dividing by $m$ gives the average squared error. The cost then measures the typical error per example. Without the division, the cost would grow just because the dataset grows, and two datasets of different sizes could not be compared.

**The factor $1/2$.** When we take the derivative of the square, the chain rule brings down a factor of 2. The $\frac{1}{2}$ cancels it, so the gradient formula is cleaner. The factor changes the value of $J$, but it does not change the best $w$ and $b$, because multiplying a function by a positive constant does not move its lowest point.

**Summary.** The square handles the sign problem and punishes big errors; $1/m$ averages; $1/2$ tidies the derivative.

---

### P1 Descriptive 5. Closed-form $J(w)$ and the minimising $w$ for $f(x) = wx$

> **Question:** For the training set (1, 1), (2, 2), (3, 3) and the model f_w(x) = wx, derive a closed-form expression for J(w) and use it to find the minimising w analytically.

**Data:** $(1,1), (2,2), (3,3)$, so $m = 3$. **Model:** $f(x) = wx$, so $b = 0$. **Cost:** $J(w) = \frac{1}{2m}\sum (wx^{(i)} - y^{(i)})^2$ (cost formula).

**Step 1: write each residual** (residual formula $wx^{(i)} - y^{(i)}$).
- $i=1$: $w(1) - 1 = w - 1$
- $i=2$: $w(2) - 2 = 2w - 2$
- $i=3$: $w(3) - 3 = 3w - 3$

**Step 2: square and sum** (sum of squared residuals).

$$
\sum_{i=1}^{3} (wx^{(i)} - y^{(i)})^2 = (w-1)^2 + (2w-2)^2 + (3w-3)^2
$$

**Step 3: factor out $(w-1)^2$.** Since $2w-2 = 2(w-1)$ and $3w-3 = 3(w-1)$:

$$
= (w-1)^2 \left(1 + 4 + 9\right) = 14\,(w-1)^2
$$

**Step 4: apply the cost formula with $m = 3$, so $2m = 6$.**

$$
J(w) = \frac{1}{6} \cdot 14\,(w-1)^2 = \frac{7}{3}\,(w-1)^2
$$

**Step 5: find the minimum.** $J(w)$ is a parabola opening upward, so the minimum is where the derivative is zero (slope rule).

$$
\frac{dJ}{dw} = \frac{14}{3}(w-1) = 0 \quad\Rightarrow\quad w = 1
$$

**Result:** $w = 1$, and $J(1) = 0$. The minimising line is $f(x) = x$, which passes through all three points.

**Check:** $J(0) = \frac{7}{3}(1) \approx 2.33$ and $J(0.5) = \frac{7}{3}(0.25) \approx 0.58$, matching the slide.

---

### P1 Descriptive 6. Why the sum of signed errors cannot be the cost

> **Question:** Argue why the sum of signed errors, the sum over i of (y-hat(i) minus y(i)), is unusable as a cost function. Support your argument with a concrete two-point data set.

**Argument.** The sum $\sum (\hat{y}^{(i)} - y^{(i)})$ lets positive and negative errors cancel. A bad line can then have a total of zero, so the sum cannot measure fit. A cost must be zero only for a perfect fit, and it must be larger for worse fits.

**Two-point counterexample.** Data $(1,1)$ and $(2,5)$. Model $f(x) = 3$, a flat line with $w = 0$ and $b = 3$.
- Residual at $x=1$: $3 - 1 = +2$
- Residual at $x=2$: $3 - 5 = -2$
- Signed sum (the proposed cost): $(+2) + (-2) = 0$. This suggests a perfect score, but the line misses both points by 2.
- Squared sum (the real cost): $(+2)^2 + (-2)^2 = 8 > 0$. This correctly shows the line is bad.

The fix is to make every error count as a positive amount. Squaring does this, and absolute values also do it, but squaring is smooth.

---

### P1 Descriptive 7. "Linear regression can only fit straight lines." Evaluate.

> **Question:** "Linear regression can only fit straight lines." Evaluate this statement and justify your verdict.

**Verdict: false as stated, though the basic model is limited.**

- **Why it is false.** Linear regression is linear in the parameters, not in $x$. The model $f(x) = w_1 x + w_2 x^2 + b$ is still linear regression, because each parameter is only multiplied by a fixed input and added. Its graph against $x$ is a parabola, which is a curve. Adding features such as $x^2$, $\sqrt{x}$ or $\log x$ lets the model follow curved patterns.
- **Why the basic model is limited.** With one input $x$ and the form $wx + b$, the graph is always a straight line. The model cannot bend to follow a U shape, however much data it has.
- **Conclusion.** The limit is in the choice of features, not in the method. Curves are handled by feature engineering, which is studied in Week 2.

---

### P1 Descriptive 8. Two students: $J = 4.2$ (with $\frac{1}{2m}$) and $J = 8.4$ (with $\frac{1}{m}$)

> **Question:** Two students fit the same data. Student A reports J = 4.2 using the 1/2m convention; student B reports J = 8.4 using 1/m. Have they found different lines? Justify.

**Answer: they very likely found the same line.**

Let $S = \sum (\hat{y}^{(i)} - y^{(i)})^2$ for their line.
- Student A: $J_A = \frac{1}{2m} S = 4.2$, so $S = 8.4\,m$.
- Student B: $J_B = \frac{1}{m} S = \frac{1}{m} \cdot 8.4\,m = 8.4$.

The two numbers differ by exactly a factor of 2, which is the difference between the two conventions. The line that minimises one cost also minimises the other, because multiplying a cost by a positive constant does not move its lowest point. So they have the same $w$ and $b$. A student who compares the two numbers without noticing the convention would wrongly think they had different results.

---

### P1 Design 1. Ward water demand (Chattogram)

> **Question:** Framing a problem. The Chattogram City Corporation wants a system that predicts daily water demand for each ward. Design the formulation: specify X (what features you would record), Y, the paradigm, and the performance measure P. State two assumptions your design relies on.

| Part | Design |
|---|---|
| **X (inputs)** | day of week; holiday flag; daily maximum temperature; rainfall; number of households in the ward; population growth index; previous day's demand |
| **Y (output)** | daily water demand in litres for the ward (a number) |
| **Paradigm** | supervised regression ($Y$ is continuous) |
| **Performance measure P** | mean absolute percentage error (MAPE) on held-out days; also RMSE |

**Why these inputs.** Demand rises in hot weather and on holidays, so temperature and the holiday flag are useful. Bigger wards need more water, so the household count matters. Yesterday's demand captures the recent level of use.

**Why this paradigm.** Each past day has a recorded demand, so the output is known in training. Demand is a quantity in litres, so the output is continuous and suits regression.

**Why MAPE.** It expresses the error as a percentage of the actual demand, so an error of 100 litres means something different in a small ward and a large one.

**Two assumptions.**
1. Past meter readings are accurate and represent normal demand, with no long outages or unusual events.
2. Ward boundaries and the household count stay roughly the same across the period we test on.

---

### P1 Design 2. Asymmetric cost for delivery times

> **Question:** Choosing a cost function. A start-up predicts delivery times. Being 10 minutes late is far worse for them than being 10 minutes early. Design a modified cost function that encodes this asymmetry, write it mathematically, and state one property (positivity, differentiability, convexity) that your design preserves or breaks.

**Setup.** Let $\hat{y}$ be the predicted delivery time and $y$ the actual time. Define the error $e = \hat{y} - y$.
- $e < 0$ means the delivery was **late** (the actual time was longer than predicted).
- $e > 0$ means it was **early**.

**Asymmetric cost.** The business wants lateness penalised $a$ times more than earliness $b$, with $a > b$ (for example $a = 10$ and $b = 1$):

$$
L(e) = a \cdot \max(0, -e)^2 + b \cdot \max(0, e)^2
$$

Here $\max(0, -e)$ is the lateness, and it is zero when the delivery was on time or early.

**Total cost.** $J = \frac{1}{2m}\sum_{i=1}^{m} L(e^{(i)})$. The $\frac{1}{2m}$ keeps the same averaging role as in the standard cost.

**Property preserved: differentiability and convexity.** The cost stays non-negative. It stays differentiable everywhere, because $\max(0, \cdot)^2$ has a continuous derivative (its slope is zero at $0$). It stays convex, since each piece is a convex quadratic and their sum is convex, so gradient descent still finds the global minimum. The derivative with respect to $\hat{y}$ is:

$$
\frac{\partial L}{\partial \hat{y}} = -2a\max(0,-e) + 2b\max(0,e)
$$

**Property broken, if we used absolute values instead.** A plain absolute-value penalty with different slopes on each side would not be differentiable at $e = 0$. Gradient descent would then need a special rule at that point.

---

### P1 Design 3. Hospital tool: 97% accuracy with 3% disease

> **Question:** Auditing a metric. A hospital's ML screening tool reports 97% accuracy on a data set where 3% of patients have the disease. Explain why the stakeholders should not be satisfied, and design a better evaluation protocol: what would you measure and what data split would you use?

**Why stakeholders should not be satisfied.** If 3% of patients have the disease, a model that always says "healthy" gets 97% accuracy. It finds no sick patients at all, and it is useless for screening. Accuracy hides the missed cases, because it is dominated by the large healthy group. In medicine, a missed disease is usually the most costly error.

**Better evaluation protocol.**
1. **Measures.** Report the confusion matrix (true positives, false negatives, false positives, true negatives). From it, report sensitivity (the share of sick patients found), specificity, precision and F1-score. Also report the ROC-AUC, which measures ranking quality across all thresholds. Sensitivity matters most here.
2. **Data split.** Use a stratified split, so that each part keeps about 3% disease cases. Hold out a test set that is never used for tuning. Where possible, test on a different hospital or a later period, to check that the model works beyond the data it learned from.
3. **Threshold choice.** Choose the decision threshold on a validation set, based on how many missed cases are acceptable. A lower threshold finds more sick patients at the cost of more false alarms.

---

### P1 Design 4. Collecting training data for a Bangla short-answer grader

> **Question:** Data design. You must build the training set for a system that grades short answers in Bangla. Describe how you would collect (x(i), y(i)) pairs, and identify two ways your collection procedure could bias the learned model.

**Collection procedure.**
- Collect student answers $x^{(i)}$ (text) to a fixed set of questions, from several schools and regions.
- Get each answer scored $y^{(i)}$ by at least two trained graders, using the same marking guide. Keep answers where the graders agree. Use a third grader to settle disagreements, and record how often they disagree.

**Two ways the collection could bias the model.**
1. **Sample bias.** If answers come only from a few urban or top schools, the model learns their writing style. It may then score fairly written answers from other schools badly, even when the content is correct.
2. **Grader bias.** If one strict or lenient grader scores most answers, the model learns that grader's standard. Spelling variants (different Bangla spellings of the same word) may also be marked differently by different graders, so the model learns the marking habits rather than the content.

**Mitigation.** Sample from many schools, rotate graders, check agreement between graders, and test the model separately on each school group.

---

## Part 2: Gradient Descent

### P2 Descriptive 1. Meaning of a contour plot; spacing

> **Question:** Explain what a contour plot of J(w, b) represents. What does the spacing between adjacent contours tell you about the gradient there? [5] [5 marks]

**Meaning.** A contour plot of $J(w,b)$ draws curves that join all $(w,b)$ pairs with the same cost, like height lines on a map. Each closed curve is one level of cost. A point on the innermost curve has the lowest cost, and the centre of that curve is the minimum.

**Why it helps.** The plot shows the whole cost surface in one picture. You can see the direction of the minimum and judge how the parameters are coupled. Elongated ellipses mean the two parameters have very different scales, which makes gradient descent zig-zag.

**Spacing.** Where contours are **close together**, $J$ changes quickly over a short distance, so the slope (gradient) is steep. Where they are **far apart**, the slope is gentle. This tells you where gradient descent will take big steps and where it will take small ones.

**Sketch.** Close rings mean a steep slope; wide rings mean a gentle slope. Each ring is one cost level.

```
   +---------------------------+   outer ring: gentle slope, high cost
   |   +-------------------+   |
   |   |   +-----------+   |   |   middle ring
   |   |   |     *     |   |   |   * = minimum (lowest cost)
   |   |   +-----------+   |   |   inner ring: steep slope, low cost
   |   +-------------------+   |
   +---------------------------+
```

---

### P2 Descriptive 2. Update rule, simultaneous update, and a sequential example

> **Question:** Write the gradient descent update rule for (w, b) and explain why the updates must be simultaneous. Show, with a small example, how a sequential update yields a different trajectory. [6] [6 marks]

**Update rule.**

$$
\begin{aligned}
\text{tmp}_w &:= w - \alpha \frac{\partial J}{\partial w}(w,b) \\
\text{tmp}_b &:= b - \alpha \frac{\partial J}{\partial b}(w,b) \\
w &:= \text{tmp}_w, \quad b := \text{tmp}_b
\end{aligned}
$$

**Why simultaneous.** Both gradients must be computed at the same point $(w,b)$. The gradient method assumes one current point and one slope per step. If we update $w$ first, the slope for $b$ is taken at a different point, so the step is not the gradient step at all. Gradient descent is then a different algorithm, and it may follow a different path.

**Sequential example** (data $(1,1),(2,2),(3,3)$, start $w=b=0$, $\alpha = 0.1$):

*Simultaneous (correct):*
- $\partial J/\partial b$ at $(0,0)$: residuals are $(-1,-2,-3)$, so $\frac{1}{3}(-6) = -2$.
- $b := 0 - 0.1(-2) = 0.2$.

*Sequential (wrong):*
- Update $w$ first: $\partial J/\partial w$ at $(0,0)$ is $-4.667$, so $w := 0.4667$.
- Now compute $\partial J/\partial b$ at $(0.4667, 0)$. The residuals are $0.4667x - y = (-0.5333, -1.0667, -1.6)$, so $\frac{1}{3}(-3.2) = -1.0667$.
- $b := 0 - 0.1(-1.0667) = 0.1067$.

Same starting point and same new $w$, but $b = 0.2$ (simultaneous) against $b = 0.1067$ (sequential). Every later step then starts from a different place, so the two trajectories separate.

---

### P2 Descriptive 3. The sign of $dJ/dw$ moves $w$ toward the minimum

> **Question:** Using the sign of dJ/dw, argue that the update w := w - alpha dJ/dw moves w toward the minimum whether the current w lies to the left or to the right of it. [5] [5 marks]

Let $w^*$ be the minimum, so $dJ/dw = 0$ there.

- **If $w > w^*$ (right side):** the curve rises to the right, so $dJ/dw > 0$. Then $w := w - \alpha(\text{positive})$ decreases $w$, moving it left, toward $w^*$.
- **If $w < w^*$ (left side):** the curve falls to the right, so $dJ/dw < 0$. Then $w := w - \alpha(\text{negative})$ increases $w$, moving it right, toward $w^*$.
- **If $w = w^*$:** $dJ/dw = 0$, so the update changes nothing. The algorithm has stopped.

The minus sign always points the step against the slope. Since the slope tells us which side of the minimum we are on, the same rule works from either side. The size of the step is also set by the slope: a steep slope gives a big step, and a flat one gives a small step.

---

### P2 Descriptive 4. Derive $\partial J/\partial w$ and $\partial J/\partial b$ (chain rule)

> **Question:** Derive dJ/dw and dJ/db for univariate linear regression with the squared-error cost. State clearly where the chain rule is applied. [8] [8 marks]

Let $u_i = w x^{(i)} + b - y^{(i)}$, the residual. Then $J = \frac{1}{2m}\sum_{i} u_i^2$.

**Chain rule.** Derivative of $u_i^2$ is $2u_i \cdot \frac{\partial u_i}{\partial (\text{parameter})}$. This is the outer function (square) times the derivative of the inner function (the residual).

**Partial with respect to $w$.** Since $\frac{\partial u_i}{\partial w} = x^{(i)}$,

$$
\frac{\partial J}{\partial w} = \frac{1}{2m}\sum_{i} 2u_i \cdot x^{(i)} = \frac{1}{m}\sum_{i} \left(w x^{(i)} + b - y^{(i)}\right) x^{(i)}
$$

**Partial with respect to $b$.** Since $\frac{\partial u_i}{\partial b} = 1$,

$$
\frac{\partial J}{\partial b} = \frac{1}{2m}\sum_{i} 2u_i \cdot 1 = \frac{1}{m}\sum_{i} \left(w x^{(i)} + b - y^{(i)}\right)
$$

**Reading the result.** Both gradients are averages of the residual. The $w$ gradient weights each residual by $x^{(i)}$, so points far to the right pull harder on the slope. The $b$ gradient gives every residual the same weight, because $b$ moves all predictions equally. The factor 2 from the chain rule cancels the $\frac{1}{2}$ in $J$, which is why the $\frac{1}{2}$ was put there.

---

### P2 Descriptive 5. Behaviour when $\alpha$ is too small or too large

> **Question:** Describe the behaviour of gradient descent when alpha is (a) too small, (b) too large. Sketch the corresponding curve of J against iteration number for each case. [5] [5 marks]

**$\alpha$ too small.** Every step is tiny. $J$ falls steadily and smoothly, but slowly, so many iterations are needed. The algorithm is correct, only slow. It may also look "stuck" for a long time, which is easy to mistake for convergence.

**$\alpha$ too large.** Each step overshoots the minimum and lands on the other side, possibly farther away. $J$ may oscillate, or rise and diverge. The algorithm is not correct at all in this case, because the cost goes up instead of down.

**Sketch of $J$ against iteration.**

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

**How to recognise each case.** A curve that falls slowly and is still falling late means $\alpha$ is too small. A curve that zig-zags or rises means $\alpha$ is too large. A curve that falls and then flattens means a good choice.

---

### P2 Descriptive 6. Why steps shrink near the minimum with a fixed $\alpha$

> **Question:** Explain why gradient descent takes smaller steps near the minimum even though alpha is held constant. [4] [4 marks]

**Idea.** The step size is $\alpha \cdot \frac{\partial J}{\partial w}$. Only the gradient changes from step to step. $\alpha$ is fixed, so the step size depends only on the slope.

**Near the minimum.** The curve is flat there, so the slope $\frac{\partial J}{\partial w}$ tends to zero. A small slope gives a small step, even though $\alpha$ has not changed.

**For linear regression.** The gradient is proportional to the distance from the minimum. Each step therefore cuts the distance by a fixed fraction. The steps get smaller as $w$ approaches $w^*$, and the algorithm settles without any manual decay of $\alpha$.

**Why this matters.** This is the reason gradient descent does not overshoot forever once it is close, as long as $\alpha$ is not too large.

---

### P2 Descriptive 7. Two iterations by hand ($f = wx + b$, $w_0 = b_0 = 0$, $\alpha = 0.1$)

> **Question:** For the data (1, 1), (2, 2), (3, 3), model f_w,b(x) = wx + b, initial w = b = 0 and alpha = 0.1, carry out two iterations of gradient descent by hand, reporting w, b and J after each. [8] [8 marks]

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

The cost falls at every step, as expected for a small $\alpha$, and $w$ moves toward the true value 1.

---

### P2 Descriptive 8. Why linear regression is guaranteed a global optimum, but a neural network is not

> **Question:** Why is the global optimum guaranteed for linear regression with squared error, but not for a neural network? [4] [4 marks]

**Linear regression with squared error.** The cost $J$ is **convex**. It is one bowl, so every local minimum is also the global minimum. There are no traps to get stuck in. Gradient descent with a suitable $\alpha$ always reaches the global minimum, whatever the starting point.

**Neural network.** The layers and the non-linear activation functions make $J$ **non-convex**. Its surface can have many local minima, flat regions and saddle points. Gradient descent may stop in a poor local minimum, and the result then depends on the starting weights and the random initialisation.

**Why the difference.** In linear regression the prediction is linear in the parameters, so the squared cost is a quadratic bowl. A neural network composes many non-linear functions, and the composition is not a bowl. This is why neural network training uses extra tricks, such as good initialisation and careful learning-rate choice.

---

### P2 Design 1. Learning-rate schedule for 200 districts, run overnight

> **Question:** Design a learning-rate schedule. You must train the same model on 200 different districts' data overnight, unattended: no human can watch the learning curves. Design an automated procedure that selects alpha per district and detects divergence. Specify the decision rule, the quantities you would log, and the failure case your design does not handle. [12] [12 marks]

**Procedure (per district, with no one watching).**
1. **Scale the features** first (for example z-score: subtract the mean, divide by the standard deviation). This makes one $\alpha$ suitable for all districts, because no single feature dominates the slope.
2. **Trial run.** For each $\alpha$ in $\{0.001, 0.003, 0.01, 0.03, 0.1, 0.3\}$, run 50 iterations of gradient descent from the same starting weights.
3. **Decision rule.** Keep the largest $\alpha$ for which $J$ decreases on every one of the 50 iterations, with no NaN or overflow. Then run the full training with that $\alpha$.
4. **Divergence detection.** If $J$ rises for 3 iterations in a row, or any value is NaN or infinite, stop the run, halve $\alpha$, and restart from the initial weights.

**Quantities to log.** The $\alpha$ tried; $J$ every 10 iterations; the number of iterations to converge; the final $w$ and $b$; a divergence flag; the runtime. These let you check the next morning what happened in each district.

**Why this rule.** The largest stable $\alpha$ converges fastest. Choosing it from a short trial avoids both slow training (too small) and divergence (too large).

**Failure case not handled.** The trial uses only 50 iterations. An $\alpha$ that is stable early can still diverge later, when the weights have grown large. The design also does not handle a district whose data has extreme outliers, because z-scoring is sensitive to them. Those districts need a human check.

---

### P2 Design 2. Scale-invariant stopping criterion

> **Question:** Design a stopping criterion. Propose a convergence test that is scale-invariant, one that behaves the same whether prices are recorded in taka or in lakh taka. Justify why your criterion has this property, and contrast it with the naive test 'stop when delta J < 10^-3'. [10] [10 marks]

**Proposed criterion.** Stop when the relative change in cost is small:

$$
\frac{|J_t - J_{t-1}|}{J_{t-1} + \varepsilon} < \text{tol}, \qquad \text{for example } \text{tol} = 10^{-4},\; \varepsilon = 10^{-12}
$$

The small $\varepsilon$ only prevents division by zero when the cost is already zero.

**Why it is scale-invariant.** If prices are multiplied by a constant $c$ (taka to lakh taka), then $y$ scales by $c$, the residuals scale by $c$, and $J$ scales by $c^2$. The numerator $|J_t - J_{t-1}|$ also scales by $c^2$, so the ratio is unchanged. The stopping point stays the same whatever the currency unit.

**Contrast with $|\Delta J| < 10^{-3}$.** The absolute threshold $10^{-3}$ is tied to the unit. If prices are in taka, $J$ can be around $10^{10}$, so the change per step stays far above $10^{-3}$ until very late, and the test may never trigger. If prices are in lakh, $J$ is tiny, so the test triggers too early, before the model has converged. The relative test has neither problem, because it compares the change to the current size of the cost.

---

### P2 Design 3. Three unit tests for a buggy `compute_gradient`

> **Question:** Design a test suite. A classmate's compute_gradient function returns plausible numbers but the model never fits well. Design three unit tests that would localise the bug, for example tests exploiting a data set whose optimal parameters you know analytically. State what each test's expected output is and which bug it catches. [12] [12 marks]

Use a function that returns $(\partial J/\partial w,\ \partial J/\partial b)$, with the cost formula $J = \frac{1}{2m}\sum u_i^2$ and residual $u_i = w x^{(i)} + b - y^{(i)}$.

**Test 1: perfect fit gives zero gradient.**
- Data: $(x,y) = (1,3), (2,5)$, so $y = 2x + 1$. Parameters $w = 2$, $b = 1$.
- Residuals: $u = (2 \cdot 1 + 1 - 3,\; 2 \cdot 2 + 1 - 5) = (0, 0)$.
- Gradient formula: $\frac{\partial J}{\partial w} = \frac{1}{2}\sum u_i x^{(i)} = 0$ and $\frac{\partial J}{\partial b} = \frac{1}{2}\sum u_i = 0$.
- **Expected:** $(0, 0)$.
- **Catches:** sign errors and wrong use of $x$ or $y$. Any mistake in the residual shows up as a nonzero gradient here.

**Test 2: a single example with a hand-computed gradient.**
- Data: $(x,y) = (2, 1)$, so $m = 1$. Parameters $w = 0$, $b = 0$.
- Residual: $u = 0 \cdot 2 + 0 - 1 = -1$.
- Gradient formula for $w$: $\frac{1}{1}(-1)(2) = -2$. For $b$: $\frac{1}{1}(-1) = -1$.
- **Expected:** $(-2, -1)$.
- **Catches:** a missing $x^{(i)}$ factor in the $w$-gradient, or a missing or wrong sign.

**Test 3: finite-difference check.**
- Data: $(1,1), (2,2)$, so $m = 2$. Parameters $w = 0$, $b = 0$.
- Analytic: residuals $u = (-1, -2)$. $\partial J/\partial w = \frac{1}{2}[(-1)(1) + (-2)(2)] = -2.5$. $\partial J/\partial b = \frac{1}{2}(-3) = -1.5$.
- Numeric: compute $\frac{J(w+h, b) - J(w-h, b)}{2h}$ with $h = 10^{-6}$. It should match $-2.5$ to about $10^{-5}$. Repeat for $b$ (expected $-1.5$).
- **Catches:** factor-of-2 errors, a sum used where the mean is needed (the $\frac{1}{m}$ factor is missing), and mistakes in the chain rule.

---

### P2 Design 4. Reducing the per-iteration cost when $m = 10^8$

> **Question:** Redesign the optimiser. Suppose dJ/dw is expensive because m = 10^8. Propose a modification to batch gradient descent that reduces per-iteration cost, and analyse the trade-off it introduces in the convergence behaviour. [10] [10 marks]

**Problem.** Each batch gradient step reads all $10^8$ examples, so one step is very expensive.

**Proposal: mini-batch (or stochastic) gradient descent.** At each step, use a random batch of $B$ examples (for example $B = 1000$) instead of all of them. The gradient formula is the same, but the sum runs over the batch only.

**Cost per step.** It drops from $O(m)$ to $O(B)$. With $B = 1000$, each step is about $10^5$ times cheaper.

**Trade-offs in convergence.**
- **Noise.** The batch gradient is only an estimate of the full gradient. So $J$ does not fall smoothly on each step; it jitters around the minimum.
- **Final accuracy.** To converge to the exact minimum, $\alpha$ must decay over time (for example $\alpha_t = \alpha_0/(1+t)$). With a fixed $\alpha$, the weights hover near the minimum instead of settling on it.
- **Number of steps.** More steps may be needed. Each step is much cheaper, so the total work to reach a given accuracy is usually lower.

**Practical summary.** Use large batches late in training if high precision is needed, and small batches early for speed.

---

### P2 Design 5. Learning curve: falls for 50 iterations, then rises steadily

> **Question:** Diagnose from a plot. You are shown a learning curve in which J falls sharply for 50 iterations, then rises steadily. List the two most likely causes and design an experiment that distinguishes between them. [8] [8 marks]

**Two most likely causes.**
1. **Learning rate too large.** Early on, the steps are big but still reduce $J$. Once the weights reach the steep part of the bowl, each step overshoots by more than it descends, and the cost climbs. The learning curve falls first and then rises steadily, which matches the picture.
2. **Gradient bug or numerical problem.** A sign error or an overflow may affect the gradient only after the weights reach certain values, so the cost rises after about 50 iterations.

**Experiment that distinguishes them.**
- **Step A.** Rerun with $\alpha$ divided by 10, using the same data and starting weights. If the rise disappears and $J$ falls smoothly, the cause is $\alpha$.
- **Step B.** At the iteration where the rise starts, compare the analytic gradient with a finite-difference estimate (Part 2 Design 3, Test 3). If they disagree, the cause is a bug. If they agree, the bug explanation is ruled out.

**Why run both steps.** Step A changes only $\alpha$, so it tests the learning-rate cause. Step B tests the code, so it finds bugs that a smaller $\alpha$ would only hide.

---

## Quick Reference

| Question | Key idea | Final value or answer |
|---|---|---|
| P1 D5, $f = wx$ | $J(w) = \frac{7}{3}(w-1)^2$ | $w = 1$ |
| P2 D7, two iterations | $\partial J/\partial w = \frac{1}{m}\sum u_i x_i$ | $w_2 = 0.6756$, $b_2 = 0.2867$, $J_2 = 0.1007$ |
| P2 D2, sequential vs simultaneous | both gradients at the same point | $b = 0.2$ vs $b = 0.1067$ |
| P1 D8, two conventions | the two costs differ by a factor of 2 | same line |
