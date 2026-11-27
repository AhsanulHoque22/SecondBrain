---
title: "ML Week 1: Study Material from Previous Year Questions (2020-2024)"
course: CSE 815 Machine Learning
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

**Scope:** Week 1 lectures (Part 1 and Part 2). Previous year questions from 2020 to 2024 only.
**Not in this file:** 2016 to 2019 papers (skipped as you asked).

---

## 0. Quick Map: Week 1 Questions Found (2020-2024)

| # | Year | Question | Marks | Topic | Note |
|---|------|----------|-------|-------|------|
| 1 | 2020 | 8(a) | 3 | What is ML? Designing a learning system | |
| 2 | 2021 | 1(a) | 2.75 | What is ML? What is dimension reduction? | |
| 3 | 2021 | 1(b) | 3 | Types of ML problems with examples | |
| 4 | 2021 | 1(c) | 3 | Types of ML methods and comparison | |
| 5 | 2022 | 1(a) | 2 | Difference between AI, ML and DL | |
| 6 | 2022 | 1(b) | 3 | Steps for solving a problem using ML | |
| 7 | 2023 | B-1(b) | 2 | Function of the learning rate; issues if too high or too low | Borderline (neural network context) |
| 8 | 2024 | A-1(a) | 3 | Supervised classification as a mapping from X to Y | Empirical risk part is later |
| 9 | 2024 | A-1(b) | 3 | Closed-form solution for w and b (**derivation asked**) | Derivation included |
| 10 | 2024 | A-1(c) | 3 | Diagram: geometric view of error minimisation | |
| 11 | 2024 | B-1(b) | 3 | Why data is "fuel" for AI; two data challenges | Borderline (intro) |

**Derivation rule:** Q 9 (2024) asks you to derive, so the derivation is written out in full in Section 2, with the formula used on each line.

**No other calculation question** in Week 1 for 2020 to 2024, so no other numeric worked problems are needed.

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

### Topic 2: AI, ML and Deep Learning (short intro)

| Term | Meaning | Example |
|---|---|---|
| **AI** (Artificial Intelligence) | Any method that makes a machine act intelligently. The widest term. | Chess program, rule-based expert system |
| **ML** (Machine Learning) | A part of AI. The machine learns rules from data. | Spam filter, price predictor |
| **DL** (Deep Learning) | A part of ML. Uses neural networks with many layers. Needs a lot of data. | Face recognition, speech recognition |

**Relation:** AI contains ML, and ML contains DL. (Draw them as three nested circles.)

---

### Topic 3: Types of Machine Learning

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
- **Dimension reduction:** compress many features into fewer features (see Topic 4).

**Reinforcement learning (not in Week 1 slides; short note):** An agent learns by trying actions and getting rewards or penalties from its environment. Examples: game playing (chess, Go), robot control (walking, picking up objects), and self-driving car decisions (steering, braking).

**Supervised classification as a mapping (2024 A-1(a)):**
- Input space $\mathcal{X}$ (for example, pixel values or student records).
- Label space $\mathcal{Y}$ is a finite set of discrete classes (for example, $\{0, 1\}$ or $\{\text{benign}, \text{malignant}\}$).
- The training set is $\{(x^{(i)}, y^{(i)})\}_{i=1}^{m}$, with $x^{(i)} \in \mathcal{X}$ and $y^{(i)} \in \mathcal{Y}$.
- The learner outputs a function $f: \mathcal{X} \to \mathcal{Y}$ that predicts the correct class for new, unseen $x$.

---

### Topic 4: Dimension Reduction (Introduction Only)

- **Meaning:** reduce the number of input features while keeping the most useful information.
- **Type:** unsupervised (no labels needed).
- **Why use it:** less storage, faster training, easy 2D or 3D plots, removes repeated or noisy features.
- **Example:** a student has 50 subject scores. Two summary scores (for example, science ability and language ability) can replace them.
- **Method name:** PCA (Principal Component Analysis). You will study it later.

---

### Topic 5: Linear Regression Model (Notation)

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

### Topic 6: Cost Function (Squared Error)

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

---

### Topic 7: Gradient Descent

