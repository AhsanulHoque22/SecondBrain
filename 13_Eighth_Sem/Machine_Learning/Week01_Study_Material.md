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

### 2021, Q1(a) [2.75 marks]: What is ML? What is dimension reduction?

**Answer:**
- **ML:** a way for computers to learn rules from data. Mitchell: a program learns from experience E on task T if its performance P improves. Example: a spam filter.
- **Dimension reduction:** reducing the number of features while keeping the main information.
- **Example:** 100 sensor readings per second are reduced to 3 numbers (for example, temperature, pressure, vibration) that describe the machine's state.
- **Use:** faster training, easy 2D plots, less noise.
- **Method:** PCA (later topic).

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

### 2022, Q1(a) [2 marks]: Difference between AI and ML, and ML and DL

**Answer:**

| Term | Meaning | Example |
|---|---|---|
| AI | Machines that act intelligently. The widest term. | Chess program |
| ML | Part of AI. Learns rules from data. | Spam filter |
| DL | Part of ML. Uses neural networks with many layers. Needs lots of data. | Face recognition |

- **Simple line:** AI is the big field, ML is a way to do AI using data, DL is a type of ML using deep neural networks.

---

### 2022, Q1(b) [3 marks]: Steps for solving any problem using ML

**Answer:**
1. **Define the problem:** what to predict, and whether it is regression, classification or clustering.
2. **Collect data:** gather examples; label them if the task is supervised.
3. **Prepare data:** clean it, fix missing values, split into training and test sets.
4. **Choose a model:** pick the form of the function (for example, a straight line).
5. **Train:** fit the model by minimising the cost (for example, gradient descent).
6. **Evaluate:** test on unseen data with a suitable measure (accuracy, error).
7. **Improve and deploy:** tune the model, then use and monitor it.

---

### 2023, B-1(b) [2 marks]: Function of the learning rate; issues if too high or too low (borderline)

**Answer:**
- **Function:** the learning rate $\alpha$ decides the size of each weight update while training a neural network.
- **Too high:** the weights overshoot, the loss oscillates or grows, and training may diverge.
- **Too low:** training is very slow and needs many epochs. It can also get stuck.
- **Fix:** try values such as 0.001, 0.01, 0.1 and watch the loss curve.

---

### 2024, A-1(a) [3 marks]: Supervised classification as a mapping from X to Y

**Answer:**
- **Task:** given training pairs $(x^{(i)}, y^{(i)})$ with $x^{(i)} \in \mathcal{X}$ (input space) and $y^{(i)} \in \mathcal{Y}$ (a discrete label set), learn a function $f: \mathcal{X} \to \mathcal{Y}$.
- **Loss:** $L(f(x), y)$ measures how wrong one prediction is (for example, 0 if correct, 1 if wrong).
- **Empirical risk:** the average loss over the training set:

$$
R_{\text{emp}}(f) = \frac{1}{m} \sum_{i=1}^{m} L\big(f(x^{(i)}), y^{(i)}\big)
$$

- **Optimisation:** the learner searches over candidate functions (through their parameters) and picks the one with the smallest $R_{\text{emp}}$. This is empirical risk minimisation.
- *Later topic:* the detailed loss functions and the risk theory.

---

### 2024, A-1(b) [3 marks]: Closed-form solution for w and b (derivation asked)

**Answer:**

Given the cost (Topic 6):

$$
J(w, b) = \frac{1}{2m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right)^2
$$

**Step 1: derivative with respect to $b$, set to 0.** Use the gradient formula from Topic 7.

$$
\frac{\partial J}{\partial b} = \frac{1}{m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right) = 0 \qquad \text{(Eq. 1)}
$$

**Step 2: solve Eq. 1 for $b$.** Split the sum, and use $\bar{x} = \frac{1}{m}\sum x^{(i)}$ and $\bar{y} = \frac{1}{m}\sum y^{(i)}$.

