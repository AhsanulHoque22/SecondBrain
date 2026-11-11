---
title: "Ch 3: Image Enhancement in the Spatial Domain (Exam Study Material)"
course: CSE 811 Digital Image Processing
sources: "Ch 3. Image Enhancement in the Spatial Domain-1.pdf, DIP Previous Year Questions 2024_2016.pdf"
tags: [DIP, ch3, exam]
---

# Ch 3: Image Enhancement in the Spatial Domain

How to use this: read the **Formula Sheet** first. Then go topic by topic. Every past question from 2016 to 2024 that belongs to Chapter 3 is answered under its topic. Math answers show every line, and each line names the formula used, like **(F7)**.

---

## 0. Chapter 3 topic list (from the slides)

| # | Slide section | Sub-topics |
|---|---|---|
| 3.1 | Background | spatial vs frequency domain, $g=T[f]$, neighborhood, mask, point processing |
| 3.2 | Basic gray-level transformations | negative, log, inverse log, power-law (gamma), contrast stretching, thresholding, gray-level slicing, bit-plane slicing |
| 3.3 | Histogram processing | histogram, normalized histogram, equalization, matching (specification), local enhancement, histogram statistics (mean, variance) |
| 3.4 | Arithmetic/logic operations | subtraction, averaging (noise), AND/OR masking, NOT |
| 3.5 | Basics of spatial filtering | linear filter response, mask, border handling, correlation, convolution |
| 3.6 | Smoothing filters | box filter, weighted average, order-statistic filters (median, max, min) |
| 3.7 | Sharpening filters | 1st and 2nd derivatives, Laplacian, unsharp masking, high-boost, gradient (Roberts, Sobel, Prewitt) |
| 3.8 | Combining methods | Laplacian + gradient + smoothing + gamma (skeleton example) |

---

## 1. Question index (every Ch 3 question, 2016 to 2024)

71 questions. Marks in brackets.

| Year | Questions | Topic section |
|---|---|---|
| 2024 | 4(a) log transform [2]; 4(b) bit plane threshold 64, 50% compression [2]; 4(c) identify histogram [2]; 4(d) averaging filter on 5x5 patch [2]; 4(e) border pixels [1]; 6(c) 3x3 max and min filter [2] | T2, T3, T4, T7, T6, T7 |
| 2023 | A-3(a) log transform [2]; A-3(b) bit plane threshold 128, 75% compression [2]; A-3(c) identify histogram [2]; A-3(d) spatial filtering, 3x3 response [2]; A-3(e) border pixels [1] | T2, T3, T4, T6, T6 |
| 2022 | 3(a) negative [2]; 3(b) gamma correction [2]; 3(c) sharpening [2]; 4(a) bit-plane slicing + histogram effect [2.5]; 4(b) histogram matching + equalization table [4]; 4(c) correlation/convolution (w: 1 2 3 2 8) [2.5]; 5(b) scan line derivatives [4]; 6(d) mean, max, min, median filters [?]; 7(c) gradient [2]; 7(d) Prewitt and Sobel [2.5] | T2, T2, T8, T3, T4, T6, T8, T7, T10, T10 |
| 2021 | 2(c) explain $g=T[f]$ [2.75]; 4(a) intensity transform and spatial filtering [1.5]; 4(b) negative, log, power-law [1.5]; 4(c) bit-plane slicing [1.25]; 4(d) histogram equalization table [4.5]; 8(b) gradient [2]; 8(c) Prewitt and Sobel [2]; 8(d) scan line derivatives [2.5] | T1, T1, T2, T3, T4, T10, T10, T8 |
| 2020 | 3(a) enhancement, contrast stretching [3.75]; 3(b) negative from power law [3]; 4(a) histogram, equalization process [3]; 4(b) median filter on 3x3 [2]; 4(c) sharpening, Laplacian [2]; 4(d) unsharp mask [1.75]; 6(d) high-boost mask [1.5]; 6(e) correlation and convolution [2] | T1+T3, T2, T4, T7, T9, T9, T9, T6 |
| 2019 | 4(a) stretching vs thresholding, gray-level vs bit-plane slicing [2]; 4(b) equalization steps [2.75]; 4(c) histograms of f+g, f-g, fxg, f/g [4]; 5(a) mean vs median applied again and again [2.75]; 5(c) Prewitt and Sobel at (1,1) [4]; 6(b) smoothing, best filter for salt and pepper [3] | T3, T4, T5, T7, T10, T7 |
| 2018 | 1(a) bit-plane slicing + histogram effect [2.25]; 1(b) histogram matching + table [4]; 1(c) correlation/convolution (w: 1 2 3 2 8) [2.5]; 5(a) intensity transform and spatial filtering [2]; 5(c) gradient [2]; 5(d) Prewitt and Sobel [2.5]; 6(b) scan line derivatives [2]; 8(a) smoothing vs curve fitting [2] | T3, T4, T6, T1, T10, T10, T8, T7 |
| 2017 | 4(a) intensity transform and spatial filtering [1.5]; 4(b) negative, log, power-law [1.5]; 4(c) bit-plane slicing [1.25]; 4(d) equalization table [4.5]; 5(a) correlation/convolution (w: 1 2 3 2 8) [2.5]; 8(b) gradient [2]; 8(c) Prewitt and Sobel [2]; 8(d) scan line derivatives [2.5] | T1, T2, T3, T4, T6, T10, T10, T8 |
| 2016 | 2(a) why discrete HE is not flat [2.75]; 2(b) HE on 4x4 3-bit image [6]; 3(a) correlation vs convolution [2]; 3(b) correlation/convolution (w: 8 7 6 5 4) [4]; 3(c) why pad zeros [1]; 3(d) 180° rotation = two flips [1.75]; 4(a) how averaging reduces noise [1]; 4(b) coefficient for smoothing filter [1]; 4(c) ramp/step/constant + derivatives [5]; 4(d) 1st vs 2nd derivative [1.75]; 6(a) Prewitt and Sobel at (1,1) [4]; 7(c) express Laplacian mask [1] | T4, T4, T6, T6, T6, T6, T7, T7, T8, T8, T10, T9 |

**Most repeated (learn these first):**
1. Histogram equalization of the 790/1023/850 table (2017, 2018, 2021, 2022): 4 times
2. Correlation and convolution with an impulse (2016, 2017, 2018, 2020, 2022): 5 times
3. Scan line 1st and 2nd derivatives (2016, 2017, 2018, 2021, 2022): 5 times
4. Gradient properties + Prewitt and Sobel (2017, 2018, 2021, 2022, plus numeric in 2016, 2019): 6 times
5. Bit-plane slicing (2017, 2018, 2021, 2022, 2023, 2024): 6 times
6. Log / negative / gamma (2017, 2020, 2021, 2022, 2023, 2024): 6 times

> [!note] Left out on purpose (other chapters)
> Canny edge / non-maximum suppression (2016 6c, 2019 8d), LoG (2016 6b), thresholding for segmentation (2018 5b): Ch 10. Frequency-domain smoothing/sharpening and ideal LPF to HPF (2022 7a, 2020 5e, 2024 5e): Ch 4. Noise models: Ch 5. False contouring (2024 2e): Ch 2.
> The scan of 2023 Section B page 1 is cut off at the top in the PDF, so B-1 and B-2(a,b) could not be read.

---

## 2. Formula Sheet

Mask positions used everywhere (x goes **down** the rows, y goes **across** the columns, as in Gonzalez):

```
z1 z2 z3        (x-1,y-1) (x-1,y) (x-1,y+1)
z4 z5 z6   =    (x,  y-1) (x,  y) (x,  y+1)
z7 z8 z9        (x+1,y-1) (x+1,y) (x+1,y+1)
```