**Idea:** You stand on a hill in fog. Feel the slope under your feet, take a small step downhill, and repeat until the ground is flat.

**Algorithm (batch gradient descent):**

Start with $w = 0$, $b = 0$. Repeat until convergence:

$$
\begin{aligned}
w &:= w - \alpha \frac{\partial J}{\partial w} \\
b &:= b - \alpha \frac{\partial J}{\partial b}
\end{aligned}
$$

**Update both parameters at the same time.** Compute both gradients first, then assign.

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
| $\partial J / \partial w$ | slope of cost in the $w$ direction | positive or negative |
| minus sign | move opposite to the slope, so the cost goes down | fixed |
| $:=$ | assignment (new value replaces old), not equality | |

**Direction rule**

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

| Case | What happens | Learning curve |
|---|---|---|
| Too small | converges, but needs very many steps | cost falls very slowly |
| Too large | overshoots the minimum; cost may rise or diverge | cost rises or zig-zags |
| Well chosen | cost falls smoothly each step | steady decrease, then flat |

**How to choose:** try $\alpha \in \{0.001, 0.003, 0.01, 0.03, 0.1, 0.3\}$, plot $J$ against iteration, and pick the largest $\alpha$ where $J$ falls smoothly.

**Steps shrink automatically:** near the minimum the slope is small, so each step is small, even when $\alpha$ is fixed.

**Convergence (when to stop)**
- **Numeric test:** stop when $J$ drops by less than a small number $\varepsilon$ (for example $10^{-3}$) in one iteration.
- **Visual test (preferred):** plot the learning curve and stop when it flattens.

**Batch gradient descent:** each step uses all $m$ training examples.

**Why it is safe for linear regression:** the cost is convex, so with a suitable $\alpha$ gradient descent reaches the global minimum.

**Debugging checklist**
- $J$ increasing: $\alpha$ is too large. Reduce it by 3 to 10 times.
- $J$ oscillating: $\alpha$ is slightly too large.
- $J$ barely moving: $\alpha$ is too small, or features have very different scales.

---

### Topic 8: Borderline Topics (Short Notes)

**Learning rate in neural networks (2023 B-1(b))**
- The learning rate $\alpha$ sets how big each weight update is during training (backpropagation).
- Too high: the weights overshoot, the loss oscillates or grows, and training can diverge.
- Too low: training is very slow, needs many epochs, and can stall in a poor region.
- Same idea as in gradient descent (Topic 7).

**Data as fuel (2024 B-1(b))**
- AI learns patterns from data. Without data there is nothing to learn from. More good data usually gives a better model.
- Examples: a spam filter learns from labelled emails; a speech recogniser learns from recorded voices.
- Challenges (answer any two):
  1. **Not enough labelled data:** labels need people, so they are costly and slow.
  2. **Biased or noisy data:** if the data mostly comes from one group, the model fails on the others.
  3. **Missing or imbalanced data:** some values are missing, or one class is very rare.

---

## 2. Answers to Previous Year Questions (2020-2024)

Each answer is written at exam length. Points carry a short explanation, so you can reproduce the full answer in the exam.

### 2020, Q8(a) [3 marks]: What is ML? The process of designing a learning system

> **Question:** What is Machine learning? Describe the process of designing a learning system. [3 marks]

**Answer:**

Machine learning is a field in which a computer improves its performance on a task by learning from experience, which means data, instead of being given explicit rules. Tom Mitchell (1997) defines it this way: a program learns from experience E on task T, measured by performance P, if its performance on T improves with E.

To design a learning system, follow five steps.

1. **Choose the training experience.** Decide what data you have and whether it is labelled. Example: past flat sales with their recorded prices.
2. **Choose the target function.** Decide what the system must learn. Example: the price of a flat as a function of its size.
3. **Choose the representation.** Decide the form of the function. Example: a straight line $f(x) = wx + b$, with two unknown parameters $w$ and $b$.
4. **Choose the learning algorithm.** Decide how the best parameters are found. Example: gradient descent on the squared-error cost.
5. **Evaluate the final system.** Test it on data it has never seen, using a measure such as mean squared error. This checks that it generalises and did not only memorise the training data.

