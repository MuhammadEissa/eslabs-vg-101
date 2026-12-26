# Lab 05 — A ranked plan that fits the hours of the teams

## Objectives

By the end of this lab you will be able to:

- **VG101-S05-O1** Use CVSS v4.0 and v3.1 correctly, including what the base score leaves out
- **VG101-S05-O2** Use EPSS and known-exploited lists, and say what each cannot tell you
- **VG101-S05-O3** Add asset criticality, exposure and existing controls
- **VG101-S05-O4** Build a decision rule or tree and test it on real workload
- **VG101-S05-O5** Defend a priority order, including what is deferred

Time: about 3 to 4 hours, in two sittings. No scanner is needed.

The first sitting is Tasks 1 to 4, and the second is Tasks 5 to 7. Task 4 ends with a good place to stop.

## Scenario

It is Tuesday 5 January 2027 at Gulf Meridian Bank, a fictional bank in the UAE. The bank's scans of the last weeks are in one list with 600 rows. Eight teams will fix things from Wednesday 6 January to Tuesday 19 January, and their hours are limited.

Mariam Qasim leads vulnerability management. She writes to you:

> I need one plan for the next two weeks. Use our rule, not your feeling. Tell each team what it does and in which order. Tell me what will not be done, who answers for it and by which date. The CISO will ask why, so give me the reasons.

The CISO is the chief information security officer, the most senior person responsible for security in the bank.

## Before you start

**Files.** All four are attached to this lab.

| File | What it holds |
|---|---|
| `s05-findings.csv` | 600 rows. Each row is one report that one host has one flaw. You work in this file |
| `s05-fixes.csv` | 30 rows. Each row is one piece of work that closes one or more findings |
| `s05-cve-snapshot.csv` | For reading only: every published score of each flaw in the list, with its vector, who gave it, and where it comes from |
| `s05-credits.txt` | Who publishes the scores, and the terms |

The scores, the EPSS values and the known-exploited dates come from a snapshot of 25 December 2026. Do not look up newer values: your result would no longer match the lab. The hosts, the teams and the scan results are invented.

The list is an extract. It holds only what is still open after the December updates, and a real scan would show more rows for one missing update.

### The columns of the list of findings

| Column | Letter | Meaning |
|---|---|---|
| `finding_id` | A | Number of the row, such as F-10001 |
| `scan` | B | The scan that reported it. SC-01 to SC-03 log in to the host. SC-04, SC-05 and SC-09 look from inside the bank without a login. SC-07 looks from the internet |
| `first_seen` | C | Day of the first scan that showed it |
| `host` | D | The computer or device |
| `finding` | E | The flaw, in the words of this course |
| `cve` | F | The CVE ID. Empty when the problem has none |
| `cvss4_score`, `cvss4_type` | G, H | The CVSS v4.0 score and its label |
| `cvss3_score` | I | The CVSS v3.1 score. If two organisations gave one, the list shows the higher |
| `scored_by` | J | Who gave the scores in this row |
| `epss` | K | The EPSS probability, from 0 to 1 |
| `kev_added` | L | Day on which CISA put the flaw on its list of known exploited vulnerabilities (KEV). Empty means: not on that list on the day of the snapshot |
| `criticality` | M | How important the **host** is to the bank |
| `exposure` | N | `internet` if a stranger on the internet can reach the host, otherwise `internal` |
| `reached_through` | O | The path that an attacker must use to reach the flaw |
| `patching_team` | P | The team that makes the change |
| `repair_needed` | Q | `yes` if the last installation on this host failed, so that a person must find the cause |
| `fix_id` | R | The fix that closes the finding |
| `evidence` | S | What the scanner read |
| `cvss4_vector`, `cvss3_vector` | T, U | The vectors behind the scores in G and I |

`s05-fixes.csv` has the columns `fix_id`, `fix`, `patching_team` and `work` (the kind of work). `s05-cve-snapshot.csv` has `cve`, `product`, `flaw`, `cvss_version`, `cvss_type`, `score`, `vector`, `scored_by`, `epss`, `epss_percentile`, `epss_model`, `kev_added`, `source` and `captured_on`.

### The bank's priority rule

One flaw on one host is one finding. If two scans report it, it is still one finding.

1. **Start.**
   - On the KEV list (`kev_added` has a date): **P1** on an internet-facing host, **P2** on an internal host.
   - Otherwise, a score of 7.0 or more (rated High or Critical), **or** a missing CVSS score, **or** a missing EPSS value: **P2** on an internet-facing host, **P3** on an internal host.
   - Anything else: **P4**.
