---
title: "ML Week 1: Study Material from Previous Year Questions (2016-2021)"
course: CSE 715 / CSE 815 Machine Learning
sources:
  - W01_Part1.pdf
  - W01_Part2.pdf
  - MachineLearning Previous Year Questions 2024_2016.pdf
tags:
  - machine-learning
  - week-1
  - pyq
---

# ML Week 1: Study Material

**Scope:** Week 1 lectures (Part 1 and Part 2). Previous year questions from 2016 to 2021 only.
**Not in this file:** 2022, 2023, 2024 papers (skipped as you asked).

---

## 0. Quick Map: Week 1 Questions Found

| # | Year | Paper | Question | Marks | Topic |
|---|------|-------|----------|-------|-------|
| 1 | 2016 | CSE 715 | 1(a) | 2.5 | Is each activity an ML task? |
| 2 | 2016 | CSE 715 | 1(b) | 3.25 | ML for a search engine (clustering, classification, association) |
| 3 | 2016 | CSE 715 | 1(c) | 3 | ML crucial to business? Can query or statistics do it? |
| 4 | 2017 | CSE 715 | 1(b) | 1.75 | Supervised or unsupervised? (grade table) |
| 5 | 2017 | CSE 715 | 4(a) | 4 | Principle of gradient descent |
| 6 | 2017 | CSE 715 | 6(a) | 2.75 | Why learning rate? (borderline) |
| 7 | 2018 | CSE 715 | 1(a) | 2.75 | What is ML? What is dimension reduction? |
| 8 | 2018 | CSE 715 | 1(b) | 3 | Supervised vs unsupervised; 3 RL applications |
| 9 | 2018 | CSE 715 | 4(a) | 2 | Is clustering supervised or unsupervised? |
| 10 | 2018 | CSE 715 | 5(a) | 2.75 | Why is gradient descent valuable? |
| 11 | 2018 | CSE 715 | 5(b) | 2 | Logistic vs linear regression (borderline) |
| 12 | 2019 | CSE 715 | 7(c) | 3 | Clustering as a preprocessing tool (borderline) |
| 13 | 2020 | CSE 815 | 8(a) | 3 | What is ML? Designing a learning system |
| 14 | 2021 | CSE 815 | 1(a) | 2.75 | Same as 2018 1(a) |
| 15 | 2021 | CSE 815 | 1(b) | 3 | Types of ML problems with examples |
| 16 | 2021 | CSE 815 | 1(c) | 3 | Types of ML methods and comparison |

**Note:** No calculation question from Week 1 appears in 2016-2021, so no numeric worked problems are needed. Derivations are excluded as you asked.

---

## 1. Topic Notes

### Topic 1: What is Machine Learning?

**Simple definition:** Machine learning is when a computer learns the rule from examples, instead of a programmer writing the rule.

| | Classical programming | Machine learning |
|---|---|---|
| Input | Data + Rules | Data + Answers |
| Output | Answers | Rules (the model) |
| Use when | Rules are known and easy to write (sorting, sum) | Rules are hard to write (face recognition, price prediction) |

**Two definitions to remember:**
- **Samuel (1959):** ML gives computers the ability to learn without being explicitly programmed.
- **Mitchell (1997):** A program learns from experience **E** on task **T**, measured by performance **P**, if its performance on T improves with E.

**Naming T, P, E (example: spam filter)**
- **T (task):** label an email as spam or not spam.
- **P (performance):** fraction of emails labelled correctly.
- **E (experience):** a set of emails that users have already marked as spam or not spam.

**Pitfall:** Accuracy can mislead. If 99% of emails are not spam, a program that always says "not spam" gets 99% and is useless.

**Where ML is used:** web search ranking, spam filter, speech recognition, machine translation, product recommendation, medical image analysis, credit scoring, fraud detection, flood and crop forecasting.