**Full example (flat prices in Chattogram):** the experience E is past sales records; the task T is predicting a flat's price from its size; the performance P is the mean squared error on flats not used in training. The system is complete only when step 5 shows a small error on unseen flats.

---

### 2021, Q1(a) [2.75 marks]: What is ML? What is dimension reduction?

> **Question:** What is "Machine Learning"? What is dimension reduction in Machine Learning? Give examples. [2.75 marks]

**Answer:**

**Machine learning.** ML lets a computer learn rules from data. Instead of a programmer writing "if the email contains these words, it is spam", the computer studies many labelled emails and works out the pattern itself. Mitchell's definition applies: the program learns from experience E on task T, and its performance P improves with E. A spam filter is a clear example.

**Dimension reduction.** This means reducing the number of input features while keeping the information that matters. Each feature is one dimension of the data.

- **Why it is needed.** Many features make training slow, make the data sparse, let noise hide the real pattern, and make the data impossible to plot. This is often called the curse of dimensionality.
- **How it works.** It either selects the most useful original features, or builds a smaller set of new features from the old ones. PCA (principal component analysis) is the standard method, studied later.
- **Example.** A machine has 100 sensor readings each second. Many of them move together, so three summary values (for example temperature, pressure and vibration) may describe the machine's state almost as well.
- **Benefits.** Faster training, less storage, easy 2D or 3D plots, and less noise.

Dimension reduction is unsupervised, because it needs no labels.

---

### 2021, Q1(b) [3 marks]: Types of ML problems, with examples

> **Question:** Describe different types of Machine learning problems with necessary examples. [3 marks]

**Answer:**

Machine learning problems are grouped by whether the data has labels and by what the output looks like.

**Supervised learning (data has labels).**
- **Regression:** the output is a number. Example: predicting a house price in lakh BDT from its size. The output can take any value in a range, and the difference between two outputs means something.
- **Classification:** the output is a category. Example: deciding whether an email is spam or not spam. The classes are fixed names, not numbers that can be averaged.

**Unsupervised learning (no labels).**
- **Clustering:** the algorithm groups similar items. Example: grouping customers by their buying habits to design offers for each group.
- **Anomaly detection:** the algorithm finds items that look unusual. Example: flagging a credit card transaction that differs from a customer's normal pattern.
- **Dimension reduction:** the algorithm compresses many features into fewer ones, for example turning many sensor readings into three summary values.

**Reinforcement learning (add if the question allows).** An agent learns by trying actions and receiving rewards. Example: a program that learns to play chess by winning and losing games.

---

### 2021, Q1(c) [3 marks]: Types of ML methods, and a comparison

> **Question:** Describe different types of Machine learning methods with necessary examples. Make a comparison among different machine learning methods. [3 marks]

**Answer:**

| Method | Data needed | Goal | Output | Example |
|---|---|---|---|---|
| Supervised regression | Labelled, number $y$ | Predict a value | Continuous | House price |
| Supervised classification | Labelled, category $y$ | Predict a class | Discrete | Spam or not spam |
| Clustering | Unlabelled | Find groups | Group number | Customer segments |
| Anomaly detection | Unlabelled | Find unusual items | Normal or abnormal | Card fraud |
| Dimension reduction | Unlabelled | Fewer features | New features | Sensor summary |
| Reinforcement learning | Reward signal | Maximise reward | Action | Game playing |

**Comparison in words.**
- **Supervised learning** is usually the most accurate when good labels exist. Its weakness is cost: labelling thousands of examples takes people and time.
- **Unsupervised learning** needs no labels, so it is cheap to start. Its weakness is that the results are harder to judge, because there is no correct answer to check against.
- **Reinforcement learning** needs no labelled examples, but it needs a reward signal and many trials. It suits problems where the best action is learned by experience, such as robot control.

In short: labels make learning easier but more expensive; without labels the system must find structure on its own.

---

### 2022, Q1(a) [2 marks]: Difference between AI, ML and DL

> **Question:** What are the differences between Artificial Intelligence (AI) vs Machine Learning (ML) vs Deep Learning (DL)? [2 marks]