| ID | Name | Formula |
|---|---|---|
| F1 | Spatial processing | $g(x,y)=T[f(x,y)]$; point processing $s=T(r)$ |
| F2 | Negative | $s = L-1-r$ |
| F3 | Log | $s = c\log(1+r)$, $c$ constant, $r\ge 0$ |
| F4 | Power-law (gamma) | $s = c\,r^{\gamma}$ |
| F5 | Linear contrast stretch | $s = \dfrac{(r-r_{min})(L-1)}{r_{max}-r_{min}}$ |
| F6 | Normalized histogram | $p_r(r_k)=\dfrac{n_k}{MN}$, $\sum p_r(r_k)=1$ |
| F7 | Histogram equalization | $s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$ |
| F8 | Histogram matching | $G(z_q)=(L-1)\sum_{i=0}^{q}p_z(z_i)$, then $z_q=G^{-1}(s_k)$ |
| F9 | Linear filter (correlation) | $g(x,y)=\sum_{s=-a}^{a}\sum_{t=-b}^{b}w(s,t)\,f(x+s,y+t)$; 3x3: $R=\sum_{i=1}^{9}w_iz_i$ |
| F10 | Convolution | $g(x,y)=\sum_{s}\sum_{t}w(s,t)\,f(x-s,y-t)$ (same as correlation with $w$ rotated 180°) |
| F11 | Weighted average filter | $g(x,y)=\dfrac{\sum\sum w(s,t)f(x+s,y+t)}{\sum\sum w(s,t)}$ |
| F12 | Order-statistic filters | median, max, min of the neighborhood values |
| F13 | 1st derivative | $\dfrac{\partial f}{\partial x}=f(x+1)-f(x)$ |
| F14 | 2nd derivative | $\dfrac{\partial^2 f}{\partial x^2}=f(x+1)+f(x-1)-2f(x)$ |
| F15 | Laplacian | $\nabla^2 f=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$ |
| F16 | Laplacian sharpening | $g=f-\nabla^2 f$ (mask center negative); $g=f+\nabla^2 f$ (center positive) |
| F17 | Unsharp masking | $\text{mask}=f-\bar f$; $g=f+k\cdot\text{mask}$ ($k=1$) |
| F18 | High-boost | $f_{hb}=Af-\bar f=(A-1)f+f_s$, $A\ge 1$ |
| F19 | Gradient | $M=\sqrt{g_x^2+g_y^2}\approx\lvert g_x\rvert+\lvert g_y\rvert$; $\alpha=\tan^{-1}(g_y/g_x)$ |
| F20 | Prewitt | $g_x=(z_7+z_8+z_9)-(z_1+z_2+z_3)$; $g_y=(z_3+z_6+z_9)-(z_1+z_4+z_7)$ |
| F21 | Sobel | $g_x=(z_7+2z_8+z_9)-(z_1+2z_2+z_3)$; $g_y=(z_3+2z_6+z_9)-(z_1+2z_4+z_7)$ |
| F22 | Roberts | $g_x=z_9-z_5$; $g_y=z_8-z_6$ |
| F23 | Image averaging | $\bar g=\frac1K\sum_{i=1}^{K}g_i$; $\sigma^2_{\bar g}=\frac1K\sigma^2_{\eta}$ |
| F24 | Bit $n$ of pixel $r$ | $b_n=\lfloor r/2^n\rfloor \bmod 2$ |

---

## T1. Spatial domain basics

### Must-know
- **Spatial domain** = the image plane itself. We change the pixel values directly.
- **Frequency domain** = we change the Fourier transform of the image (Ch 4).
- **Image enhancement**: process an image so the result looks better or is more useful than the original **for a specific job**. There is no single "best" enhancement; it depends on the use.
- **Neighborhood**: a small square (3x3, 5x5) centered at $(x,y)$. The small matrix of weights is called a **mask** (also filter, kernel, template, window).
- **Point processing**: neighborhood is 1x1 (one pixel), so $s=T(r)$.

### Q: Elucidate $g(x,y)=T[f(x,y)]$ (2021 2c)
- $f(x,y)$: input image. $g(x,y)$: output (processed) image.
- $T$: an operator on $f$, defined over a **neighborhood** of $(x,y)$.
- How it works: put the center of the neighborhood on pixel $(x,y)$, apply $T$ to the pixels inside it, write the answer to $g(x,y)$. Move to the next pixel and repeat for every pixel.
- If the neighborhood is 1x1, $T$ becomes a **gray-level (intensity) transformation** $s=T(r)$, where $r$ = input gray level, $s$ = output gray level. Examples: contrast stretching, thresholding.
- If it is bigger (3x3 etc.), it is **mask processing / spatial filtering**. Examples: smoothing, sharpening.
- $T$ can also work on a set of images, for example averaging $K$ noisy images.

### Q: What are intensity transformations and spatial filtering? (2017 4a, 2018 5a, 2021 4a)
| | Intensity transformation | Spatial filtering |
|---|---|---|
| Works on | one pixel at a time (1x1) | a neighborhood (e.g. 3x3) around each pixel |
| Form | $s=T(r)$ | $g(x,y)=\sum\sum w(s,t)f(x+s,y+t)$ |
| Output depends on | only that pixel's value | the pixel and its neighbors |
| Examples | negative, log, gamma, contrast stretching, thresholding | averaging (smoothing), median, Laplacian, Sobel (sharpening) |
| Used for | contrast and brightness changes | noise removal, blurring, edge sharpening |

### Q: What is image enhancement? (2020 3a, first part)
Making an image more suitable than the original for a given application, for example brighter, higher contrast, sharper or less noisy. Two groups: spatial domain methods (work on pixels) and frequency domain methods (work on the Fourier transform).

---

## T2. Basic gray-level transformations: negative, log, power-law

Three basic types: **linear** (negative, identity), **logarithmic** (log, inverse log), **power-law** ($n$th power, $n$th root).

### Image negative
- Formula **(F2)**: $s=L-1-r$, $L$ = number of gray levels.
- It reverses the gray levels: black becomes white, white becomes black.
- Use: to see white or gray detail inside large dark areas, e.g. medical images (mammograms).
- Example: 8-bit ($L=256$), $r=50$: $s=255-50=205$.

### Log transformation
- Formula **(F3)**: $s=c\log(1+r)$, $c$ constant, $r\ge0$. The "+1" avoids $\log 0$.
- It **expands dark values** and **compresses bright values**. Inverse log does the opposite.
- Main use: **compress the dynamic range** of images with very large value ranges, e.g. a Fourier spectrum with values 0 to $1.5\times10^6$ is squeezed into 0 to 255 so we can see it.
- Example (8-bit, base 10):
  - $c = \dfrac{255}{\log_{10}(1+255)}=\dfrac{255}{2.408}=105.9$ (F3 with $r=255\Rightarrow s=255$)
  - $r=10$: $s=105.9\times\log_{10}(11)=105.9\times1.041=110$ (F3) → dark pixel lifted a lot
  - $r=200$: $s=105.9\times\log_{10}(201)=105.9\times2.303=244$ (F3) → bright pixel moved only a little

### Power-law (gamma) transformation
- Formula **(F4)**: $s=c\,r^\gamma$, $c,\gamma$ positive constants.
- $\gamma<1$: brightens (expands dark values), like log.
- $\gamma>1$: darkens (expands bright values).
- $\gamma=1$, $c=1$: identity ($s=r$).
- Example ($r$ normalized to [0,1], $c=1$, $r=0.5$):
  - $\gamma=0.4$: $s=0.5^{0.4}=0.758$ (F4) → brighter
  - $\gamma=2.5$: $s=0.5^{2.5}=0.177$ (F4) → darker

### Q: Write the general equation of log transformation. Why do we use it? (2024 4a, 2023 A-3a)
$s=c\log(1+r)$ where $c$ is a constant and $r\ge0$.
We use it because it spreads out the dark pixel values and squeezes the bright ones. So it compresses a very large dynamic range into the displayable range. Example: a Fourier spectrum (0 to $1.5\times10^6$) looks almost black on screen; after log transform its details become visible.

### Q: What is an image negative? Equation? (2022 3a)
An image negative reverses the gray levels, so dark becomes light and light becomes dark, like a photo negative. Equation: $s=L-1-r$. For 8-bit, $s=255-r$. Useful to see white/gray detail in mostly dark images.

### Q: Explain the method of gamma correction (2022 3b)
- Many devices (CRT monitors, printers, cameras) follow a power law: displayed intensity = (input voltage)$^\gamma$. For a CRT, $\gamma\approx1.8$ to $2.5$.
- With $\gamma=2.5$ the displayed image looks **darker** than it should.
- **Gamma correction**: before sending the image to the device, pre-process it with the inverse power: $s=r^{1/\gamma}$.
- Example: $\gamma=2.5$ → $s=r^{1/2.5}=r^{0.4}$. Then device output $=(r^{0.4})^{2.5}=r$, the correct image.
- Gamma correction is also important for showing images correctly on the web, where monitors differ.

### Q: Short notes on (i) negatives, (ii) log, (iii) power-law (2017 4b, 2021 4b)
- **(i) Negative**: $s=L-1-r$. Reverses gray levels. Shows detail in dark regions.
- **(ii) Log**: $s=c\log(1+r)$. Expands dark, compresses bright. Used for Fourier spectrum display.
- **(iii) Power-law**: $s=cr^\gamma$. $\gamma<1$ brightens, $\gamma>1$ darkens. Used for gamma correction and general contrast control. More flexible than log because we can pick any $\gamma$.

### Q: Deduce negative image generation from power-law transformation (2020 3b)
1. Power law: $s=c\,r^\gamma$ **(F4)**.
2. Put $\gamma=1$: $s=c\,r$. This is a straight line.
3. Put $c=1$: $s=r$, the identity line from $(0,0)$ to $(L-1,L-1)$.
4. The negative is the same straight line but **reversed**: feed the reversed gray level $(L-1-r)$ as input:
   $s=c\,(L-1-r)^\gamma$ with $c=1,\ \gamma=1$
5. So $s=L-1-r$, which is the negative **(F2)**.
6. With normalized levels ($0\le r\le1$): $s=(1-r)^1=1-r$.

So the negative is a power-law curve with $\gamma=1$, $c=1$ applied on the reversed gray scale. If we keep $\gamma\neq1$, we get a "negative with gamma", which reverses and also brightens/darkens.

---

## T3. Piecewise-linear transformations: contrast stretching, thresholding, slicing