$$
w\,m\bar{x} + m b - m\bar{y} = 0 \quad\Rightarrow\quad b = \bar{y} - w\bar{x} \qquad \text{(Eq. 2)}
$$

**Step 3: derivative with respect to $w$, set to 0.** Use the gradient formula from Topic 7.

$$
\frac{\partial J}{\partial w} = \frac{1}{m} \sum_{i=1}^{m} \left( w x^{(i)} + b - y^{(i)} \right) x^{(i)} = 0 \qquad \text{(Eq. 3)}
$$

Multiply out: $\;w \sum x^{(i)2} + b \sum x^{(i)} - \sum x^{(i)} y^{(i)} = 0$.

**Step 4: put Eq. 2 into Eq. 3.**

$$
w \sum x^{(i)2} + (\bar{y} - w\bar{x}) \sum x^{(i)} - \sum x^{(i)} y^{(i)} = 0
$$

**Step 5: group the $w$ terms.** Use $\sum x^{(i)} = m\bar{x}$ and $\sum x^{(i)} y^{(i)}$ as it is.

$$
w \left( \sum x^{(i)2} - \bar{x} \sum x^{(i)} \right) = \sum x^{(i)} y^{(i)} - \bar{y} \sum x^{(i)}
$$

**Step 6: multiply both sides by $m$.** Use $m\bar{x} = \sum x^{(i)}$ and $m\bar{y} = \sum y^{(i)}$ (from Step 2 definitions).

$$
w \left( m \sum x^{(i)2} - \left( \sum x^{(i)} \right)^2 \right) = m \sum x^{(i)} y^{(i)} - \sum x^{(i)} \sum y^{(i)}
$$

**Final closed form:**

$$
w = \frac{m \sum x^{(i)} y^{(i)} - \sum x^{(i)} \sum y^{(i)}}{m \sum x^{(i)2} - \left( \sum x^{(i)} \right)^2} \qquad \text{(Eq. 4)}
$$

$$
b = \frac{\sum y^{(i)} - w \sum x^{(i)}}{m} \qquad \text{(Eq. 5, from Eq. 2)}
$$

**Numeric check** (data $(1,1), (2,2), (3,3)$, so $m = 3$):
- $\sum x = 6$, $\sum y = 6$, $\sum xy = 14$, $\sum x^2 = 14$.
- Eq. 4: numerator $= 3(14) - 6(6) = 42 - 36 = 6$. Denominator $= 3(14) - 6^2 = 42 - 36 = 6$. So $w = 6 / 6 = 1$.
- Eq. 5: $b = (6 - 1 \cdot 6) / 3 = 0 / 3 = 0$.
- Result: $f(x) = x$, which matches the lowest point of the cost curve.

---

### 2024, A-1(c) [3 marks]: Diagram of error minimisation in linear regression

**Answer (draw this):**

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

**Label on the diagram:**
- **Hypothesis line $h(x)$:** the fitted straight line $w x + b$.
- **Sample points $(x^{(i)}, y^{(i)})$:** the training data (dots).
- **Residual (error) for each point:** the vertical gap $h(x^{(i)}) - y^{(i)}$ between the line and the dot.

**Explain in words:** linear regression chooses the line whose vertical gaps are smallest overall. The cost $J$ adds the squared gaps. Minimising $J$ moves the line closest to all the dots at once.

---

### 2024, B-1(b) [3 marks]: Why data is fuel for AI; two data challenges (borderline)

**Answer:**
- **Why it is fuel:** AI learns patterns only from data. More good data usually gives a better model. Without data, there is nothing to learn from.
- **Example 1:** a spam filter learns from thousands of labelled emails.
- **Example 2:** a speech recogniser learns from many recorded voices.
- **Challenge 1: not enough labelled data.** Labels need people, so they are costly and slow.
- **Challenge 2: biased or noisy data.** If the data comes mostly from one group, the model fails for the others.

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
