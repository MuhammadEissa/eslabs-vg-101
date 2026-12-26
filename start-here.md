# How this course works

## Welcome

Welcome to VG 101 — Vulnerability Guru, the ESLabs Academy course in vulnerability and patch management. Many people can run a scan and read the scores. This course takes you further: to know what you own, to see what is exposed, to decide what comes first, to patch it safely and to prove that it is fixed. This lesson explains how the course works on the academy. Read it before Session 01.

You follow this work from the policy to the report. Half of the course is about finding and deciding. The other half is about patching and proving, because a finding that nobody repairs has helped nobody.

The course is for IT administrators who install updates and want a plan behind them, for SOC and security analysts who receive long lists of findings, for vulnerability analysts who want to run a programme and not only a scanner, and for learners who have finished Cybersecurity 101. A SOC is a security operations centre: the team that watches an organisation's systems for attacks.

This is an intermediate course. Before you start, you should have:

- basic administration of Windows and Linux;
- basic networking: addresses, ports and what a firewall does;
- practice with a spreadsheet: sorting, filtering and simple formulas.

If you are new to all of this, take Cybersecurity 101 first. The course teaches no attacks and no penetration testing. It does not prepare you for a vendor exam or a certification exam.

Your instructor is Muhammad Eissa.

## The scanning rule

**Scan only machines you own or are authorised in writing to test.** A free tool, good intentions or a job in IT is not a permission. This rule stands above everything else in the course. It means:

- Do not scan a computer of your employer, your school, a neighbour or a website, unless a person with the authority to allow it has done so in writing.
- A written permission names what may be scanned, how, when, and whom to call if something stops. Session 03 shows how to read one.
- If you are not sure whether you may, you may not. Ask first.

**No mark in this course needs a scan.** The labs give you the scan results as files. The course never asks you to attack anything: you confirm a finding with evidence, such as a package version, a file, a setting or the maker's advisory. Do not look for exploit code to "make sure".

## How the course is organised

VG 101 is an on-demand course: **10 recorded sessions**, about 75 to 85 hours of study in total. There are no live classes and no fixed dates, so you study at your own pace. Each session has five lessons, each with a recorded video and a full text, then a quiz and a practical. Session 10 ends with the capstone. Your instructor marks your practicals and answers questions on the lessons.

The course has 12 modules, shown in this order:

- **Start here** — this lesson.
- **Session 01** to **Session 10** — one module per recorded session. Each module holds six lessons:
    - **Five lessons**, titled with their code (for example **S01-L01**). Lessons refer to each other by these codes.
    - **The practice activity**: **Exercise 01**, **Lab NN** or, in Session 10, the **Capstone**, with the files you need to download under the lesson.
- **Final exam** — one lesson with the rules for the final exam.

The modules hold only the lessons. The quizzes and the practicals are further down the classroom page, which is the page where you read the lessons:

- **Quizzes.** Each session has a **Session NN quiz** with 10 questions. The quizzes and the two parts of the final exam are listed under **Module practice**, below the lesson. Choose **Open quiz** to start one.
- **Practicals.** You submit your work in a practical: **Exercise 01 deliverable**, **Lab NN deliverable** or **Capstone deliverable**. All 10 are linked from **Your course checklist**, at the bottom of the classroom page. Your **My learning** page also lists practicals you have not submitted yet, under **Practice to try**.

| Session | Title | Practice |
| --- | --- | --- |
| 01 | The programme | Exercise: the five weakest statements of an old policy |
| 02 | Knowing what you own | Lab: one list of systems from four exports |
| 03 | Scanning well | Lab: what was really scanned, and a better plan |
| 04 | Checking findings | Lab: check 40 findings, group them and write three tickets |
| 05 | Deciding what to fix first | Lab: a ranked plan from 600 findings that fits the hours of the teams |
| 06 | Patch management | Lab: a patch calendar and a change request |
| 07 | Patching Windows, Linux and other software | Lab: what a good patch report hides, and a plan to repair it |
| 08 | Beyond the server | Lab: follow one library through images, cloud services and software lists |
| 09 | Emergencies and exceptions | Lab: an emergency in four releases |
| 10 | Running the programme | Capstone and final exam |