### Contrast stretching
- Low-contrast images come from poor lighting, a small sensor range, or a wrong lens setting.
- Contrast stretching **increases the range of gray levels** used by the image.
- Shape is controlled by two points $(r_1,s_1)$ and $(r_2,s_2)$:
  - $r_1=s_1$ and $r_2=s_2$: identity (no change)
  - $r_1=r_2$, $s_1=0$, $s_2=L-1$: thresholding (binary output)
  - normally $r_1\le r_2$ and $s_1\le s_2$, so the function is single-valued and increasing (gray-level order is kept)

```
s ^           ____ (L-1)
  |          /
  |  s2 ___ /        steep middle part = more contrast
  |       /
  |  s1 _/
  |   _/
  +...r1....r2.....> r
```

### Thresholding
$s=0$ if $r<m$, $s=L-1$ if $r\ge m$. Output has only two levels (binary image).

### Gray-level (intensity) slicing
Highlight one range of gray levels $[A,B]$:
1. Approach 1: levels in $[A,B]$ → high value, all other levels → low value (binary result).
2. Approach 2: levels in $[A,B]$ → bright, all other levels **unchanged**.
Use: highlight major blood vessels in an angiogram, water in satellite images, flaws in X-ray images.

### Bit-plane slicing
- An 8-bit pixel = 8 bits. So the image = **8 binary images (bit planes)**, plane 0 (LSB) to plane 7 (MSB).
- Example: pixel $194=128+64+2=11000010_2$. Plane 7 = 1, plane 6 = 1, plane 1 = 1, others 0 **(F24)**.
- Higher planes (7, 6, 5, 4) hold most of the visually important data. Lower planes hold fine detail that looks like noise.
- Plane 7 alone = image thresholded at 128 (pixel $\ge128$ → 1).
- Uses: see how much each bit matters, decide how many bits are needed, **image compression**.

### Q: What is contrast stretching? Give two examples (2020 3a)
Contrast stretching increases the dynamic range of gray levels so a low-contrast image uses the full range [0, L-1].
- **Example 1 (full linear stretch)**: an 8-bit image uses only 50 to 100. Map $r_{min}=50\to0$, $r_{max}=100\to255$.
  - $r=75$: $s=\dfrac{(75-50)\times255}{100-50}=\dfrac{25\times255}{50}=127.5\approx128$ **(F5)**
  - $r=100$: $s=\dfrac{50\times255}{50}=255$ **(F5)**
- **Example 2 (limiting case, thresholding)**: set $r_1=r_2=m$, $s_1=0$, $s_2=L-1$. Every pixel below $m$ becomes black, others white.

### Q: Differences: (i) contrast stretching vs thresholding, (ii) gray-level vs bit-plane slicing (2019 4a)
| Contrast stretching | Thresholding |
|---|---|
| Output has many gray levels | Output has only 2 levels (binary) |
| Gentle slope in middle part | Vertical jump at one value $m$ |
| Keeps detail, improves contrast | Separates object from background |
| General case | Limiting case of stretching ($r_1=r_2$, $s_1=0$, $s_2=L-1$) |

| Gray-level slicing | Bit-plane slicing |
|---|---|
| Highlights a **range of gray values** | Highlights a **bit position** of the pixel values |
| Result: one image showing the chosen range | Result: 8 binary images (one per bit) |
| Used to find features with known gray range (blood vessels, water) | Used to judge bit importance and for compression |

### Q: Which bit plane to binarize at threshold 128? To compress 75%, which planes to discard and why? (2023 A-3b)
- **Bit plane 7 (MSB)**. Its bit is 1 exactly when the pixel is $\ge128$, so plane 7 alone is the image thresholded at 128.
- **75% compression** of an 8-bit image: keep $8\times0.25=2$ planes. Keep planes **7 and 6**, discard planes **0 to 5**.
- Why: lower-order planes carry only fine detail (they look like random noise), while the high-order planes hold most of the visible structure. So the image still looks similar.

### Q: Which bit plane to binarize at threshold 64? For 50% compression, which planes to discard? (2024 4b)
- **Bit plane 6** (weight $2^6=64$). In an image with values below 128 (7-bit range), plane 6 is the top bit, so it is 1 exactly when the pixel is $\ge64$.
  Note for a full 8-bit image: "$\ge64$" exactly = plane 7 OR plane 6, because values 128 to 191 have bit 6 = 0. Write this one line to show you understand.
- **50% compression**: keep $8\times0.5=4$ planes. Keep **7, 6, 5, 4**; discard the lower-order planes **0, 1, 2, 3**. They hold little visual information.

### Q: What is bit-plane slicing? Explain with example (2017 4c, 2021 4c)
Bit-plane slicing splits an image into its bit planes. For an 8-bit image there are 8 planes, from plane 0 (least significant bit) to plane 7 (most significant bit). Each plane is a binary image.
Example: a pixel of value 194 = 11000010. It puts a 1 in planes 7, 6 and 1 and a 0 in the others. Doing this for every pixel gives 8 binary images. Planes 7 to 4 show the main shapes. Planes 3 to 0 look like noise. So we can store only the top planes to compress the image.

### Q: Effect on the histogram of setting lower-order planes to zero? Higher-order planes? (2018 1a, 2022 4a)
- **Lower-order planes set to 0** (say planes 0 to 3):
  - Every value becomes a multiple of 16 (e.g. 37 → 32). Fewer distinct gray levels remain.
  - Histogram: the counts of nearby levels pile up into fewer bins. It becomes a set of **tall spikes with gaps** between them.
  - The overall shape and position of the histogram stay about the same. The image looks almost the same (maybe slight false contouring).
- **Higher-order planes set to 0** (say planes 4 to 7):
  - Every value falls into the small range 0 to 15. The image becomes very dark.
  - Histogram: everything is **squeezed to the far left (dark end)**. Values that differed only in their high bits now fall into the same bins.
  - Large changes in appearance, because the important visual data is lost.

---

## T4. Histogram processing

### Must-know
- **Histogram**: $h(r_k)=n_k$, where $n_k$ = number of pixels with gray level $r_k$.
- **Normalized histogram** **(F6)**: $p(r_k)=n_k/MN$. It is the probability of level $r_k$. All values add up to 1.

### Q: How do you identify a dark, bright, low-contrast or high-contrast image from its histogram? (2024 4c, 2023 A-3c)
| Image | Histogram looks like |
|---|---|
| Dark | bars bunched on the **left** (low gray levels) |
| Bright | bars bunched on the **right** (high gray levels) |
| Low contrast | **narrow** histogram, bunched in a small range (often in the middle) |
| High contrast | **spread over the whole range** [0, L-1], fairly even |

```
Dark          Bright        Low contrast   High contrast
|||.          .|||             .||.        |.|.|.|.|.|
0     L-1     0     L-1     0      L-1     0       L-1
```

### Histogram equalization (HE)
- Goal: spread the gray levels so the histogram becomes (about) uniform → **higher contrast automatically**, with no parameters.
- Uses the cumulative distribution (CDF) as the mapping **(F7)**: $s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$.
- Conditions on $T(r)$: (a) single-valued and monotonically increasing (keeps gray-level order); (b) $0\le T(r)\le L-1$ (output stays in range).

### Q: What is a histogram? Explain histogram equalization. Steps? How does it help? (2020 4a, 2019 4b, also "define" in 2021 4d, 2017 4d)
**Histogram**: a plot of how many pixels have each gray level, $h(r_k)=n_k$.
**Histogram equalization**: a transformation that uses the cumulative histogram to spread the gray levels over the full range so the output histogram is close to uniform.
**Steps**:
1. Count pixels of each level: $n_k$.
2. Normalize: $p_r(r_k)=n_k/MN$ **(F6)**.
3. Find the running (cumulative) sum $\sum_{j=0}^{k}p_r(r_j)$.
4. Multiply by $(L-1)$: $s_k=(L-1)\times$ cumulative sum **(F7)**.
5. Round $s_k$ to the nearest integer.
6. Replace every pixel of level $r_k$ by $s_k$.
7. Build the new histogram (levels that map to the same $s_k$ are added together).

**How it helps**: crowded gray levels get pulled apart and the full range is used. So a dark, bright or washed-out image gets better contrast. It is fully automatic.

### Q: Why does discrete histogram equalization not, in general, give a flat histogram? (2016 2a)
1. In the continuous case the CDF mapping gives a perfectly uniform PDF.
2. Digital images have **discrete levels**. HE maps every pixel of one input level to **one** output level. It can never split the pixels of one level into several levels.
3. After **rounding**, several input levels can map to the **same** output level, so their counts add up into one tall bar. Some output levels get no pixels at all (gaps).
4. So the result is only **spread out** over the range, not flat.
Example: in Q 2016 2(b) below, the output has counts 3, 3, 3, 3, 2, 2 at levels 1, 3, 4, 5, 6, 7 and zero at 0 and 2. Not flat.

### Q: HE of 3-bit 64x64 image, table with 790, 1023, ... (2017 4d, 2018 1b, 2021 4d, 2022 4b)
Given $L=8$, $MN=4096$.