**Designing a learning system (Mitchell's 5 steps, standard answer)**
1. **Training experience:** choose the data (is it labelled?).
2. **Target function:** choose what to learn (for example, price as a function of size).
3. **Representation:** choose the form of the function (for example, a straight line $w x + b$).
4. **Learning algorithm:** choose how to fit it (for example, gradient descent).
5. **Evaluation:** test the final model on new data it has not seen.

*Example:* predicting flat prices in Chattogram. Data = past sales records. Target = price. Representation = straight line. Algorithm = gradient descent on squared error. Test = prices of flats not used in training.

---

### Topic 2: Types of Machine Learning

| | Supervised learning | Unsupervised learning |
|---|---|---|
| Data | Labelled: pairs $(x, y)$ | No labels: only $x$ |
| Goal | Learn a function $f: x \to y$ that predicts $y$ for new $x$ | Find hidden structure in the data |
| Main tasks | Regression, classification | Clustering, anomaly detection, dimension reduction |
| Example | Predict house price, detect spam | Group customers, detect fraud |

**Supervised learning has two types:**
- **Regression:** the output $y$ is a number (continuous). Examples: house price, rainfall, a student's CGPA, delivery time.
- **Classification:** the output $y$ is a category (discrete). Examples: spam or not spam, benign or malignant tumour. It can be binary (2 classes) or multiclass.

**Quick test: regression or classification?** Ask: is the distance between two outputs meaningful? Price 52 vs 53 lakh: yes, so regression. "Cat" vs "dog" vs "bird": no, so classification.

**Unsupervised learning has three main tasks:**
- **Clustering:** group similar items (news topics, customer segments).
- **Anomaly detection:** find unusual items (fraud, a failing machine).
- **Dimension reduction:** compress many features into fewer features (see Topic 3).

**Reinforcement learning (not in Week 1 slides; short note for 2018 1(b) and 2021 1(c)):** An agent learns by trying actions and getting rewards or penalties from its environment. Examples: game playing (chess, Go), robot control (walking, picking up objects), and self-driving car decisions (steering, braking).

---

### Topic 3: Dimension Reduction (Introduction Only)

- **Meaning:** reduce the number of input features while keeping the most useful information.
- **Type:** unsupervised (no labels needed).
- **Why use it:** less storage, faster training, easy 2D or 3D plots, removes repeated or noisy features.
- **Example:** a student has 50 subject scores. Two summary scores (for example, science ability and language ability) can replace them.
- **Method name:** PCA (Principal Component Analysis). You will study it later.

---

### Topic 4: Linear Regression Model (Notation)

**Notation used in the course**

| Symbol | Meaning |
|---|---|
| $x$ | input (feature) |
| $y$ | output (target) |
| $m$ | number of training examples |
| $(x^{(i)}, y^{(i)})$ | the $i$-th training example (superscript in brackets is an index, not a power) |
| $\hat{y}$ | predicted value (the model's guess) |
| $f_{w,b}(x)$ | the model with parameters $w$ and $b$ |

**Model (univariate linear regression):**

$$
f_{w,b}(x) = w x + b
$$

- $w$ = **weight / slope**: how much the prediction changes when $x$ goes up by 1.
- $b$ = **bias / intercept**: the prediction when $x = 0$.
- "Linear" means linear in the **parameters** $w$ and $b$. For example, $w_1 x + w_2 x^2 + b$ is still linear regression.

---

### Topic 5: Cost Function (Squared Error)

**Error for one example (residual):** $\hat{y}^{(i)} - y^{(i)}$

**Why square the errors?**
- Summing raw errors lets positive and negative errors cancel, so a bad line can get cost 0.
- Summing absolute errors works, but it is not smooth at 0.
- Squaring gives a value that is always positive, smooth, and punishes large errors more.

**Cost function:**

$$
J(w, b) = \frac{1}{2m} \sum_{i=1}^{m} \left( f_{w,b}(x^{(i)}) - y^{(i)} \right)^2
$$

- **Square:** makes errors positive and punishes big misses.
- **$1/m$:** takes the average, so the cost does not grow just because we have more data.
- **$1/2$:** a convenience. It cancels the 2 that appears when we take the derivative. It changes the value of $J$, but not the best $w$ and $b$.

**Goal of training:** find the values of $w$ and $b$ that make $J(w, b)$ as small as possible.

**Key property:** for linear regression with squared error, $J$ is **convex** (a single bowl). It has one global minimum and no local traps.

**Intuition example:** data $(1,1), (2,2), (3,3)$ and model $f(x) = wx$.
- $w = 1$ fits perfectly, so $J(1) = 0$.
- $w = 0.5$ gives $J(0.5) \approx 0.58$.
- $w = 0$ gives $J(0) \approx 2.33$.
- Result of the cost curve: $J(w) = \frac{7}{3}(w-1)^2$ (only the result, no derivation).

---

### Topic 6: Gradient Descent

**Idea:** You stand on a hill in fog. Feel the slope under your feet, take a small step downhill, and repeat until the ground is flat.

**Algorithm (batch gradient descent):**

Start with $w = 0$, $b = 0$. Repeat until convergence:

$$
\begin{aligned}
w &:= w - \alpha \frac{\partial J}{\partial w} \\
b &:= b - \alpha \frac{\partial J}{\partial b}
\end{aligned}
$$

**Update both parameters at the same time.** Compute both gradients first, then assign. Updating one and then using the new value for the other is a different algorithm.

**Gradients for linear regression (formulas only):**

$$
\frac{\partial J}{\partial w} = \frac{1}{m} \sum_{i=1}^{m} \left( \hat{y}^{(i)} - y^{(i)} \right) x^{(i)}
\qquad
\frac{\partial J}{\partial b} = \frac{1}{m} \sum_{i=1}^{m} \left( \hat{y}^{(i)} - y^{(i)} \right)
$$

**Meaning of each term**

| Term | Meaning | Range or note |
|---|---|---|
| $\alpha$ | learning rate: size of each step | $\alpha > 0$, usually 0.001 to 0.3 |
| $\partial J / \partial w$ | slope of cost in the $w$ direction: tells direction and steepness | positive or negative |
| minus sign | move opposite to the slope, so the cost goes down | fixed |
| $:=$ | assignment (new value replaces old), not equality | |

**Direction rule (why the minus sign works)**

| Position of $w$ | Slope $\partial J / \partial w$ | Update | Movement |
|---|---|---|---|
| Right of minimum | positive | $w$ decreases | moves left, toward minimum |
| Left of minimum | negative | $w$ increases | moves right, toward minimum |
| At minimum | zero | no change | stops |

**Diagram: cost curve and steps toward the minimum**

```
 Cost J(w)
   |\                    /
   | \                  /
   |  \   .            /
   |   \    .        /
   |    \     .    /
   |     \       *       <- minimum (slope = 0)
   +-----------------------> w
          ^ start: slope > 0 on right,
            so each step moves w left
```

**Learning rate $\alpha$: three cases**

| Case | What happens | Sign on the learning curve |
|---|---|---|
| Too small | converges, but needs very many steps | cost falls very slowly |
| Too large | overshoots the minimum; cost may rise or diverge | cost rises or zig-zags |
| Well chosen | cost falls smoothly each step | steady decrease, then flat |

**How to choose:** try $\alpha \in \{0.001, 0.003, 0.01, 0.03, 0.1, 0.3\}$, plot $J$ against iteration, and pick the largest $\alpha$ where $J$ falls smoothly.

**Steps shrink automatically:** near the minimum the slope becomes small, so each step becomes small, even when $\alpha$ is fixed.

**Convergence (when to stop)**
- **Numeric test:** stop when $J$ drops by less than a small number $\varepsilon$ (for example $10^{-3}$) in one iteration. Drawback: the right $\varepsilon$ changes from problem to problem.
- **Visual test (preferred):** plot the learning curve ($J$ vs iteration) and stop when it flattens.

**Batch gradient descent:** each step uses all $m$ training examples. Mini-batch and stochastic versions use a subset per step (later topic).

**Why it is safe for linear regression:** the cost is convex, so with a suitable $\alpha$ gradient descent reaches the global minimum from any start. Neural networks have non-convex cost, so gradient descent can get stuck in a local minimum.

**Debugging checklist**
- $J$ increasing: $\alpha$ is too large. Reduce it by 3 to 10 times.
- $J$ oscillating: $\alpha$ is slightly too large.
- $J$ barely moving: $\alpha$ is too small, or features have very different scales.

---

### Topic 7: Borderline Topics (Short Notes)

**Logistic vs linear regression (2018 5(b))**

| | Linear regression | Logistic regression |
|---|---|---|
| Task | Regression | Classification |
| Output | Any real number (for example, price) | Probability between 0 and 1, then a class |
| Model | $wx + b$ | sigmoid of $wx + b$ |
| Typical cost | Squared error | Log loss (cross-entropy) |

**Clustering (2018 4(a), 2019 7(c))**
- Clustering is unsupervised: it groups similar items without labels.
- Clustering can be a first step (preprocessing) before other tasks. Example: group customers by buying behaviour, then train a separate model for each group, or add the group number as a new feature.

**Learning rate in backpropagation (2017 6(a))**
- Backpropagation updates each weight with the same rule as gradient descent: new weight = old weight minus $\alpha$ times the gradient.
- The learning rate $\alpha$ controls the size of each update. The same "too small / too large" rule applies.

---

## 2. Answers to Previous Year Questions (2016-2021)

### 2016, Q1(a) [2.5 marks]: Is each activity an ML task?

**Answer:**
- **(i) Dividing customers by gender:** Not ML. Gender is already recorded, and the rule is a simple sort. Nothing is learned from data.
- **(ii) Computing total sales:** Not ML. It is a plain sum. The rule is known (classical programming).
- **(iii) Predicting future stock price from history:** ML (supervised regression). The model learns the pattern from past prices.
- **(iv) Extracting frequencies of a sound wave:** Not ML. It is a fixed mathematical transform (for example, the Fourier transform). The rule is known.
- **(v) Monitoring heart rate for abnormalities:** ML (anomaly detection), when the normal pattern is learned from past records. A fixed threshold alone is not learning.

**Rule to remember:** if the rule is written by a human, it is classical programming. If the rule is learned from examples, it is ML.

---

### 2016, Q1(b) [3.25 marks]: ML for an internet search company

**Answer:**
- **Clustering (unsupervised):** group users who search similar topics (for example, "tech readers" and "shoppers"). Use: show each group a different homepage or ad set. No labels are needed.
- **Classification (supervised):** label each web page as spam or not spam. Or predict whether a user will click an ad (yes or no). Uses past labelled data.
- **Association rule mining (later topic, short):** find items searched together, for example "laptop bag" and "laptop charger". Use: suggest related searches.

---

### 2016, Q1(c) [3 marks]: Is ML crucial to a business? Can query processing or simple statistics do it?

**Answer:**
- **Example:** credit card fraud detection. A bank has millions of transactions. Fraud patterns are complex and change over time.
- **ML approach:** learn from past transactions labelled fraud or not fraud. It can catch new patterns.
- **Query processing:** works only when the rule is known, for example "flag transactions above 1 lakh". It misses hidden or changing patterns, and fixed rules give many false alarms.
- **Simple statistics:** gives averages and totals. It cannot combine many features (amount, place, time, device) into one decision.
- **Conclusion:** ML is needed when the rule is hidden, complex, or changes over time.

---

### 2017, Q1(b) [1.75 marks]: Supervised or unsupervised? (grade table)

**Answer:**
- **Technique:** classification.
- **Supervised.** The Grade column is given for every student, so it is a label.
- **Why:** we learn from GPA-1 and GPA-2 (and address) and predict the grade category for new students.
- **Why classification, not regression:** the grades (A-, B+, A, B) are categories.
- *Note:* if no grade column existed and we only grouped students, it would be unsupervised clustering.

---

### 2017, Q4(a) [4 marks]: Principle of gradient descent, with diagram

**Answer:**

1. **Goal:** find $w$ and $b$ that make the cost $J(w, b)$ smallest.
2. **Start:** choose starting values (commonly $w = 0$, $b = 0$).
3. **Slope:** compute $\partial J / \partial w$ and $\partial J / \partial b$.
4. **Step:** move a small step against the slope, and update both at the same time:
   $w := w - \alpha \, \partial J / \partial w$ and $b := b - \alpha \, \partial J / \partial b$.
5. **Repeat** until $J$ stops falling (the bottom is flat).

**Terms and constants**
- **$J(w, b)$:** cost. Measures how wrong the line is on the training data.
- **$\partial J / \partial w$, $\partial J / \partial b$:** slopes. They give the direction and steepness of the step.
- **$\alpha$:** learning rate, the step size. Range: $\alpha > 0$, usually 0.001 to 0.3.
- **$w$, $b$:** the parameters being learned.
- **Minus sign:** moves downhill, toward lower cost.

**Effect of $\alpha$:** too small gives slow learning. Too large overshoots the minimum and can diverge.

**Diagram**

```
 Cost J
   |\                    /
   | \                  /
   |  \   .            /
   |   \    .        /
   |    \     .    /
   |     \       *       <- minimum
   +-----------------------> w
```

Dots show steps shrinking as the slope gets smaller.

---

### 2017, Q6(a) [2.75 marks]: Why use the learning rate in backpropagation? (borderline)

**Answer:**
- Backpropagation updates each weight: new weight = old weight $- \alpha \times$ gradient.
- The learning rate $\alpha$ controls the size of each update.
- Too large: the error can overshoot and grow.
- Too small: learning is very slow.
- So $\alpha$ is chosen to balance speed and stability.

---

### 2018, Q1(a) [2.75 marks] and 2021, Q1(a) [2.75 marks]: What is ML? What is dimension reduction?

**Answer:**
- **ML:** a way for computers to learn rules from data. Mitchell: a program learns from experience E on task T if its performance P improves. Example: a spam filter.
- **Dimension reduction:** reducing the number of features while keeping the main information.
- **Example:** 100 sensor readings per second are reduced to 3 numbers (for example, temperature, pressure, vibration) that describe the machine's state.
- **Use:** faster training, easy 2D plots, less noise.
- **Method:** PCA (later topic).

---

### 2018, Q1(b) [3 marks]: Supervised vs unsupervised, and three RL applications

**Answer:**

| | Supervised | Unsupervised |
|---|---|---|
| Data | Has labels | No labels |
| Goal | Predict the label for new data | Find structure |
| Example | Predict house price, detect spam | Group customers, detect fraud |

**Three reinforcement learning applications:**
1. Game playing (chess, Go).
2. Robot control (walking, picking up objects).
3. Self-driving car decisions (steering, braking).

---

### 2018, Q4(a) [2 marks]: Is clustering supervised or unsupervised?

**Answer:** Unsupervised. No labels are given. The algorithm groups similar items on its own, and the groups are not known in advance. Example: grouping customers into segments.

---

### 2018, Q5(a) [2.75 marks]: Why is gradient descent valuable? Give a practical example.

**Answer:**
- **It finds the best parameters:** it lowers the cost step by step until the model fits the training data best.
- **It scales:** it works with large datasets and models with many parameters, where a direct formula is hard or costly.
- **It is general:** the same method trains linear regression and neural networks.
- **Practical example:** predicting flat prices. Start with $w = 0$, $b = 0$. Each step lowers the squared error between predicted and actual prices, until the line fits past sales. Another example: training a spam filter on millions of emails.

---

### 2018, Q5(b) [2 marks]: Logistic vs linear regression (borderline)

**Answer:**

| | Linear regression | Logistic regression |
|---|---|---|
| Task | Regression | Classification |
| Output | Any real number (for example, price) | Probability 0 to 1, then a class (threshold 0.5) |
| Model | $wx + b$ | sigmoid of $wx + b$ |
| Cost | Squared error | Log loss |

---

### 2019, Q7(c) [3 marks]: Clustering as a preprocessing tool (borderline)

**Answer:**
- Clustering is an important data mining task. It groups similar records without labels.
- **Example of preprocessing:** customer segmentation. Cluster customers by buying behaviour. Then use the cluster number as an extra feature for a later prediction task, or train one model per cluster.

---

### 2020, Q8(a) [3 marks]: What is ML? Process of designing a learning system

**Answer:**
- **ML:** computers learn from experience (data) to improve a task. Mitchell's definition: T, P, E.
- **Process (Mitchell's 5 steps):**
  1. Choose the training experience (data, labels).
  2. Choose the target function (what to predict).
  3. Choose the representation (model form, for example $wx + b$).
  4. Choose the learning algorithm (for example, gradient descent).
  5. Evaluate on new data.
- **Example:** flat price prediction using past sales, a straight line, gradient descent, and a test on unseen flats.

---

### 2021, Q1(b) [3 marks]: Different types of ML problems, with examples

**Answer:**

| Type | Labels? | Task | Example |
|---|---|---|---|
| Supervised regression | Yes, $y$ is a number | Predict a number | House price from size |
| Supervised classification | Yes, $y$ is a category | Predict a class | Spam or not spam |
| Unsupervised clustering | No | Find groups | Customer segments |
| Anomaly detection | No | Find unusual items | Credit card fraud |
| Dimension reduction | No | Fewer features | Compress sensor readings |

**Reinforcement learning (add if asked):** learns from rewards. Example: game playing.

---

### 2021, Q1(c) [3 marks]: Types of ML methods and comparison

**Answer:**

| Method | Data | Goal | Output | Example |
|---|---|---|---|---|
| Supervised regression | Labelled, number $y$ | Predict a value | Continuous | Price |
| Supervised classification | Labelled, category $y$ | Predict a class | Discrete | Spam |
| Clustering | Unlabelled | Find groups | Group number | Customer segments |
| Anomaly detection | Unlabelled | Find odd items | Normal or abnormal | Fraud |
| Dimension reduction | Unlabelled | Fewer features | New features | PCA |
| Reinforcement learning | Reward signal | Maximise reward | Action | Game playing |

**Comparison in short:**
- Supervised learning needs labels. It is accurate when labels are good, but labels are costly.
- Unsupervised learning needs no labels. It finds patterns, but results are harder to judge.
- Reinforcement learning learns by trial and error with rewards.

---

## 3. Questions Checked and Left Out

**Out of range (you asked for 2021 and earlier):** 2022, 2023, and 2024 papers also contain Week 1 topics. For example, 2024 A-1(a) to (c) covers supervised classification, the closed-form linear regression solution, and the error-minimisation diagram. I can make a second file for them if you want.

**Week 1 topics not asked before 2021:** linear regression closed form, cost-function contour plots, learning-rate experiments, and convexity proofs. The notes above still cover them.

**In 2016-2021 but not Week 1 (not answered here):**
- 2016 4(a)-(c): probability and Bayes/nearest-neighbour risk.
- 2017 1(a): research challenges in a domain. Not in the lectures.
- 2017 1(c): similarity among patients. Needs distance measures (later).
- 2019 5(a), 7(a), 7(b): k-means and its limits (later).
- 2020 1(a)-(d) and 2018 1(c): neural network layers, ANN comparison (later).
- 2021 5(a): k-means rounds (later).
- Also excluded: decision trees, Naive Bayes, SVM, Apriori, perceptron, backpropagation, HMM, CNN, Q-learning, and Hebb rule.

---

## 4. Exam Tips (Week 1)

- Start each answer with a one-line definition, then points, then an example.
- For "supervised or unsupervised?", always write: "label present, so supervised" or "no label, so unsupervised".
- For "regression or classification?", ask: is the output a number or a category?
- For gradient descent, always mention: simultaneous update, minus sign, learning rate range, and the convergence check.
- Use "precise and short": 3 to 6 lines is enough for a 2 or 3 mark question.