2. **Raise by one class, once,** if the EPSS value is 0.10 or more, or if the host's criticality is `Critical` or `not rated`. A raise never makes a P1. So P4 becomes P3, P3 becomes P2, and P2 stays P2.
3. **A control cancels the raise** if it stands on the path that the attacker must use. Only two controls count:
   - the web application firewall, for a `web request` to a host whose name starts with `web-`;
   - the jump servers, for `remote administration` of a host whose name starts with `GMB-PAY`, `cbs-` or `card-`.

   A control never lowers the class of step 1, and it never closes a finding.
4. **Which score.** Use the v4.0 score if the row has one, otherwise the v3.1 score. Use it only to see whether it is 7.0 or more. Never rank a v3.1 number against a v4.0 number. Never multiply EPSS by CVSS.
5. **Order inside one class.** On the KEV list first. Then internet-facing before internal. Then by EPSS: values of 0.10 or more first, from high to low; then missing values; then values below 0.10, from high to low. Then the fix that needs fewer hours. Then the lower fix number.

The rule is short on purpose, and it simplifies two things. Step 1 looks at the exposure of the host, and not at whether a stranger can reach this one flaw. Step 3 looks at the path, and does not ask whether the control really stops this attack.

A web application firewall checks requests to a website before the site sees them. A jump server is the only computer from which administrators may open a remote session to certain servers.

**The rule for a missing score.**

> A missing score is not a low score. Leave the cell empty and show "none" under "scored by". Never enter 0, never call it Low and never drop the row. Place the finding by the other evidence: known exploitation, exposure, likelihood and the vendor's advisory. Until someone has assessed it, it takes the bank's default for an unscored finding.

The bank's default is in step 1: P2 on an internet-facing host, P3 on an internal host, before any raise.

### Days, approvals and hours

For this plan, the clock of every finding starts on 5 January 2027. Days are calendar days. Normally the clock starts on the day on which the finding was first seen, as in the lessons. The bank makes one exception, for this list only: its rule and its days are new since 1 January, and many findings are older than that. The column `first_seen` still shows the true age.

| Class | Fix within | Due date | An exception is approved by | Longest exception |
|---|---|---|---|---|
| P1 | 3 days | 8 January | CISO | 14 days |
| P2 | 14 days | 19 January | CISO | 30 days |
| P3 | 30 days | 4 February | Service owner and vulnerability management lead | 90 days |
| P4 | 90 days | 5 April | Service owner and vulnerability management lead | 180 days |

An exception is a written permission to miss the due date in one named case. It runs from the due date.

| Team | Hours for this plan |
|---|---|
| Security engineering | 115 |
| Server | 148 |
| Endpoint | 82 |
| Linux | 68 |
| Network security | 48 |
| Directory services | 32 |
| Identity | 24 |
| Cloud | 48 |
| **Total** | **565** |

Routine work is already taken out. Hours cannot move from one team to another, because the teams have different skills and access.

What a fix costs depends on the column `work` in `s05-fixes.csv`:

| `work` | Hours |
|---|---|
| `tool` | 4 for the fix, whatever the number of hosts, plus 1 for each host with `repair_needed` = yes |
| `by hand` | 4 for the fix, plus 1 for each started group of 25 hosts (1 to 25 hosts: 1 hour; 26 to 50 hosts: 2 hours) |
| `firmware` | 4 for each device |
| `replacement` | 16 for each host |
| `vendor` | 0 hours of the bank. The vendor does the work in its next window, on 13 February 2027 |

Security engineering also spends 1 hour to check each fix in the plan, and 2 hours to write each exception. One exception can cover all the hosts of one fix.

### Other facts that you may need

- `GMB-SRV001` to `GMB-SRV005` and `GMB-SRV097` to `GMB-SRV101` are test servers. No customer or colleague depends on them.
- The hosts `GMB-LEG01` to `03` and `lnx-old-01` and `02` stood in no inventory. Nobody has rated them. IT Infrastructure is their temporary owner and has asked for their replacement.
- The branch routers (`br-rtr-01` to `14`) get no more updates from their maker. The Network Team owns them.
- Digital Channels owns the internet banking web servers. IT Infrastructure owns the application servers and the vendor-managed servers.
- The next planning period is 20 January to 2 February, and the others follow every two weeks. Each team has the same hours again in each period. For planning, assume that it can use all of them for the deferred work.
- **Who answers for a deferred fix?** The lead of the team that does the work. If a vendor does the work: the owner of the hosts. An owner never approves a delay alone: the vulnerability management lead must sign too.
- Leads who are named: Mariam Qasim (vulnerability management), Faisal Darwish (Server team), Khalid Aziz (Linux team). For another team write "Network security team lead", for example.

## Tasks

### Task 1. Prepare the workbook