**Step 1: Original histogram**

```
p_r(r_k)
0.25 |    ██
0.20 | ██ ██ ██
0.15 | ██ ██ ██ ██
0.10 | ██ ██ ██ ██
0.05 | ██ ██ ██ ██ ██ ██
0.00 +=========================> r_k
       0  1  2  3  4  5  6  7
     .19 .25 .21 .16 .08 .06 .03 .02
```

**Step 2: Transformation function** using **(F7)** $s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)=7\sum_{j=0}^{k}p_r(r_j)$

| $r_k$ | $n_k$ | $p_r(r_k)$ (F6) | Cumulative sum | $s_k=7\times$cum (F7) | Rounded $s_k$ |
|---|---|---|---|---|---|
| 0 | 790 | 0.19 | 0.19 | $7(0.19)=1.33$ | 1 |
| 1 | 1023 | 0.25 | 0.19+0.25=0.44 | $7(0.44)=3.08$ | 3 |
| 2 | 850 | 0.21 | 0.44+0.21=0.65 | $7(0.65)=4.55$ | 5 |
| 3 | 656 | 0.16 | 0.65+0.16=0.81 | $7(0.81)=5.67$ | 6 |
| 4 | 329 | 0.08 | 0.81+0.08=0.89 | $7(0.89)=6.23$ | 6 |
| 5 | 245 | 0.06 | 0.89+0.06=0.95 | $7(0.95)=6.65$ | 7 |
| 6 | 122 | 0.03 | 0.95+0.03=0.98 | $7(0.98)=6.86$ | 7 |
| 7 | 81 | 0.02 | 0.98+0.02=1.00 | $7(1.00)=7.00$ | 7 |

Line by line: $s_0=7(0.19)=1.33\to1$; $s_1=7(0.19+0.25)=3.08\to3$; $s_2=7(0.19+0.25+0.21)=4.55\to5$; $s_3=7(0.81)=5.67\to6$; $s_4=7(0.89)=6.23\to6$; $s_5=7(0.95)=6.65\to7$; $s_6=7(0.98)=6.86\to7$; $s_7=7(1.00)=7.00\to7$.

Mapping: $0\to1,\ 1\to3,\ 2\to5,\ 3\to6,\ 4\to6,\ 5\to7,\ 6\to7,\ 7\to7$.

**Step 3: Equalized histogram** (add counts of levels that map together)

| $s_k$ | from $r_k$ | $n$ | $p_s(s_k)=n/4096$ |
|---|---|---|---|
| 0 | none | 0 | 0 |
| 1 | 0 | 790 | 0.19 |
| 2 | none | 0 | 0 |
| 3 | 1 | 1023 | 0.25 |
| 4 | none | 0 | 0 |
| 5 | 2 | 850 | 0.21 |
| 6 | 3, 4 | 656+329 = 985 | 0.24 |
| 7 | 5, 6, 7 | 245+122+81 = 448 | 0.11 |

```
p_s(s_k)
0.25 |       ██
0.20 |    ██ ██    ██ ██
0.15 |    ██ ██    ██ ██
0.10 |    ██ ██    ██ ██ ██
0.05 |    ██ ██    ██ ██ ██
0.00 +=========================> s_k
       0  1  2  3  4  5  6  7
          .19   .25   .21 .24 .11
```
The histogram now covers levels 1 to 7 and is more spread out (not perfectly flat, see 2016 2a).

### Histogram matching (specification)
- **Definition**: instead of a uniform histogram, we **choose the shape** of the histogram we want, and transform the image so its histogram matches it. Use it when HE gives a poor result (e.g. a very dark image with a big spike near 0 becomes washed out after HE).
- **Procedure** **(F7, F8)**:
  1. Equalize the input: $s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$, round.
  2. From the specified histogram $p_z(z_i)$ compute $G(z_q)=(L-1)\sum_{i=0}^{q}p_z(z_i)$, round.
  3. For each $s_k$, find the $z_q$ whose $G(z_q)$ is closest to $s_k$ (this is $z=G^{-1}(s)$).
  4. Map every $r_k$ to that $z_q$.

