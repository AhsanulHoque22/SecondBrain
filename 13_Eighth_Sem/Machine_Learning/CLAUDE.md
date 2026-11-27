# Machine Learning (CSE 815): Week Study Protocol

## Trigger

When the user says **"start week N protocol"** (N = 1 to 11, or "start week 04 protocol"), run the full protocol below for that week. Nothing else is needed from the user.

Week files follow the pattern `W{NN}_Part1.pdf` and `W{NN}_Part2.pdf`. Ignore files with `_old` in the name unless the user asks for them.

## Parameters (change here, not in the steps)

- **PYQ file:** `MachineLearning Previous Year Questions 2024_2016.pdf` (scanned, no text layer; render pages to PNG and read them).
- **PYQ year range:** 2020 to 2024 inclusive.
- **Reference week:** `Week01_Study_Guide.html`, `Week01_Study_Material.md`, `Week01_Lecture_Questions_Solved.md`. Copy their structure for every new week.
- **Temp dir:** `$CLAUDE_JOB_DIR/tmp` (not `/tmp`).

## Outputs for week N (all in this folder)

| File | Purpose |
|---|---|
| `WNN_Study_Guide.html` | The only output. Holds everything: topic notes, labs, past questions, lecture questions, Doubts |

No Markdown files. All notes go in the HTML.

## Protocol steps

1. **Read the lectures.** Run `pdftotext -layout` on `WNN_Part1.pdf` and `WNN_Part2.pdf`. Read all text. Build the topic list (one line per topic).
2. **Read the PYQ.** Render the PYQ PDF pages with `pdftoppm -r 110 -png` and read every page. Note the year and paper header on each page. Keep only the years in the parameter range.
3. **Map the questions.** For each PYQ question in range, decide: Week N topic (include), borderline (include, tagged), or not this week (exclude, with a one-line reason). Record year, question number, marks and topic.
4. **Solve the lecture questions.** Solve every descriptive and design question at the end of Part 1 and Part 2. For numeric questions, show every calculation line and name the formula used on that line. Give a concrete design for design questions, with the trade-off or failure case named.
5. **Write the topic notes into the HTML.** Build `WNN_Study_Material.md` in this order: front matter, Quick Map table, Topic Notes (one per topic), PYQ answers (one per question, in year order), Excluded list, Exam Tips.
6. **Write the lecture solutions into the HTML.** Build `WNN_Lecture_Questions_Solved.md`: one section per question, with a Quick Reference table at the end.
7. **Write the HTML.** Build `WNN_Study_Guide.html` from the Week01 template. Required sections, in this order, each with the same id:
   - `top` header and nav (What is ML, one link per topic, Quick check, Notes, Past questions, Lecture questions, Doubts)
   - `hero` (two-line headline, lede, two buttons)
   - `intro` and one section per topic, using ids that match the topic
   - `check` (quick check, 4 to 6 items with feedback)
   - `notes` (topic notes with formulas, examples and figures; exclusions and exam tips)
   - `pyq` (quick-map table plus one details entry per question)
   - `lecture` (every end-of-lecture question with its full text, and the solution in a collapsible block)
   - `doubts` (see the Doubts rule)
   - `footer`
8. **Visualizations (required).**
   - Every topic section has at least one SVG figure (a diagram, a graph, or a labelled picture). Use simple shapes, labels and one colour per idea.
   - Every hard concept has an interactive lab (sliders, buttons or a path plot) that shows the concept moving. A lab is needed for gradient descent, cost, line fitting, and any concept with a changing parameter.
   - Every PYQ answer that is geometric (a line, a boundary, a tree, a network) has an SVG figure.
   - Every doubt entry has an SVG figure if the answer is spatial or changes with a parameter.
9. **Doubts rule.** The Doubts section is empty when the week starts, with a short note on how it works. Whenever the user asks a doubt in chat, add it to this section as a `<details class="pyq" open>` entry: the question, a numbered answer, the formula in KaTeX, and a figure when useful. Add it in the same turn, then commit.
10. **Verify.** Serve the folder with `python3 -m http.server` on a free port (127.0.0.1). Open the HTML with `playwright-cli` at 1440 px and 390 px. Check: no console errors except the favicon 404; no horizontal overflow at 390 px; each nav link has a matching id; the labs respond to clicks. Stop the server by port (`ss -ltnp`), not `pkill -f`.
11. **Style checks.** No em dashes and no `--` in any output file. Keep sentences short and words simple. Formulas use LaTeX (`$...$` in md and HTML; KaTeX is loaded in the HTML).
12. **Commit.** `git add` only the week's three files and the HTML when a doubt is added. Message: `study: week NN ...`. No Co-Authored-By line (user's standing rule).
13. **Report.** Give the user: the three file paths, the count of PYQ items found, the count of lecture questions solved, the visuals and labs added, anything borderline, and anything not checked.

## Rules that apply to every week

- Derivations appear only when the PYQ in range asked for them. If one did, write every step with the equation number used.
- Use easy words, but answer at exam length. Length follows the marks: 2 marks about 8 to 10 lines; 3 marks about 12 to 16 lines; 4 or more marks a full structured answer with headings, an example, and a figure or diagram where the question is spatial. Each point gets a sentence of explanation, not just a label.
- Never invent facts. If a question needs a fact not in the lectures, say so and give the standard textbook answer, marked as such.
- Do not copy the lecture slides word for word. Restate them.
- Respect the year range. Do not add questions from outside it.
- Every past question and lecture question in the HTML shows its full text on the page. The answer is collapsible.
- Every worked example shows the formula used on each calculation line, for example "dJ/dw = (1/m) sum (w x - y) x". This is the user's standing instruction.

## Reference: section ids in the HTML template

`top`, `hero`, `intro`, `types`, `linear`, `cost`, `descent`, `check`, `notes`, `pyq`, `lecture`, `doubts`, `footer`. For a new week, rename the topic ids to match the week's topics, and keep `check`, `notes`, `pyq`, `lecture`, `doubts` and `footer` unchanged.