**Answer:**

- **Artificial Intelligence (AI)** is the widest term. It means any method that makes a machine act intelligently. Example: a rule-based chess program.
- **Machine Learning (ML)** is a part of AI. The machine learns its rules from data instead of having them written by hand. Example: a spam filter trained on labelled emails.
- **Deep Learning (DL)** is a part of ML. It uses neural networks with many layers, and it needs a large amount of data. Example: face recognition in photos.

Picture three nested circles: DL inside ML, and ML inside AI. Every DL method is ML, and every ML method is AI, but not the reverse.

---

### 2022, Q1(b) [3 marks]: Steps for solving a problem using ML

> **Question:** What are the steps for solving any problem using machine learning? [3 marks]

**Answer:**

1. **Define the problem.** State what to predict and whether it is regression, classification or clustering. Example: predict next month's electricity demand, a regression task.
2. **Collect the data.** Gather past examples. If the task is supervised, each example needs a label, such as the actual demand.
3. **Prepare the data.** Clean it, fix missing values, and remove obvious errors. Split it into a training set (to learn from) and a test set (to check the result).
4. **Choose a model.** Decide the form of the function, for example a straight line $wx + b$.
5. **Train the model.** Fit the parameters by minimising a cost, for example with gradient descent.
6. **Evaluate.** Measure performance on the test set with a suitable measure, such as mean squared error.
7. **Improve and use.** Tune the model if the results are poor, then deploy it and keep checking it on new data.

The order matters. Evaluating on the training data alone gives a falsely good result, so the test set must stay separate until the end.

---

### 2023, B-1(b) [2 marks]: Function of the learning rate; issues if too high or too low (borderline)

> **Question:** Describe the function of the learning rate in training neural networks. What issues can arise if the learning rate is set too high or too low? [2 marks]

**Answer:**

**Function.** The learning rate $\alpha$ decides how big each weight update is while a neural network trains. After each step the weights change by $\alpha$ times the gradient, so $\alpha$ controls the speed and stability of learning.

**If it is too high.** Each update overshoots the best weights. The loss swings up and down, or grows, and training can diverge completely.

**If it is too low.** Each update is very small. Training becomes very slow, needs many epochs, and can stall in a flat region of the loss.

**Choosing a value.** Try values such as 0.001, 0.01 and 0.1, watch the loss curve, and keep the largest value that lowers the loss smoothly. Many practitioners also reduce the learning rate as training goes on.

---

### 2024, A-1(a) [3 marks]: Supervised classification as a mapping from X to Y

> **Question:** Define the supervised classification task in terms of a mapping function from an input space X to a discrete label space Y. Given a loss function L(f(x), y), explain how optimization minimizes empirical risk over a given dataset. [3 marks]

**Answer:**

**Setting.** Let $\mathcal{X}$ be the input space, for example all possible email feature vectors. Let $\mathcal{Y}$ be a finite label set, for example $\{\text{spam}, \text{not spam}\}$. Supervised classification learns a function $f: \mathcal{X} \to \mathcal{Y}$ from a training set $\{(x^{(i)}, y^{(i)})\}_{i=1}^{m}$, where each $x^{(i)} \in \mathcal{X}$ and each $y^{(i)} \in \mathcal{Y}$.

**Loss.** A loss function $L(f(x), y)$ measures how wrong one prediction is. For example, the 0-1 loss is 0 when the prediction is correct and 1 when it is wrong.

**Empirical risk.** The learner measures the average loss on the training data:

$$
R_{\text{emp}}(f) = \frac{1}{m} \sum_{i=1}^{m} L\big(f(x^{(i)}), y^{(i)}\big)
$$

**Optimisation.** The learner searches over candidate functions, usually by changing parameters, and keeps the function with the smallest empirical risk. This is empirical risk minimisation. It is a sensible approach only if the training data represents the real problem.

**Example.** An email filter uses word counts as $x$ and spam or not spam as $y$. The learner tries many rules, computes the average 0-1 loss on the training emails, and keeps the rule with the fewest mistakes.

**Caution.** A small training risk does not guarantee good predictions on new emails. That gap is studied later under generalisation.