### Q: What is histogram matching? (2018 1b, 2022 4b)
Answer with the definition and procedure above, then do the equalization table above (that is what the question's table asks for).
If the examiner also gives a specified histogram, use this worked example (Gonzalez's standard one for the same table). Specified $p_z$: $z_0..z_7 = 0, 0, 0, 0.15, 0.20, 0.30, 0.20, 0.15$.

| $z_q$ | $p_z$ | cum | $G(z_q)=7\times$cum (F8) | rounded |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 2 | 0 | 0 | 0 | 0 |
| 3 | 0.15 | 0.15 | 1.05 | 1 |
| 4 | 0.20 | 0.35 | 2.45 | 2 |
| 5 | 0.30 | 0.65 | 4.55 | 5 |
| 6 | 0.20 | 0.85 | 5.95 | 6 |
| 7 | 0.15 | 1.00 | 7.00 | 7 |

Match $s_k$ (from HE table) to closest $G(z_q)$ (step 3):
- $s_0=1\to G=1\to z=3$; $s_1=3\to$ closest $G=2\to z=4$; $s_2=5\to z=5$; $s_3=6\to z=6$; $s_4=6\to z=6$; $s_5=s_6=s_7=7\to z=7$.
- Final map: $r: 0,1,2,3,4,5,6,7 \to z: 3,4,5,6,6,7,7,7$.
- Resulting histogram: $z_3=790\,(0.19)$, $z_4=1023\,(0.25)$, $z_5=850\,(0.21)$, $z_6=985\,(0.24)$, $z_7=448\,(0.11)$.

### Q: Apply HE to the 4x4 3-bit image (2016 2b)
```
0 0 0 4
1 1 1 5
2 2 2 6
3 3 3 7
```
$L=8$, $MN=16$.

| $r_k$ | $n_k$ | $p_r=n_k/16$ (F6) | Cumulative | $s_k=7\times$cum (F7) | Rounded |
|---|---|---|---|---|---|
| 0 | 3 | 0.1875 | 3/16 = 0.1875 | $7\times3/16=1.3125$ | 1 |
| 1 | 3 | 0.1875 | 6/16 = 0.375 | $7\times6/16=2.625$ | 3 |
| 2 | 3 | 0.1875 | 9/16 = 0.5625 | $7\times9/16=3.9375$ | 4 |
| 3 | 3 | 0.1875 | 12/16 = 0.75 | $7\times12/16=5.25$ | 5 |
| 4 | 1 | 0.0625 | 13/16 = 0.8125 | $7\times13/16=5.6875$ | 6 |
| 5 | 1 | 0.0625 | 14/16 = 0.875 | $7\times14/16=6.125$ | 6 |
| 6 | 1 | 0.0625 | 15/16 = 0.9375 | $7\times15/16=6.5625$ | 7 |
| 7 | 1 | 0.0625 | 16/16 = 1 | $7\times1=7$ | 7 |

Mapping: $0\to1,\ 1\to3,\ 2\to4,\ 3\to5,\ 4\to6,\ 5\to6,\ 6\to7,\ 7\to7$.

Output image (replace each pixel using the mapping):
```
1 1 1 6
3 3 3 6
4 4 4 7
5 5 5 7
```
New histogram: level 1: 3, level 3: 3, level 4: 3, level 5: 3, level 6: 2, level 7: 2 (levels 0 and 2 empty). The input used 0 to 7 but was crowded at 0 to 3 (75% of pixels). Now those pixels are spread over 1 to 5, so contrast is better.

---

## T5. Arithmetic operations and histograms

### Must-know
- Arithmetic/logic operations work **pixel by pixel** between two images.
- **Subtraction** $g=f-h$: shows differences (e.g. digital subtraction angiography, change detection). Result range $-255$ to $255$, so rescale: add 255 then divide by 2, or $(g-\min)\times255/\max$.
- **Averaging** $K$ noisy images **(F23)**: noise variance drops by $1/K$. Used in astronomy.
- **AND / OR**: masking, to select a region of interest (ROI). **NOT**: same as negative.

### Q: Two images $f$ and $g$ have histograms $h_f$, $h_g$. Give the conditions under which you can find the histograms of $f+g$, $f-g$, $f\times g$, $f\div g$ (2019 4c)
**Key idea**: a histogram only counts values. It throws away **where** each value is. The value of $f+g$ at a pixel depends on which value of $f$ meets which value of $g$ at the **same** pixel. So in general we **cannot** get the result's histogram from $h_f$ and $h_g$ alone. We can do it only in these cases:

**Condition 1: one image is constant**, $g(x,y)=c$ everywhere.
1. $f+c$: every bar moves **right** by $c$. $h_{f+c}(r)=h_f(r-c)$.
2. $f-c$: every bar moves **left** by $c$. $h_{f-c}(r)=h_f(r+c)$.
3. $f\times c$: bar at $r$ moves to $c\,r$ (same heights, spread out). $h(r)=h_f(r/c)$.
4. $f\div c$: bar at $r$ moves to $r/c$ (squeezed). $h(r)=h_f(c\,r)$, $c\neq0$.
(Results must be clipped/rounded to [0, L-1].)

**Condition 2: $f$ and $g$ are statistically independent** (the value of $f$ at a pixel tells nothing about $g$ there). Treat normalized histograms as probabilities $p_f$, $p_g$:
1. $f+g$: $p_{f+g}(z)=\sum_r p_f(r)\,p_g(z-r)$ (convolution of the two histograms).
2. $f-g$: $p_{f-g}(z)=\sum_r p_f(r)\,p_g(r-z)$ (correlation of the two histograms).
3. $f\times g$: $p_{f\times g}(z)=\sum_{r\cdot q=z}p_f(r)\,p_g(q)$ (add all pairs whose product is $z$).
4. $f\div g$: $p_{f\div g}(z)=\sum_{r/q=z}p_f(r)\,p_g(q)$, $q\neq0$.

Small example for $f+g$: $f$ has levels {0, 1}, each 0.5; $g$ the same.
$p(0)=0.5\times0.5=0.25$; $p(1)=0.5\times0.5+0.5\times0.5=0.5$; $p(2)=0.5\times0.5=0.25$.

---

## T6. Spatial filtering mechanics: response, borders, correlation, convolution

### Must-know
- **Spatial filtering**: slide a mask over the image. At each pixel, multiply mask weights by the pixels under them and add (linear filter), or apply a rule like median (nonlinear filter). The result is the new value of the center pixel.
- **Linear filter**: output = sum of products. **Nonlinear filter**: output depends on ordering/conditions (median, max, min).
- Mask size $m\times n$, usually odd, so $a=(m-1)/2$, $b=(n-1)/2$.

### Q: Define spatial filtering. Give the response of linear filtering with a 3x3 mask $w$ at $(x,y)$ (2023 A-3d)
Spatial filtering means moving a mask (small weight matrix) from pixel to pixel and computing a new value for the center pixel from its neighborhood.
Response of a 3x3 linear filter **(F9)**:
$$
\begin{aligned}
R=g(x,y)&=w(-1,-1)f(x-1,y-1)+w(-1,0)f(x-1,y)+w(-1,1)f(x-1,y+1)\\
&+w(0,-1)f(x,y-1)+w(0,0)f(x,y)+w(0,1)f(x,y+1)\\
&+w(1,-1)f(x+1,y-1)+w(1,0)f(x+1,y)+w(1,1)f(x+1,y+1)
\end{aligned}
$$
Short form: $R=\sum_{s=-1}^{1}\sum_{t=-1}^{1}w(s,t)f(x+s,y+t)=\sum_{i=1}^{9}w_iz_i$.
The center weight $w(0,0)$ sits on $f(x,y)$.

### Q: What can we do to filter the border pixels? (2024 4e, 2023 A-3e)
At the border, part of the mask falls outside the image. Options:
1. **Do not process** pixels closer than $(n-1)/2$ to the border. Output is a bit smaller.
2. **Zero padding**: add rows and columns of 0s around the image. (Can make dark borders.)
3. **Replicate padding**: copy the border pixel values outward.
4. **Mirror padding**: reflect the image at its border.
5. Use only the part of the mask that is inside the image.

### Q: Why do you need to pad 0s before correlation/convolution? (2016 3c)
So that the mask can be placed on **every** pixel, including the first and last ones, and every value of $f$ meets every value of $w$. For a mask of size $m$, pad $m-1$ zeros on each side for the full result (or $(m-1)/2$ for a same-size result).

### Correlation vs convolution
- **Correlation**: slide the mask as it is and compute sum of products **(F9)**.
- **Convolution**: first **rotate the mask by 180°**, then do the same sliding sum of products **(F10)**.
- Unit impulse: a signal that is 1 at one place and 0 everywhere else.
  - Correlation with an impulse gives a **180°-rotated copy** of $w$.
  - Convolution with an impulse gives an **exact copy** of $w$ at the impulse location. This is why convolution is the basis of linear system theory.

### Q: Differentiate between correlation and convolution (2016 3a, 2020 6e, 2017 5a, 2022 4c)
| Correlation | Convolution |
|---|---|
| Mask is used as it is | Mask is rotated 180° first |
| $\sum\sum w(s,t)f(x+s,y+t)$ | $\sum\sum w(s,t)f(x-s,y-t)$ |
| With an impulse, gives rotated copy of $w$ | With an impulse, gives exact copy of $w$ |
| Used for template matching (finding a pattern) | Used for linear filtering, system response |
| Not commutative | Commutative ($f*w=w*f$) |
| Same result as convolution if mask is symmetric | Same result as correlation if mask is symmetric |

### Q: Correlation and convolution: $f$ = 0 0 0 1 0 0 0 0, $w$ = 1 2 3 2 8 (2017 5a, 2018 1c, 2022 4c)
Mask size $m=5$, so pad $m-1=4$ zeros on each side.

**Correlation (F9)**, mask as it is: `1 2 3 2 8`
```
Padded f:  0 0 0 0 | 0 0 0 1 0 0 0 0 | 0 0 0 0
index:     0 1 2 3   4 5 6 7 8 9 10 11  12 13 14 15
```
The only nonzero value of $f$ is the 1 at padded index 7. At position $k$ the mask covers indices $k$ to $k+4$, so the sum = (mask value sitting on index 7).

| Position $k$ | Mask covers | Mask value on the 1 | Output |
|---|---|---|---|
| 0, 1, 2 | 0..6 | none | 0 |
| 3 | 3..7 | 5th value = 8 | $8\times1=8$ |
| 4 | 4..8 | 4th value = 2 | $2\times1=2$ |
| 5 | 5..9 | 3rd value = 3 | $3\times1=3$ |
| 6 | 6..10 | 2nd value = 2 | $2\times1=2$ |
| 7 | 7..11 | 1st value = 1 | $1\times1=1$ |
| 8 to 11 | 8..15 | none | 0 |

- Full correlation: `0 0 0 8 2 3 2 1 0 0 0 0`
- Same-size (crop $(m-1)/2=2$ from each end): `0 8 2 3 2 1 0 0`
- Note: it is $w$ **rotated 180°**.

**Convolution (F10)**: rotate $w$ by 180°: `8 2 3 2 1`, then slide the same way.

| Position $k$ | Rotated mask value on the 1 | Output |
|---|---|---|
| 3 | 5th = 1 | 1 |
| 4 | 4th = 2 | 2 |
| 5 | 3rd = 3 | 3 |
| 6 | 2nd = 2 | 2 |
| 7 | 1st = 8 | 8 |
| others | none | 0 |

- Full convolution: `0 0 0 1 2 3 2 8 0 0 0 0`
- Same-size: `0 1 2 3 2 8 0 0`
- Note: it is an **exact copy** of $w$ at the impulse location.

### Q: Correlation and convolution: $f$ = 0 0 0 0 1 0 0 0, $w$ = 8 7 6 5 4 (2016 3b)
Pad 4 zeros on each side. The 1 is now at padded index 8. At position $k$ the mask covers $k$ to $k+4$.

**Correlation (F9)**, mask `8 7 6 5 4`:

| $k$ | Mask value on the 1 | Output |
|---|---|---|
| 0 to 3 | none | 0 |
| 4 | 5th = 4 | 4 |
| 5 | 4th = 5 | 5 |
| 6 | 3rd = 6 | 6 |
| 7 | 2nd = 7 | 7 |
| 8 | 1st = 8 | 8 |
| 9 to 11 | none | 0 |

- Full: `0 0 0 0 4 5 6 7 8 0 0 0`
- Same-size (crop 2 each end): `0 0 4 5 6 7 8 0`

**Convolution (F10)**: rotated mask `4 5 6 7 8`:

| $k$ | Rotated value on the 1 | Output |
|---|---|---|
| 4 | 5th = 8 | 8 |
| 5 | 4th = 7 | 7 |
| 6 | 3rd = 6 | 6 |
| 7 | 2nd = 5 | 5 |
| 8 | 1st = 4 | 4 |
| others | none | 0 |

- Full: `0 0 0 0 8 7 6 5 4 0 0 0`
- Same-size: `0 0 8 7 6 5 4 0` (copy of $w$ centered at the impulse).

### Q: In 2-D convolution, rotating by 180° = flipping the mask along one axis and then the other. How? (2016 3d)
- Rotation by 180°: $w(s,t)\to w(-s,-t)$.
- Flip up-down (along the horizontal axis): $w(s,t)\to w(-s,t)$.
- Then flip left-right (along the vertical axis): $w(-s,t)\to w(-s,-t)$.
- Both flips together give $w(-s,-t)$, which is the 180° rotation.

Example:
```
Original        Flip up-down     Then left-right   (= 180° rotation)
1 2 3           7 8 9            9 8 7
4 5 6    ==>    4 5 6    ==>     6 5 4
7 8 9           1 2 3            3 2 1
```

---

## T7. Smoothing filters (linear and order-statistic)

### Must-know
- **Smoothing** = blurring + noise reduction. Removes small details before extracting large objects, and bridges small gaps.
- **Averaging (box) filter**: all weights equal. 3x3: $\frac19\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$.
- **Weighted average**: center weighted more: $\frac1{16}\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix}$. Less blurring.
- Rule: weights are divided by their **sum** so the total is 1 **(F11)**. Then flat areas keep their brightness.
- Side effect: **edges get blurred**.
- **Order-statistic (nonlinear) filters** **(F12)**: sort the neighborhood values, then pick:
  - **Median**: middle value. Best for salt-and-pepper (impulse) noise. Less blurring.
  - **Max**: largest value. Finds bright points, removes **pepper** (dark) noise.
  - **Min**: smallest value. Finds dark points, removes **salt** (bright) noise.

### Q: Define mean filter, max filter, min filter and median filter (2022 6d)
- **Mean filter**: replaces a pixel by the **average** of the pixels in its neighborhood. $g=\frac1{mn}\sum f$. Reduces random (Gaussian) noise but blurs edges.
- **Max filter**: replaces a pixel by the **largest** value in its neighborhood. Brightens; removes pepper (black) noise.
- **Min filter**: replaces a pixel by the **smallest** value in its neighborhood. Darkens; removes salt (white) noise.
- **Median filter**: replaces a pixel by the **middle** value after sorting the neighborhood. Removes salt-and-pepper noise and keeps edges sharp.

### Q: Averaging filter on 5x5 patch, output at center pixel (2024 4d)
$$f=\begin{bmatrix}10&20&30&40&40\\15&25&35&45&45\\20&30&40&50&50\\25&35&45&55&55\\25&35&45&55&55\end{bmatrix},\quad h=\frac19\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$$
1. Center pixel is at row 2, column 2: value 40.
2. Its 3x3 neighborhood: $\begin{bmatrix}25&35&45\\30&40&50\\35&45&55\end{bmatrix}$
3. Sum of products (F9) with all weights $\frac19$: $g=\frac19(25+35+45+30+40+50+35+45+55)$
4. Row sums: $25+35+45=105$; $30+40+50=120$; $35+45+55=135$
5. Total: $105+120+135=360$
6. $g=\frac{360}{9}=40$ (F11)

**Output at center = 40.** (Values change smoothly here, so the average equals the center value.)

### Q: 3x3 max and min filters on the center pixel (2024 6c)
```
123 125 126 130 140
122 124 126 127 135
118 120 150 125 134
119 115 119 123 133
111 116 110 120 130
```
1. Center pixel = 150. Its 3x3 neighborhood: `124 126 127 / 120 150 125 / 115 119 123`
2. Sort (F12): 115, 119, 120, 123, 124, 125, 126, 127, 150
3. **Max filter** = largest = **150** (center unchanged)
4. **Min filter** = smallest = **115** (center replaced by 115)
5. (Extra, if asked) Median = 5th value = 124. So the median filter removes the bright spike 150.

### Q: Apply a median filter to the image (2020 4b)
```
1 2 3
6 5 4
7 3 1
```
**Center pixel (the full-neighborhood answer):**
1. Neighborhood = all 9 values: 1, 2, 3, 6, 5, 4, 7, 3, 1
2. Sort (F12): 1, 1, 2, 3, 3, 4, 5, 6, 7
3. Median = 5th value = **3**. So center 5 becomes 3.

**Whole image with zero padding** (if the full output is asked):
```
0 0 0 0 0
0 1 2 3 0
0 6 5 4 0
0 7 3 1 0
0 0 0 0 0
```
| Pixel | 3x3 values | Sorted | Median |
|---|---|---|---|
| (0,0) | 0 0 0 0 1 2 0 6 5 | 0 0 0 0 0 1 2 5 6 | 0 |
| (0,1) | 0 0 0 1 2 3 6 5 4 | 0 0 0 1 2 3 4 5 6 | 2 |
| (0,2) | 0 0 0 2 3 0 5 4 0 | 0 0 0 0 0 2 3 4 5 | 0 |
| (1,0) | 0 1 2 0 6 5 0 7 3 | 0 0 0 1 2 3 5 6 7 | 2 |
| (1,1) | 1 2 3 6 5 4 7 3 1 | 1 1 2 3 3 4 5 6 7 | 3 |
| (1,2) | 2 3 0 5 4 0 3 1 0 | 0 0 0 1 2 3 3 4 5 | 2 |
| (2,0) | 0 6 5 0 7 3 0 0 0 | 0 0 0 0 0 3 5 6 7 | 0 |
| (2,1) | 6 5 4 7 3 1 0 0 0 | 0 0 0 1 3 4 5 6 7 | 3 |
| (2,2) | 5 4 0 3 1 0 0 0 0 | 0 0 0 0 0 1 3 4 5 | 0 |

Output:
```
0 2 0
2 3 2
0 3 0
```
If borders are left unprocessed instead: `1 2 3 / 6 3 4 / 7 3 1`.

### Q: How does an averaging / low-pass filter reduce random noise? (2016 4a)
Random noise makes sudden, random jumps up and down in pixel values (sharp transitions). The averaging filter replaces each pixel by the mean of its neighbors. The random positive and negative noise values **cancel out** when added, because noise has zero average. So the noise spread (variance) gets smaller; averaging $K$ independent values cuts the variance to $\sigma^2/K$ **(F23)**. The cost is that edges, which are also sharp transitions, get blurred.

### Q: Which coefficient to multiply to make this a smoothing filter? (2016 4b)
```
4 4 4
1 1 1
2 2 2
```
1. A smoothing mask must have weights that add up to 1 **(F11)**.
2. Sum of weights $=(4+4+4)+(1+1+1)+(2+2+2)=12+3+6=21$
3. Multiply by **$\frac1{21}$**.

### Q: What happens if the mean filter is applied again and again? The median filter? Show with a 1-D example (2019 5a)
- **Mean, repeated**: each pass blurs more. Edges spread wider and wider. In the end the image tends to a **constant** (its overall average). All detail is lost.
- **Median, repeated**: after one or a few passes the signal **stops changing** (it reaches a "root" signal). Spikes are gone, but edges stay sharp.

1-D example, 3-point window, border values repeated. $f$ = `0 0 9 0 0 6 6 6` (a spike 9 and a step 0→6).

Mean, pass 1 (F11 with weights 1/3):
- $x_0$: $(0+0+0)/3=0$
- $x_1$: $(0+0+9)/3=3$
- $x_2$: $(0+9+0)/3=3$
- $x_3$: $(9+0+0)/3=3$
- $x_4$: $(0+0+6)/3=2$
- $x_5$: $(0+6+6)/3=4$
- $x_6$: $(6+6+6)/3=6$
- $x_7$: $(6+6+6)/3=6$
- Result: `0 3 3 3 2 4 6 6` (spike spread out, step blurred)

Mean, pass 2 on `0 3 3 3 2 4 6 6`:
- $x_0$: $(0+0+3)/3=1$; $x_1$: $(0+3+3)/3=2$; $x_2$: $(3+3+3)/3=3$; $x_3$: $(3+3+2)/3=2.67$; $x_4$: $(3+2+4)/3=3$; $x_5$: $(2+4+6)/3=4$; $x_6$: $(4+6+6)/3=5.33$; $x_7$: $(6+6+6)/3=6$
- Result: `1 2 3 2.67 3 4 5.33 6` (keeps smoothing toward one slow slope, then a constant)

Median, pass 1 (F12):
- $x_0$: med(0,0,0)=0; $x_1$: med(0,0,9)=0; $x_2$: med(0,9,0)=0; $x_3$: med(9,0,0)=0; $x_4$: med(0,0,6)=0; $x_5$: med(0,6,6)=6; $x_6$: med(6,6,6)=6; $x_7$: 6
- Result: `0 0 0 0 0 6 6 6` (spike removed, step still sharp)

Median, pass 2: same values → `0 0 0 0 0 6 6 6`. **No change any more.**

### Q: What is smoothing? Which filter works best for salt-and-pepper noise and why? (2019 6b)
**Smoothing** reduces noise and small unwanted details by replacing each pixel with a value computed from its neighbors (for example the average). It blurs the image slightly.
**Best for salt-and-pepper: the median filter.**
Why:
1. Salt and pepper pixels are extreme values (0 or 255). When the neighborhood is sorted they go to the two ends of the list, and the median picks a normal value from the middle. So the noise is removed completely.
2. The mean filter cannot remove them. It averages the 255 into its neighbors and makes a gray blob.
3. The median always outputs a value that really exists in the neighborhood, so it blurs edges much less than an averaging filter of the same size.

### Q: Differentiate between image smoothing and curve fitting (2018 8a)
| Image smoothing | Curve fitting |
|---|---|
| Works **locally**: each output pixel uses only its small neighborhood | Works **globally**: one function is fitted to all data points |
| Output is a new set of pixel values, no equation | Output is a mathematical equation (e.g. a polynomial by least squares) |
| Goal: remove noise / blur detail | Goal: describe the data trend with a model |
| Done with masks (average, median) | Done by minimizing the error between curve and data |
| Cannot predict values outside the data | Can interpolate and extrapolate |

---

## T8. Sharpening: 1st and 2nd derivatives

### Must-know
- **Sharpening** highlights fine detail and edges, or brings back detail that was blurred. Done by **spatial differentiation** (derivatives). Smoothing = averaging (like integration); sharpening = differencing.
- Applications: electronic printing, medical imaging, industrial inspection, autonomous guidance in military systems.
- 1st derivative **(F13)**: $f(x+1)-f(x)$. 2nd derivative **(F14)**: $f(x+1)+f(x-1)-2f(x)$.

### Q: What is sharpening? Why is it used? (2022 3c)
Sharpening makes edges and fine details stand out by boosting sudden intensity changes. It is done with derivative filters like the Laplacian or gradient (Sobel).
Used to: (1) highlight fine detail, (2) recover detail that got blurred (by the camera or by smoothing), (3) help in printing, medical imaging, industrial inspection and military target guidance.

### Q: Differentiate 1st and 2nd order derivatives with at least three properties (2016 4d)
| Property | 1st derivative | 2nd derivative |
|---|---|---|
| Flat (constant) area | zero | zero |
| Onset of a ramp or step | nonzero | nonzero |
| Along a ramp | **nonzero** (constant) | **zero** |
| Edges produced | **thick** edges | **thin** edges (finer) |
| Response to a step | strong single response | **double response** (+ and −), a zero crossing marks the edge |
| Fine detail (thin lines, points) | weaker | **stronger** response |
| Noise | less sensitive | more sensitive |
| Typical operator | gradient (Sobel, Prewitt) | Laplacian |

### Q: Scan line 6 6 6 6 5 4 3 2 1 1 1 1 1 1 6 6 6 6 6: find 1st and 2nd derivatives and visualize (2017 8d, 2018 6b, 2021 8d, 2022 5b)
1st: $f'(x)=f(x+1)-f(x)$ **(F13)**. 2nd: $f''(x)=f(x+1)+f(x-1)-2f(x)$ **(F14)**.

| $x$ | $f(x)$ | 1st: $f(x+1)-f(x)$ (F13) | 2nd: $f(x+1)+f(x-1)-2f(x)$ (F14) |
|---|---|---|---|
| 0 | 6 | 6−6 = 0 | (no left neighbor) |
| 1 | 6 | 6−6 = 0 | 6+6−12 = 0 |
| 2 | 6 | 6−6 = 0 | 6+6−12 = 0 |
| 3 | 6 | 5−6 = **−1** | 5+6−12 = **−1** |
| 4 | 5 | 4−5 = −1 | 4+6−10 = 0 |
| 5 | 4 | 3−4 = −1 | 3+5−8 = 0 |
| 6 | 3 | 2−3 = −1 | 2+4−6 = 0 |
| 7 | 2 | 1−2 = −1 | 1+3−4 = 0 |
| 8 | 1 | 1−1 = 0 | 1+2−2 = **+1** |
| 9 | 1 | 0 | 1+1−2 = 0 |
| 10 | 1 | 0 | 0 |
| 11 | 1 | 0 | 0 |
| 12 | 1 | 1−1 = 0 | 1+1−2 = 0 |
| 13 | 1 | 6−1 = **+5** | 6+1−2 = **+5** |
| 14 | 6 | 6−6 = 0 | 6+1−12 = **−5** |
| 15 | 6 | 0 | 6+6−12 = 0 |
| 16 | 6 | 0 | 0 |
| 17 | 6 | 0 | 0 |
| 18 | 6 | (no right neighbor) | (no right neighbor) |

Rows:
- 1st derivative: `0 0 0 -1 -1 -1 -1 -1 0 0 0 0 0 5 0 0 0 0`
- 2nd derivative: `0 0 -1 0 0 0 0 1 0 0 0 0 5 -5 0 0 0` (for $x=1$ to $17$)

Visualize:
```
f(x)   6 6 6 6                                  6 6 6 6 6
                5 4 3 2                        |
                        1 1 1 1 1 1  ..........+   step
            constant  ramp      constant

1st    ____________                    +5
                   |__-1 -1 -1 -1 -1__|  |__________
                   (nonzero all along the ramp)

2nd    ________   +1                   +5
               |-1 _________|‾|_______|  |  ________
                                          |-5|
                   (only at ramp start/end; +5,-5 at step = zero crossing)
```
What to write as observations:
1. Constant parts: both derivatives are 0.
2. Ramp: 1st derivative is nonzero along the whole ramp (thick edge). 2nd derivative is nonzero only at the start (−1) and end (+1) of the ramp (thin edges).
3. Step: 1st derivative gives one value (+5). 2nd derivative gives a **double response** (+5 then −5). The **zero crossing** between them marks the exact edge location.
4. So the 2nd derivative gives finer detail, which is why it is used for sharpening.

### Q: Intensity profile 6 6 6 5 4 3 3 3 7 7: find ramp, step and constant; apply 1st and 2nd derivatives to find zero crossing (2016 4c)
**Parts of the profile ($x=0$ to $9$):**
- Constant: $x=0..2$ (value 6), $x=5..7$ (value 3), $x=8..9$ (value 7)
- Ramp: $x=2..5$ (6 → 5 → 4 → 3, going down by 1)
- Step: between $x=7$ and $x=8$ (3 → 7, a jump of 4)

| $x$ | $f(x)$ | 1st: $f(x+1)-f(x)$ (F13) | 2nd: $f(x+1)+f(x-1)-2f(x)$ (F14) |
|---|---|---|---|
| 0 | 6 | 6−6 = 0 | (none) |
| 1 | 6 | 6−6 = 0 | 6+6−12 = 0 |
| 2 | 6 | 5−6 = −1 | 5+6−12 = **−1** |
| 3 | 5 | 4−5 = −1 | 4+6−10 = 0 |
| 4 | 4 | 3−4 = −1 | 3+5−8 = 0 |
| 5 | 3 | 3−3 = 0 | 3+4−6 = **+1** |
| 6 | 3 | 3−3 = 0 | 3+3−6 = 0 |
| 7 | 3 | 7−3 = **+4** | 7+3−6 = **+4** |
| 8 | 7 | 7−7 = 0 | 7+3−14 = **−4** |
| 9 | 7 | (none) | (none) |

- 1st derivative: `0 0 -1 -1 -1 0 0 4 0`
- 2nd derivative ($x=1..8$): `0 -1 0 0 1 0 4 -4`

**Zero crossing**: the 2nd derivative goes from **+4 at $x=7$** to **−4 at $x=8$**. It crosses zero between them, so the **step edge lies between $x=7$ and $x=8$**. The ramp shows −1 at its start ($x=2$) and +1 at its end ($x=5$), a weak sign change across the ramp. The 1st derivative is nonzero along the whole ramp and peaks (+4) at the step.

---

## T9. Laplacian, unsharp masking, high-boost

### Laplacian
- Simplest **isotropic** derivative (rotation invariant: same result whatever the edge direction). Linear.
- $\nabla^2 f=\dfrac{\partial^2 f}{\partial x^2}+\dfrac{\partial^2 f}{\partial y^2}$
- x part: $f(x+1,y)+f(x-1,y)-2f(x,y)$; y part: $f(x,y+1)+f(x,y-1)-2f(x,y)$ **(F14)**
- Sum: $\nabla^2 f=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$ **(F15)**

Masks:
```
 0  1  0      1  1  1      0 -1  0     -1 -1 -1
 1 -4  1      1 -8  1     -1  4 -1     -1  8 -1
 0  1  0      1  1  1      0 -1  0     -1 -1 -1
 (basic)   (with diagonals) (negative of the first two)
```
- Sharpening **(F16)**: $g=f-\nabla^2f$ if mask center is negative; $g=f+\nabla^2f$ if center is positive.
- Combined into one mask: $g=5f(x,y)-[f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)]$:
```
 0 -1  0        -1 -1 -1
-1  5 -1        -1  9 -1
 0 -1  0        -1 -1 -1
```