1. Open `s05-findings.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma. **If your computer writes 0,5 and not 0.5,** set the point as the decimal sign before you open the file. In Excel, look for "Use system separators" in the options and turn it off. In LibreOffice, choose "English (USA)" as the language in the import window.
2. Save it at once as a new workbook, for example `lab05.xlsx`. **Do not save over the CSV file.** Your spreadsheet may show dates in your local format, and a saved CSV would keep the changed form.
3. Name the sheet `findings`.
4. Add a second sheet with the name `fixes`. Open `s05-fixes.csv`, copy all its cells and paste them into cell A1 of this sheet.

You should now have 600 rows under the headings on the first sheet, and 30 on the second.

**Check that the numbers are numbers.** Type these formulas into three empty cells far to the right, for example AE1 to AE3:

| Formula | Result |
|---|---|
| `=COUNT(K2:K601)` | 511 |
| `=COUNT(G2:G601)` | 72 |
| `=COUNT(I2:I601)` | 507 |

If you get 0 or another number, your spreadsheet has read some numbers as text or as dates. It will show no error later, but many classes will be wrong. Close the file, change the decimal sign as in step 1, and open the CSV again.

### Task 2. Give every finding a class

Add eight columns to the sheet `findings`. Type the heading in row 1 and the formula in row 2. Then copy the formulas down to row 601. If your spreadsheet uses semicolons between the parts of a formula, replace each comma with a semicolon.

| Column | Heading | Formula in row 2 | What it does |
|---|---|---|---|
| V | `listed` | `=COUNTIFS(D$2:D2,D2,E$2:E2,E2)` | 1 the first time a host and flaw appear, 2 when they appear again |
| W | `score` | `=IF(G2<>"",G2,IF(I2<>"",I2,""))` | v4.0 if there is one, otherwise v3.1, otherwise empty and never 0 |
| X | `start` | `=IF(L2<>"",IF(N2="internet",1,2),IF(OR(W2="",K2=""),IF(N2="internet",2,3),IF(W2>=7,IF(N2="internet",2,3),4)))` | Step 1 of the rule |
| Y | `raise` | `=IF(OR(K2>=0.1,M2="Critical",M2="not rated"),1,0)` | Step 2: is there a reason to raise? |
| Z | `control` | `=IF(OR(AND(O2="web request",LEFT(D2,4)="web-"),AND(O2="remote administration",OR(LEFT(D2,7)="GMB-PAY",LEFT(D2,4)="cbs-",LEFT(D2,5)="card-"))),1,0)` | Step 3: does a control stand on the path? |
| AA | `class` | `=IF(AND(X2>2,Y2=1,Z2=0),X2-1,X2)` | The class: 1 for P1 to 4 for P4 |
| AB | `place` | `=AA2*1000+IF(L2="",100,0)+IF(N2="internet",0,10)+IF(K2="",2,IF(K2>=0.1,1-K2,4-K2))` | Step 5 as one number. The smallest number comes first |
| AC | `first_row` | `=IF(COUNTIFS(D$2:D2,D2,R$2:R2,R2)=1,1,0)` | 1 in one row for each host and fix, so that a host is counted once |

Do not sort this sheet. The formulas in V and AC count from the top, and a sort would change them. To look at some rows, use a filter. A filter on `listed` = 1 leaves each finding once.

Check that no cell shows an error. To count, type a formula into an empty cell to the right of the table, for example AE5. This one, for example, counts the different findings in P1: `=COUNTIFS(V:V,1,AA:AA,1)`. A filter works too: the spreadsheet shows how many rows it found.

**Checkpoint.** `=COUNTIFS(V:V,1)` must give **572 different findings**, and your four classes together must also give 572. If not, look first at column V: did you copy the formulas down to row 601, and is the sheet unsorted?

Three mistakes are easy to make here:

- You count a class without `listed` = 1. Then the repeats are counted too.
- You sort this sheet.
- You copy a formula from this page and your spreadsheet changes the quotation marks into curly ones. Type them again.

Then write down:

- how many rows are repeats, on which kind of host, and the two scans that saw each of them;
- how many **different** findings are P1, P2, P3 and P4;
- how many different findings had a reason to be raised that a control cancelled. Count the rows with `listed` = 1, `start` greater than 2, `raise` = 1 and `control` = 1: `=COUNTIFS(V:V,1,X:X,">2",Y:Y,1,Z:Z,1)`.

### Task 3. Read before you trust the formula

Look at these six rows and explain each class in one or two sentences, from the facts in the row:

`F-10034`, `F-10472`, `F-10006`, `F-10591`, `F-10036`, `F-10521`

For each one, give the class of step 1, the final class, and the fact that decided.

Then answer two questions about scores:

1. For `F-10032` the list shows a v4.0 score and a v3.1 score. Which one does the rule use? What does the label in `cvss4_type` tell you, and what does this number leave out about the bank?
2. Compare `F-10109` and `F-10485`. What class does each one get, and which fact makes the difference? What do their EPSS values and their empty `kev_added` cells tell you, and what do they **not** tell you?

### Task 4. Handle the rows without a score

Filter the sheet `findings` for `scored_by` = none and `listed` = 1.

1. How many different findings have no score? How many of them are P2, and how many are P3?
2. Why can a row have no score? Find two different reasons in the list. Give one example of each, with the fact that places it.
3. For one of your two examples, name the next piece of evidence that you would ask for, and the person or team that you would ask.

**This is a good place to stop.** Save the workbook, and write Parts 1 to 3 of your answer while the rows are fresh in your mind.

### Task 5. From findings to fixes

One update can close many findings. So you rank fixes, not rows. A fix takes the class and the place of its highest finding.

Add these columns to the sheet `fixes`, and copy the formulas down to row 31:

| Column | Heading | Formula in row 2 |
|---|---|---|
| E | `findings` | `=COUNTIFS(findings!R:R,A2,findings!V:V,1)` |
| F | `hosts` | `=COUNTIFS(findings!R:R,A2,findings!AC:AC,1)` |
| G | `repairs` | `=COUNTIFS(findings!R:R,A2,findings!AC:AC,1,findings!Q:Q,"yes")` |
| H | `hours` | `=IF(D2="tool",4+G2,IF(D2="by hand",4+ROUNDUP(F2/25,0),IF(D2="firmware",4*F2,IF(D2="replacement",16*F2,0))))` |
| I | `place` | `=MINIFS(findings!AB:AB,findings!R:R,A2)` |
| J | `class` | `=INT(I2/1000)` |

`MINIFS` needs Excel 2019 or later, Microsoft 365, or LibreOffice. Without it, make a pivot table from the sheet `findings`: `fix_id` as rows and the **minimum** of `place` as the value. Copy the result into column I. The pivot table also checks your formula if you have both.

Now copy the whole table and paste it as **values** into a third sheet with the name `plan` ("Paste special", then "Values"). If you paste formulas, the numbers change when you sort. Sort that sheet by `place`, then by `hours`, then by `fix_id`, each from small to large. Use all three, because some fixes have the same `place`. This is the ranked list of fixes.

### Task 6. Fill the hours

Work down the sheet `plan` from the first row. Keep a small table with the hours that each team has left.

1. If the team has enough hours for the fix, plan it and subtract the hours.
2. If it does not, defer the fix and go to the next row. A smaller fix lower in the list may still fit.
3. Only a `replacement` may be split: plan as many hosts as fit, and defer the others.
4. A `vendor` fix is not in your plan. It is deferred to the vendor's window.
5. For each fix in the plan, add 1 hour of Security engineering for the check. For each exception, add 2 hours.

Two things to remember while you work:

- A fix can hold findings of different classes. Its P1 hosts must be finished by 8 January, and the others follow. For each P1 fix, list the hosts that have a P1 finding: in the sheet `findings`, filter for `class` = 1.
- A deferred fix needs an **exception** only if it cannot be finished by its due date. If the next planning period is early enough, it needs an owner and a date, and no exception.

### Task 7. Defend the plan

1. For each deferred fix, or part of a fix, write: how many hosts and hours, the due date, who answers for it, the date on which it will be done, and whether it needs an exception, from whom and until when. Show how you found the date.
2. A colleague proposes to do every finding with a score of 9.0 or more first. Among the different findings, how many have such a score, and which classes does the bank's rule give them? What would this order put off? Name one finding.
3. A manager adds up the hours of **all** 30 fixes, with their checks and exceptions, and compares the sum with 565. What does the manager conclude, and what is wrong with it?
4. Name one weakness of the bank's rule that you noticed, and what you would check before you change the rule.

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 05 deliverable" into your answer and fill in every line. It has seven parts:

1. The rule as applied: the counts from Task 2.
2. The six rows and the two questions from Task 3.
3. The rows without a score, from Task 4.
4. The ranked plan from Tasks 5 and 6: one line for each fix, in order.
5. The hours used and left for each team.
6. What is deferred, from Task 7.
7. The defence, in at most 300 words.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Do not paste the 600 rows, and do not submit the workbook.

## References

- *Common Vulnerability Scoring System* (v4.0 and v3.1), FIRST: https://www.first.org/cvss/
- *Exploit Prediction Scoring System*, FIRST: https://www.first.org/epss/
- *Known Exploited Vulnerabilities Catalog*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/known-exploited-vulnerabilities-catalog

Credits for the data: CVSS is owned by FIRST and used by permission. EPSS is published by the EPSS Special Interest Group at FIRST. This product uses the NVD API but is not endorsed or certified by the NVD. CISA does not endorse this course.