---

### 2024, A-1(b) [3 marks]: Closed-form solution for w and b (derivation asked)

> **Question:** Consider a simple linear regression model y = wx + b. Derive the closed-form solution for w and b that minimizes the mean squared error on the training data. [3 marks]

**Answer:**

**Idea.** The cost $J$ is a bowl in $(w, b)$. Its lowest point has a slope of zero in both directions. So we set both partial derivatives to zero and solve the two equations.

**Cost:**

$$
J(w, b) = \frac{1}{2m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right)^2
$$

**Step 1: derivative with respect to $b$, set to zero.** The derivative of $J$ with respect to $b$ is the average residual (gradient formula for $b$).

$$
\frac{\partial J}{\partial b} = \frac{1}{m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right) = 0 \qquad \text{(Eq. 1)}
$$

**Step 2: solve Eq. 1 for $b$.** Split the sum and use $\bar{x} = \frac{1}{m}\sum x^{(i)}$ and $\bar{y} = \frac{1}{m}\sum y^{(i)}$. The line must pass through the point of averages $(\bar{x}, \bar{y})$.

$$
w\,m\bar{x} + m b - m\bar{y} = 0 \quad\Rightarrow\quad b = \bar{y} - w\bar{x} \qquad \text{(Eq. 2)}
$$

**Step 3: derivative with respect to $w$, set to zero.** The derivative of $J$ with respect to $w$ is the average of (residual times $x$) (gradient formula for $w$).

$$
\frac{\partial J}{\partial w} = \frac{1}{m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right) x^{(i)} = 0 \qquad \text{(Eq. 3)}
$$

Multiplying out gives $w \sum x^{(i)2} + b \sum x^{(i)} - \sum x^{(i)} y^{(i)} = 0$.

**Step 4: substitute Eq. 2 into the expanded Eq. 3.**

$$
w \sum x^{(i)2} + (\bar{y} - w\bar{x}) \sum x^{(i)} - \sum x^{(i)} y^{(i)} = 0
$$

**Step 5: collect the terms in $w$.** Move everything without $w$ to the right side.

$$
w \left( \sum x^{(i)2} - \bar{x} \sum x^{(i)} \right) = \sum x^{(i)} y^{(i)} - \bar{y} \sum x^{(i)}
$$

**Step 6: multiply both sides by $m$.** Use $m\bar{x} = \sum x^{(i)}$ and $m\bar{y} = \sum y^{(i)}$ to remove the averages.

$$
w \left( m \sum x^{(i)2} - \left( \sum x^{(i)} \right)^2 \right) = m \sum x^{(i)} y^{(i)} - \sum x^{(i)} \sum y^{(i)}
$$

**Final closed form, Eq. 4:**

$$
w = \frac{m \sum x^{(i)} y^{(i)} - \sum x^{(i)} \sum y^{(i)}}{m \sum x^{(i)2} - \left( \sum x^{(i)} \right)^2}
$$

**Final closed form for b, Eq. 5 (from Eq. 2):**

$$
b = \frac{\sum y^{(i)} - w \sum x^{(i)}}{m}
$$

**Numeric check.** Data $(1,1), (2,2), (3,3)$, so $m = 3$. Totals: $\sum x = 6$, $\sum y = 6$, $\sum xy = 14$, $\sum x^2 = 14$.
- Eq. 4 numerator: $3(14) - 6(6) = 42 - 36 = 6$.
- Eq. 4 denominator: $3(14) - 6^2 = 42 - 36 = 6$.
- So $w = 6 / 6 = 1$.
- Eq. 5: $b = (6 - 1 \cdot 6)/3 = 0$.
- Result $f(x) = x$, which matches the lowest point of the cost curve.

---

### 2024, A-1(c) [3 marks]: Diagram of error minimisation in linear regression

> **Question:** Use the diagram below to illustrate the geometric interpretation of error minimization in linear regression. Label the hypothesis line h(x) and the sample points. [3 marks]

**Answer:**

Draw the axes, the data points and the fitted line as shown. Label each part.