### Q: Why do we use sharpening filters? Explain the Laplacian filter with math (2020 4c)
**Why**: to highlight edges and fine details and to recover blurred detail (see T8).
**Laplacian**: the 2nd-derivative operator $\nabla^2 f=\frac{\partial^2 f}{\partial x^2}+\frac{\partial^2 f}{\partial y^2}$. Discrete form **(F15)**: $\nabla^2 f=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$, mask `0 1 0 / 1 -4 1 / 0 1 0`. It is isotropic. It gives zero in flat areas and large values at edges and points. Adding it to the original (**F16**: $g=f-\nabla^2 f$ for this mask) keeps the background and adds sharp edges.

Quick example: patch `10 10 10 / 10 50 10 / 10 10 10`.
1. $\nabla^2 f=10+10+10+10-4(50)=40-200=-160$ (F15)
2. $g=f-\nabla^2 f=50-(-160)=210$ (F16, center negative)
3. The bright point jumps from 50 to 210, so it stands out more.

### Q: Express the sharpening mask `-1 -1 -1 / -1 8 -1 / -1 -1 -1` as a 2nd-derivative Laplacian (2016 7c)
This is the Laplacian with diagonal terms and a **positive center**:
$$
\nabla^2 f = 8f(x,y)-\big[f(x-1,y-1)+f(x-1,y)+f(x-1,y+1)+f(x,y-1)+f(x,y+1)+f(x+1,y-1)+f(x+1,y)+f(x+1,y+1)\big]
$$
Since the center is positive, sharpening is $g=f+\nabla^2 f$ **(F16)**, which gives the mask `-1 -1 -1 / -1 9 -1 / -1 -1 -1`.