**Every session is open from the day you enrol. Work through them in order, and submit each practical before you open the next session.** Later sessions use the work of the earlier ones, and some of them show results of earlier labs. Nothing on the academy stops you from going ahead, but you would lose the practice.

## Lessons and videos

Allow 25 to 35 minutes to study each lesson: that includes time to pause and to work through its tables and examples. The course page shows a shorter time, about 15 to 20 minutes for a lesson, because it counts only straight reading of the words. Each lesson follows the same pattern: an overview, learning objectives, short teaching sections, a knowledge check, key terms, a summary and references. Most lessons also have a worked example.

Each lesson ends with **knowledge check** questions with the answers underneath. One lesson in each session holds a **Case**: a short story with questions and model answers. Neither is graded. Try each question before you read the answer.

Each lesson has a recorded walkthrough video of about 8 to 12 minutes, with captions and a transcript. **The videos are AI-narrated: you hear a machine voice, not your instructor.** A video is a guided tour of its lesson, not a full reading of it. The text lesson is the full content, so you miss nothing if you only read.

## What you need

- A computer with a web browser and a stable internet connection.
- **A spreadsheet program** that can import a CSV file, sort, filter and calculate. The labs give their steps for Excel and for LibreOffice Calc, which is free. Another program may work, but the steps are not written for it.
- **A plain text editor** for the TXT, LOG and JSON files and for your answers.

You need no scanner, no paid tool, no virtual machine and no account with a vendor. Lab 03 has one optional part, "see a real scan", for a test machine of your own. It earns no marks, and it states the limits of the free scanners before the first step.

### Working with the files

The files are attached to the exercise, lab or capstone lesson of each session.

1. Keep the downloaded files as they are. Import them into a new workbook, and do not save over the CSV files.
2. Follow the import steps in the lab. They say how to read the dates. A date that was read as text gives wrong counts, and often no error.
3. If your spreadsheet uses semicolons between the parts of a formula, replace the commas in the printed formulas.
4. Labs print **checkpoints**: numbers that you should see after a step. If yours is different, repair it before you go on.
5. Open the `.txt`, `.log` and `.json` files in a text editor.

**Use the snapshot, not today's values.** Scores and lists of exploited flaws change. The course froze them on 25 December 2026, so that everybody works with the same facts. If you look up a newer value, your result will not fit the lab.

## Fictional organisations

All examples are set in fictional organisations. You meet two of them again and again: **Gulf Meridian Bank**, a bank in the UAE, and **Al Noor Health**, a hospital group in the UAE. Their people, systems, figures and incidents are invented. Many of the vulnerabilities are real, and the lessons and labs say which ones are not.

Use only these two organisations in your work. Never put the names, systems or data of a real employer into an answer.

## How much time you need

Plan **about 75 to 85 hours** for the ten sessions, with the capstone and without the final exam. A whole session means lessons, practice and quiz.

| Session | Whole session | The practice alone |
| --- | --- | --- |
| 01 | About 4 hours | About 1 hour |
| 02 | About 7 to 8 hours | About 3.5 to 4.5 hours, in two sittings |
| 03 | About 7 to 8 hours | About 4 to 5 hours, in three sittings |
| 04 | About 7 to 8 hours | 4 to 5 hours, in three sittings |
| 05 | About 6 to 7 hours | About 3 to 4 hours, in two sittings |
| 06 | About 7 to 8 hours | About 4 to 4.5 hours, in two or more sittings |
| 07 | About 7.5 to 8.5 hours | About 4.5 to 5.5 hours, in three sittings |
| 08 | About 7 to 8 hours | 4 hours or a little more, in two sittings |
| 09 | About 8 to 9 hours | 5 to 6 hours, in two to four sittings |
| 10 | About 15 hours | About 11 hours, in eight sittings |

**These times are estimates.** Nobody has measured them with a group of learners yet. Allow more if you are new to spreadsheets or if you read English slowly. The labs name good places to stop. Two or three sittings on different days work better than one long evening.

## How you are assessed