```
  y
  |             o  (sample point)
  |        o       |  residual = h(x_i) - y_i
  |   o      ____/ |
  |     ____/  o ---+
  |  __/ o
  |_/______________________________ x
     line h(x) = w x + b
```

**Labels to write on the diagram:**
- **Hypothesis line $h(x) = wx + b$:** the straight line the model draws. Its slope is $w$ and its height at $x = 0$ is $b$.
- **Sample points $(x^{(i)}, y^{(i)})$:** the training data, shown as dots.
- **Residual $h(x^{(i)}) - y^{(i)}$:** the vertical gap from each dot to the line. It is the error for that point.

**Explanation.** Linear regression looks for the line whose residuals are small overall. Each residual is squared, so large misses count heavily. The cost $J$ adds up all the squared residuals and divides by $2m$. Minimising $J$ moves the line so that it sits as close as possible to all the points at once. At the best line, the residuals are balanced, and the derivatives with respect to $w$ and $b$ are both zero.

---

### 2024, B-1(b) [3 marks]: Why data is "fuel" for AI; two data challenges (borderline)

> **Question:** Why is data called the "fuel" for AI? Justify with two examples. Identify and explain any two Data Challenges in AI implementation. [3 marks]

**Answer:**

**Why data is fuel.** An AI system learns only from the data it sees. Without data, nothing can be learned. With more good data, the model usually becomes more accurate, the way a machine runs longer on more fuel.

**Example 1: spam filter.** The filter learns from thousands of emails labelled spam or not spam. Each new label teaches it a new pattern, such as a particular phrase that spammers use.

**Example 2: speech recognition.** A speech recogniser learns from many recordings of many people, speaking many accents. A system trained only on one speaker fails on everyone else.

**Challenge 1: not enough labelled data.** Labels usually need people to mark each example. This is costly and slow, so many tasks have far more raw data than labelled data.

**Challenge 2: biased or noisy data.** If the data comes mostly from one group or one place, the model learns that group's patterns and fails on others. Errors in the data, such as wrong labels, also mislead the model.

**Mitigation.** Collect data from many sources, check labels with more than one person, and test the model separately on each group.

---

## 3. Questions Checked and Left Out (2020-2024)

**Not Week 1 (answered in later topics, not here):**
- **2020:** 1(a)-(c) (layers, neurons, perceptron training), 1(d) (ANN comparison), 2 (genetic algorithm), 3 (decision tree, string matching), 4 (SVM, k-means), 5 (neural network), 6 (feature space, perceptron), 7 (instance-based learning, sequential covering), 8(b)-(d) (Bayes, Q-learning).
- **2021:** 2 (FAR, FRR, ROC), 3 (Hebb rule), 4 (naive Bayes), 5 (k-means), 6 (edit distance, SVM, kernel), 7 (perceptron), 8 (neural network, CNN).
- **2022:** 1(c) (confusion matrix), 2 (k-means, agglomerative clustering), 3 (KNN, AUC), 4 (naive Bayes), 5-8 (decision tree, SVM, neural network, CNN).
- **2023:** A-1 (decision tree, information gain), A-2 (naive Bayes), A-3 (Bayesian network), A-4 (precision, recall, ROC), B-1(a) (bias term), B-1(c) (backpropagation), B-2 (HMM), B-3 and B-4 (k-means, fuzzy logic, PAM).
- **2024:** A-2 (SVM, Q-learning, convolution), A-3 (HMM), A-4 (pooling, CNN), B-1(a) (overfitting), B-1(c) (KNN vs logistic regression), B-2 (precision, recall), B-3 and B-4 (k-means, fuzzy, PAM).

---

## 4. Exam Tips (Week 1)

- Start each answer with a one-line definition, then points, then an example.
- For "supervised or unsupervised?", always write: "label present, so supervised" or "no label, so unsupervised".
- For "regression or classification?", ask: is the output a number or a category?
- For the closed-form question, write each step with the equation number you used, then give the numeric check if time allows.
- For gradient descent, always mention: simultaneous update, minus sign, learning rate range, and the convergence check.
- Use "precise and short": 3 to 6 lines is enough for a 2 or 3 mark question.