### Q: Explain the procedure for implementing an unsharp mask (2020 4d)
1. **Blur** the original image: $\bar f(x,y)$ (e.g. 3x3 averaging).
2. **Make the mask**: subtract the blurred image from the original: $\text{mask}=f-\bar f$ **(F17)**. This keeps only the edges/detail.
3. **Add the mask** back to the original: $g=f+k\cdot\text{mask}$ **(F17)**. $k=1$ is unsharp masking; $k>1$ is high-boost.
(The slide writes it as $f_s=f-\bar f$, the sharpened image.) Used for a long time in the printing industry.

1-D example: $f$ = `10 10 10 50 50 50`, 3-point average, border repeated.
1. $\bar f$: $x_0=10$, $x_1=10$, $x_2=(10+10+50)/3=23.3$, $x_3=(10+50+50)/3=36.7$, $x_4=50$, $x_5=50$
2. mask $=f-\bar f$ (F17): `0 0 -13.3 13.3 0 0`
3. $g=f+\text{mask}$ (F17): `10 10 -3.3 63.3 50 50` → clip to `10 10 0 63 50 50`
4. A dark dip and a bright overshoot appear at the edge, so the edge looks sharper.

### Q: Give the mask used for high-boost filtering (2020 6d)
High-boost **(F18)**: $f_{hb}=Af-\bar f=(A-1)f+f_s$, $A\ge1$. Using the Laplacian for $f_s$: $f_{hb}=Af-\nabla^2 f$ (center negative) or $Af+\nabla^2 f$ (center positive). Masks:
```
 0  -1   0         -1  -1  -1
-1  A+4 -1         -1  A+8 -1
 0  -1   0         -1  -1  -1
```
- $A=1$: normal Laplacian sharpening.
- $A>1$: more of the original is kept, so the image is sharper **and brighter**. Useful for dark images.