| Component | Count | Rule |
| --- | --- | --- |
| Session quizzes | 10 quizzes of 10 questions | Pass mark 70% each |
| Practicals | 10: the exercise in Session 01, the labs in Sessions 02–09 and the capstone | Marked out of 100 by your instructor; pass mark 70 |
| Final exam | 50 questions in two parts of 25 | Pass mark 70% each part |

### Quizzes

- Each session quiz has 10 multiple-choice questions and a pass mark of 70%. Take it when you have finished the session's lessons. It is open book.
- The academy shuffles the order of the questions and of the answer options for every attempt, so your options may appear in a different order from another learner's.
- After you submit, each question shows an explanation. Read them all, above all for the answers you got right by luck. You can take a session quiz again.

### The exercise, the labs and their practicals

- Session 01 has an **exercise**, and Sessions 02 to 09 a **lab**. Do it when you have finished the session's lessons.
- Submit your work in the session's practical, which you open from **Your course checklist** at the bottom of the classroom page. The answer is one text: copy the template from the practical and fill in every line. You cannot attach a file, and you do not submit your workbook. Keep the workbook until you have your mark.
- **One answer holds at most 20,000 characters**, counting spaces and line ends. If you paste more, the text beyond the limit is lost, and you may see no warning. Keep your answer under 18,000 characters, and check after pasting that its last line is there.
- Do not paste long tables. The brief says which rows to name and where a number is enough.
- Write the reason and not only the result, in your own words. Many marks are for the fact that decided. An answer that differs from the instructor's can still earn its marks when its reason is sound.
- Your instructor marks the answer by hand, out of 100, against the rubric shown on the practical page, and gives you written feedback. The pass mark is 70. No AI grades your work.
- There is no fixed deadline, so you lose no marks for time.

**Lab 09 is different.** It has four releases, and each one is a file. Open the next file only when your answers to the one before are written. Never change an earlier answer: add a correction where you notice the mistake.

### The capstone

In Session 10 you write one programme pack for Al Noor Health, for its engineers, its director and its auditor. Allow about 11 hours. This is an estimate too. The brief divides the work into eight sittings. With a free day between them, that takes a little more than two weeks. You do the pack on your own. It is marked out of 100 against its rubric, and the pass mark is 70.

### The final exam

The final exam has 50 multiple-choice questions in two parts: **Final exam — Part A** (Sessions 01–05) and **Final exam — Part B** (Sessions 06–10), 25 questions each, with a pass mark of 70% for each part. It is open book, and only your first attempt at each part counts. The **Final exam** module is open like the others, but take it when you have finished Session 10: it covers the whole course. Read its lesson, **Final exam: rules and readiness**, then take Part A, then Part B; both are listed under **Module practice**, below the lesson. If your first attempt at a part is below 70%, tell your instructor, who will agree a resit with you.

## The certificate

You can request your ESLabs Academy certificate of completion, from **Your course checklist** at the bottom of the classroom page, when you have:

1. **completed every lesson**, and marked each one complete;
2. **passed all 10 session quizzes** (70% each);
3. **passed both parts of the final exam** (70% each, at least 18 of 25); and
4. scored **at least 70 out of 100 on every practical**: the exercise, the eight labs and the capstone.

If a practical comes back below 70, read the feedback against the rubric, improve your answer and send it as a new submission.

The certificate records that you completed this course. It is not a professional certification.

## A suggested rhythm for each session

1. Watch each lesson's video, then read its text to fix the detail.
2. Try the knowledge checks at the end of each lesson.
3. Take the session quiz.
4. Do the exercise or lab, and submit the practical before you open the next session.

## Getting help

- **On a lesson or a lab.** Ask under **Lesson questions** on a lesson. Say which session, lesson and step you mean, what you expected and what you see. For a formula, give the formula and the first row that looks wrong.
- **On your marks, or anything personal.** Use **Message your instructor** at the top of the classroom page.
- **Do not post results.** Other learners read the lesson questions, and they may not have submitted yet. Leave out counts, names of systems and your answers. If you need to show them, write to your instructor.

Products, dates and rules change. Facts about them are given as they were in December 2026. Before you use a date or a rule at work, read the page of the maker or the authority that the lesson names. If it has changed, tell your instructor.