---

## T10. Gradient, Roberts, Prewitt, Sobel

### Q: Describe the image gradient and its properties (2017 8b, 2018 5c, 2021 8b, 2022 7c)
**Gradient** of $f$ at $(x,y)$ is the vector of its first derivatives:
$$\nabla f=\begin{bmatrix}g_x\\g_y\end{bmatrix}=\begin{bmatrix}\partial f/\partial x\\ \partial f/\partial y\end{bmatrix}$$
**Magnitude** **(F19)**: $M(x,y)=\sqrt{g_x^2+g_y^2}\approx\lvert g_x\rvert+\lvert g_y\rvert$.
**Direction** **(F19)**: $\alpha(x,y)=\tan^{-1}(g_y/g_x)$.
**Properties:**
1. It points in the direction of the **greatest rate of change** of intensity.
2. The magnitude is the **size of that change** (edge strength).
3. The gradient direction is **perpendicular (90°) to the edge**.
4. It is zero in flat areas and nonzero along ramps and steps (1st-derivative behavior: thick edges).
5. The magnitude $\sqrt{g_x^2+g_y^2}$ is **isotropic** (rotation invariant); the $\lvert g_x\rvert+\lvert g_y\rvert$ shortcut is faster but not fully isotropic.
6. The magnitude is a **nonlinear** operation (squares and root), even though $g_x$, $g_y$ are linear.
Uses: edge detection, industrial inspection (finding defects), preprocessing for automatic inspection.

### Q: What are the purposes of Prewitt and Sobel operators? Explain with examples (2017 8c, 2018 5d, 2021 8c, 2022 7d)
**Purpose**: they are 3x3 masks that **approximate the gradient** ($g_x$ and $g_y$). They are used to **detect edges** and to sharpen edge information. Bigger than Roberts (2x2), so they are symmetric about the center and handle noise better.

```
Prewitt gx       Prewitt gy        Sobel gx         Sobel gy
-1 -1 -1         -1  0  1          -1 -2 -1         -1  0  1
 0  0  0         -1  0  1           0  0  0         -2  0  2
 1  1  1         -1  0  1           1  2  1         -1  0  1
```
- $g_x$ masks find **horizontal** edges (change down the rows); $g_y$ masks find **vertical** edges.
- **Sobel** uses weight 2 in the middle. This gives a **smoothing effect**, so Sobel suppresses noise better than Prewitt. Prewitt is simpler.
- Mask weights add up to 0, so the response is 0 in flat areas.
- Roberts (for comparison) **(F22)**: $g_x=z_9-z_5$, $g_y=z_8-z_6$, masks `-1 0 / 0 1` and `0 -1 / 1 0`.

**Example**: vertical edge patch
```
10 10 50
10 10 50
10 10 50
```
- Prewitt $g_x=(10+10+50)-(10+10+50)=0$ (F20)
- Prewitt $g_y=(50+50+50)-(10+10+10)=150-30=120$ (F20)
- Sobel $g_x=(10+20+50)-(10+20+50)=0$ (F21)
- Sobel $g_y=(50+2\times50+50)-(10+2\times10+10)=200-40=160$ (F21)
- Both give a strong $g_y$ and zero $g_x$: they found the vertical edge. Sobel's response is larger because of the center weight 2.

### Q: Gradient magnitude and direction at (1,1) using Prewitt and Sobel (2016 6a, 2019 5c)
```
0 1 0 1
0 1 1 0
1 0 0 1
0 1 0 1
```
(The paper says "3x3" but shows a 4x4 grid. Take $(1,1)$ as row 1, column 1 counting from 0. Its 3x3 neighborhood is the top-left 3x3 block.)

Neighborhood:
```
z1 z2 z3     0 1 0
z4 z5 z6  =  0 1 1
z7 z8 z9     1 0 0
```

**Prewitt** (F20):
1. $g_x=(z_7+z_8+z_9)-(z_1+z_2+z_3)=(1+0+0)-(0+1+0)=1-1=0$
2. $g_y=(z_3+z_6+z_9)-(z_1+z_4+z_7)=(0+1+0)-(0+0+1)=1-1=0$
3. Magnitude $M=\sqrt{0^2+0^2}=0$ (F19)
4. Direction $\alpha=\tan^{-1}(0/0)$: **undefined** (no edge detected by Prewitt here)

**Sobel** (F21):
1. $g_x=(z_7+2z_8+z_9)-(z_1+2z_2+z_3)=(1+2\times0+0)-(0+2\times1+0)=1-2=-1$
2. $g_y=(z_3+2z_6+z_9)-(z_1+2z_4+z_7)=(0+2\times1+0)-(0+2\times0+1)=2-1=1$
3. Magnitude $M=\sqrt{(-1)^2+1^2}=\sqrt2=1.414$ (F19)
   (approx. $\lvert g_x\rvert+\lvert g_y\rvert=1+1=2$)
4. Direction $\alpha=\tan^{-1}\!\left(\dfrac{g_y}{g_x}\right)=\tan^{-1}\!\left(\dfrac{1}{-1}\right)$ (F19). With $g_x<0$, $g_y>0$ the angle is in the 2nd quadrant: $\alpha=135°$ (same as $-45°$ if you ignore the quadrant).
5. Edge direction is perpendicular to this: $135°-90°=45°$.

Comment to write: Sobel gives a response where Prewitt gives 0, because Sobel weights the center row/column (2) more.

---

## T11. Chapter 3 topics never asked so far (one-line revision)

- **Inverse log**: opposite of log; expands bright values, compresses dark.
- **Image subtraction**: $g=f-h$, shows changes (angiography: subtract pre-contrast image). Rescale result to 0..255.
- **Image averaging**: average $K$ noisy shots of the same scene; mean stays $f$, noise variance becomes $\sigma^2/K$ **(F23)**.
- **Logic ops**: AND/OR for masking a region of interest; NOT = negative.
- **Local histogram processing**: do HE/matching inside a moving neighborhood to bring out small hidden details. Using non-overlapping blocks gives a checkerboard effect.
- **Histogram statistics**: mean $m=\sum r_ip(r_i)$ (average brightness), variance $\sigma^2=\sum(r_i-m)^2p(r_i)$ (average contrast). Local rule: $g=E\cdot f$ if $m_{S_{xy}}\le k_0m_G$ and $k_1\sigma_G\le\sigma_{S_{xy}}\le k_2\sigma_G$, else $g=f$ (brightens dark areas with some detail; slide values $k_0=0.4$, $k_1=0.02$, $k_2=0.4$, $E=4$).
- **Combining methods (skeleton bone scan)**: Laplacian (finds detail, but noisy) → Sobel gradient (strong edges) → smooth the gradient with 5x5 average → multiply Laplacian-sharpened image by smoothed gradient (keeps strong edges, cuts noise) → add to original → power-law ($\gamma=0.5$) to widen the dynamic range.
