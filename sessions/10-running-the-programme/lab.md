# Capstone — A programme pack for Al Noor Health

## Objectives

By the end of this capstone you will be able to:

- **VG101-S10-O1** Choose metrics that resist gaming
- **VG101-S10-O2** Report to engineers, executives and auditors
- **VG101-S10-O3** Show compliance evidence from the same data
- **VG101-S10-O4** Reduce the causes, not only the count
- **VG101-S10-O5** Set a 12-month roadmap

Time: about 11 hours, in eight sittings. If you read English slowly, plan 13. No scanner is needed.

| Sitting | Work | Time |
|---|---|---|
| 1 | Task 1 and Task 2: read the files, prepare the workbook, calculate the eight figures | About 2 hours |
| 2 | Task 3: last quarter's figure, and three metrics | About 75 minutes |
| 3 | Task 4, first half: the rule, and which jobs fit | About 75 minutes |
| 4 | Task 4, second half: the lines of the list | About 75 minutes |
| 5 | Task 5: three causes | About 45 minutes |
| 6 | Task 6: the hours, then the roadmap | About 2 hours |
| 7 | Task 7: the evidence for the auditor | About 60 minutes |
| 8 | Task 8 and the last check: the page for the director | About 90 minutes |

Take a day between two sittings if you can. A page that you read again the next morning gets better.

## Scenario

It is Thursday 28 January 2027. Al Noor Health is a fictional hospital group with two hospitals, one in Abu Dhabi and one in Al Ain. You have met it in earlier lessons. It has no team for vulnerability management. Four teams do the work beside their other work.

Maha Idris, the IT operations manager, writes to you:

> The director has read our report for the last quarter. It says 94 per cent, and it says that no decision is needed. Yesterday she asked me one question: "Is that so?" I could not answer. The internal auditor has questions too, and my engineers want to know what to do first.
>
> Please look at our data and give me one pack that I can use for all three. I would like to run this as a programme from now on, and not as a list. If a figure is bad, write it down. I will stand behind it.

**One thing is different in a hospital.** A flaw can harm a patient, if somebody stops a system or changes what it shows. But a repair can harm a patient as well: a restart in the wrong minute, a scan of a device that was not made for it. So "as fast as possible" is not a rule here. For every step, ask who is treated at that moment and how the staff work without the system.

None of the rules of Gulf Meridian Bank apply at Al Noor. It has no update rings, no change freeze, and no days for a repair. Its list names a team or a role for each system, and never a person. You propose what it needs.

## Before you start

**Files.** All eight are attached to this capstone. Everything in them is invented.

| File | What it holds |
|---|---|
| `s10-hosts.csv` | 927 rows: every system in the hospital's list, with its scan and its December update |
| `s10-findings.csv` | 214 rows: the serious findings since March 2026 |
| `s10-exceptions.csv` | 10 rows: the papers with which somebody allowed a system to stay as it is |
| `s10-jobs.csv` | 18 rows: work that is waiting, with the hours that the teams estimate |
| `s10-report-q4.txt` | The report for October to December 2026 that the director has read |
| `s10-notes.txt` | What nine people said this week |
| `s10-audit-letter.txt` | The letter of the internal auditor |
| `s10-pack-template.txt` | The form for your pack |

The CSV files show the state of **31 December 2026**, and every row is right. If a fact is missing, the row says so. The report and the notes are what people wrote and said. Check them. What has happened since 1 January is not in the files, and you do not need it.

**What the list of 926 systems leaves out.** It holds servers, workstations, network devices and patient monitors. Mobile devices such as the shared tablets of the nurses, ward printers, door controllers and cloud services are not in it. Nobody has given you a number for them. All your figures are about the 926. Say this once in your pack, where the reader needs it.

### The columns

**Hosts**

| Column | Meaning |
|---|---|
| `host`, `kind`, `used_for`, `site`, `system` | The name, the type, the purpose, the hospital and the operating system |
| `state` | `in use` or `switched off` |
| `patient_care` | `yes` if the staff treat patients with it |
| `importance` | How important the system is for the hospital: Critical, High or Medium |
| `reached_from` | `internet` if a stranger outside can reach it, otherwise `internal` |
| `service_owner`, `patched_by` | Who answers for the system, and who installs updates. `Vendor` means that only the vendor may do it |
| `support_ends` | The last day on which the maker gives security updates |
| `last_scan` | The day of the last scan that reached the system |
| `scan_login` | What happened to the login of the scanner. `not planned`: the hospital never tries one there. `not scanned`: the system was not reached in December |
| `december_update` | What the update tool AnhDeploy says about the December update. `none offered`: there was no update for this system. `no report`: the tool has heard nothing from this system, or does not know it |
| `installed_on`, `last_restart` | The day of the installation, and the last start of the system |

**Findings**

| Column | Meaning |
|---|---|
| `finding_id`, `host`, `patient_care`, `flaw` | One row is one flaw on one host |
| `fix_id` | Findings with the same number need the same repair. The file of jobs uses it too |
| `rating`, `on_kev_list` | How severe the flaw is, and if it is on the KEV list, the public list of flaws that attackers have used |
| `first_seen`, `ticket_closed` | The day of the first report, and the day on which the ticket was closed. `none`: not closed |
| `proof`, `proof_date` | How somebody looked again after the repair, and when |
| `state`, `note` | What the ticket system says today |

The columns of the other two CSV files explain themselves. In `s10-jobs.csv`, `fix_id` is `none` if a job does not belong to a finding in the list.

### The rules for counting

These rules are choices for this capstone. Use them, so that everybody counts in the same way.

| Word | Rule |
|---|---|
| **In use** | `state` is `in use`. Leave out everything else in every figure |
| **Scanned in December** | `last_scan` is 1 December 2026 or later |
| **December update working** | The tool says `installed`, and the last restart is later than the installation |
| **Out of support** | The date in `support_ends` is before 28 January 2027 |
| **Serious finding** | The rating is High or Critical, or the flaw is on the KEV list. All 214 rows are serious |
| **Proved gone** | A scan **with a login**, after the repair, did not find the flaw any more. Where no login is planned (`not planned`), a dated reading of the version counts in its place. A closed ticket is not a proof |
| **Findings of the quarter** | First seen from 1 September to 1 December 2026. Their 30 days ended between 1 October and 31 December, so we can judge them |
| **Valid exception** | On 28 January 2027 all four are true: the owner of the system signed it, it names a protection that was tested, it has an end date that has not passed, and the system is in use |

The limit of 30 days comes from the old report. Nobody has approved it. Use it for your figures, and propose your own days in Task 4.

### Planning facts

These numbers are estimates for this capstone.

| Team | Free hours for the list, 1 to 28 February, after the monthly updates | Free hours a month for the roadmap, from March |
|---|---|---|
| Server | 30 | 20 |
| Endpoint (workstations) | 20 | 20 |
| Infrastructure | 18 | 10 |
| Clinical engineering | 16 | 8 |

| Night work | When | Work that fits into one night |
|---|---|---|
| Servers | Sunday nights, 23:00 to 03:00: 7, 14, 21 and 28 February | 3 people for 4 hours: at most 12 hours in one night |
| Firewalls | Thursday 4 February, 01:00 to 03:00 | 2 people for 2 hours: at most 4 hours |
| Pharmacy servers | A night that the pharmacy manager agrees to | At most 2 hours |

| Work for the roadmap | Hours |
|---|---|
| Set up one workstation again with the supported Windows 11 of the hospital | 1 |
| Replace one server that nobody can update | 16 hours of the Server team. The work of the vendor comes on top and is not counted |
| Write one exception, with review and signature | 2 |

**Four rules for the February list**

1. **Hours.** `hours` is the work of the whole team. `day_hours` is preparation and work by day, and `night_hours` is work in the night. Both count against the free hours. Only `night_hours` count against the night. Jobs without night hours need no night.
2. **Two nights.** A job may use two nights if its facts say so. It is still one job: plan both halves in February, or none.
3. **One paper time.** All restarts at one hospital in one night fit into the same 40 minutes on paper.
4. **Proof.** A job is done when its proof exists, and not when the update is installed. The night of Sunday 28 February ends on Monday morning, so a proof on Monday 1 March counts for this night. No other proof may come later than 28 February.

### What you take from the earlier sessions

| Session | What you need now |
|---|---|
| 1 | A sentence that can be measured; four kinds of evidence |
| 2 | One list of systems; what is missing from it |
| 3 | Reached by the scan, and with a login |
| 4 | Why a finding disappears; one ticket for one cause |
| 5 | A rule for the order; the hours of a team; reasons for waiting |
| 6 | Installed is not yet in use |
| 7 | Take a percentage apart |
| 8 | Systems of a vendor: safety first, a date, a protection |
| 9 | A good exception; one text for each reader |

You do not need any file from these sessions.

## Tasks

### Task 1. Prepare the workbook

1. Read the report, the notes and the letter once, from start to end. Mark every sentence that you want to check. This takes about 30 minutes.
2. Open `s10-hosts.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma. If your computer writes 0,5 and not 0.5, use a semicolon in place of each comma inside a formula.
3. Save it at once as a new workbook, for example `capstone.xlsx`. **Do not save over the CSV file.** Name the sheet `hosts`.
4. Add three sheets: `findings`, `exceptions` and `jobs`. Open each of the other CSV files, copy all its cells and paste them into cell A1 of its sheet.
5. Type these formulas into empty cells far to the right, for example in column X of the sheet that is named.

| Sheet | Formula | Result |
|---|---|---|
| `hosts` | `=COUNTA(A2:A928)` | 927 |
| `hosts` | `=COUNTIF(B2:B928,"in use")` | 926 |
| `hosts` | `=ISNUMBER(L2)` | TRUE |
| `findings` | `=COUNTA(A2:A215)` | 214 |
| `hosts` | `=ISNUMBER(M2)` | TRUE |
| `hosts` | `=ISNUMBER(P2)` | TRUE |
| `hosts` | `=ISNUMBER(Q2)` | TRUE |
| `findings` | `=ISNUMBER(H2)` | TRUE |

If a number differs, a copy is not complete. If you see FALSE, your spreadsheet has read the dates as text. Import the file again, and choose the date form "YMD" (year, month, day) for the columns with dates.

**Do not sort a sheet that has your own formulas.** Use the filter.

### Task 2. Calculate the eight figures

**Step 1.** On the sheet `hosts`, write `update_works` in R1. Type this formula in R2 and copy it down to R928:

`=IF(AND(B2="in use",O2="installed",Q2>P2),1,0)`

**Step 2.** On the sheet `findings`, write the names in row 1, type the formulas in row 2 and copy them down to row 215:

| Column | Name | Formula |
|---|---|---|
| N | `of_quarter` | `=IF(AND(H2>=DATE(2026,9,1),H2<=DATE(2026,12,1)),1,0)` |
| O | `ticket_days` | `=IF(ISNUMBER(I2),I2-H2,"")` |
| P | `proof_days` | `=IF(AND(ISNUMBER(K2),J2="scan with login"),K2-H2,"")` |

O is the number of days until the ticket was closed. P is the number of days until the proof. An empty cell means that this has not happened.

**Checkpoint.** `=COUNTIF(H2:H215,"<="&DATE(2026,12,1))` on the sheet `findings` gives **165**, and `=SUM(R2:R928)` on the sheet `hosts` is a number between 550 and 650.

**Step 3.** Calculate the eight figures. Give each one as "above of below", for example "40 of 50", and then as a percentage with one decimal. A figure that is only a count has no "below".

| Figure | What to calculate |
|---|---|
| F1 | Systems scanned in December, of all systems in use |
| F2 | The same, only for systems with the importance Critical |
| F3 | Systems where the login of the scanner worked (`ok`), of all systems in use where a login is planned |
| F4 | Systems with a working December update, of all systems that the update tool should look after. For the others, `december_update` is `not by the tool` |
| F5 | Systems in use that are out of support |
| F6 | Findings of the quarter that were proved gone within 30 days, of all findings of the quarter |
| F7 | Serious findings that are **not proved gone** on 31 December, of all 214 rows; and how many of these were first seen before 2 October, so more than 90 days earlier |
| F8 | Valid exceptions, of all exceptions |

You need `COUNTIFS` for most of them. It counts the rows for which all conditions are true. This example counts the workstations in use in Al Ain:

`=COUNTIFS(B2:B928,"in use",C2:C928,"workstation",F2:F928,"Al Ain")`

It gives 108. Take care with neighbours: `support_ends` is column L, and `last_scan` is column M. A condition with a date looks like this: `">="&DATE(2026,12,1)`. "Not equal" is written `"<>not planned"`. For F8, read the ten rows and decide by hand.

**Step 4.** For each figure, look at the report of the old quarter. What does it say about the same thing? Write one short reason for the difference, or "the report is silent".

**Stop here.** Save the workbook. This is the end of sitting 1.

### Task 3. Last quarter's figure, and your own metrics

**First part.** The report says "94 per cent (83 of 88)". Find out how this figure was made. Use the sheet `findings`, the filter, and the notes.

1. Which rows are the 88? Which findings of the quarter are not among them, and how many are there?
2. Put the rows that are not among the 88 into groups by `fix_id`. How many of them are on systems with `patient_care` = `yes`?
3. Look at the 88 as well. Can each of the 83 really be called closed?
4. The report compares 94 per cent with 71 per cent in the third quarter. Were both counted in the same way? If not, calculate the new quarter once more in the old way. What do you see?
5. Nobody had to lie to produce this figure. Say in two sentences how it came about, without blaming a person.

**Second part.** Choose **three metrics** that the hospital will use from the next quarter on. For each one, write:

- the name, and what is counted above and below the line;
- which systems of the hospital people would like to leave out, by name;
- how somebody could make it look better without better work;
- which second number shows this.

At least one metric must be about what the hospital cannot see. At least one must be about systems for patients.

### Task 4. The work list for the engineers

**First, the rule.** The hospital's only written rule says: "important patches are installed promptly." Replace it with **at most five sentences**. They say what goes first, in how many days, who agrees before a system for patients is touched, and who may allow an exception.

**Then the list for 1 to 28 February.** Take the 18 jobs. For each team, choose the jobs that fit into its free hours. The 18 jobs together need more hours than the teams have. JB-04 and JB-10 can be split. All others are done completely or not at all. Fill in this table first, and check it against the four rules:

| Night | Jobs, and at which hospital | Night hours together |
|---|---|---|
| Sunday 7 February | | |
| Sunday 14 February | | |
| Sunday 21 February | | |
| Sunday 28 February | | |

The table is for you. In the pack, write the lines:

- **A full line** for each chosen job that restarts a system or changes who can reach it: the number, the date or the night, who agrees and by when, what the staff do in the meantime, and what proves that the job is done.
- **A short line** for each other chosen job: the number, the last day, and the proof.
- **A waiting line** for each job or rest of a job that waits: the reason in a few words, and the date on which you look again.

Read the column `facts` and the notes before you choose a night. Some nights are not possible, some jobs exclude each other, and some must come before others.

**Stop here.** You have the first three parts of the pack.

### Task 5. The causes

Look at the open findings and at the systems where the December update does not work. Why did this happen? Find **three causes**. A cause is something that will produce new findings next year even if all of today's are repaired. Something that hides findings, so that nobody can see them, counts as a cause too.

For each cause, write: what it is, the evidence (a number from the files, and not only a sentence from the notes), **one** measure against it, who does it, and the number that will show in three months that the measure works.

### Task 6. The roadmap

Plan the time from **1 February 2027 to 31 January 2028** in **six to nine steps**. First fill in the hours. Then write for each step: from when to when, what will be true at the end, one owner, and how you can check it.

- The measures from Task 5 belong in it.
- The hospital's gaps belong in it: who leads this work, who owns each system, what happens in which order when updates come out.
- Look at every date in the files that falls into these 12 months. `support_ends` and the ends of the contracts are dates that you cannot move.
- Exceptions end too. Say what happens to those that are not valid, and to the valid ones when their date comes.
- Compare the work with the free hours in the table below. If it does not fit, say so with numbers, and make **one** request for both teams together.
- One person or one team answers for each step. "IT" is not an owner.

**The hours, for the two teams with the most work.** Use the hours under "Planning facts". Count only what your February list leaves over in row A.

| Row | Endpoint, 1 March to 30 September | Server, 1 March to 31 January |
|---|---|---|
| A Left over from February | | |
| B Systems that are out of support today | | |
| C Systems whose support ends before 1 February 2028 | | |
| D Exceptions that are not valid and must be written again: Endpoint for workstations, Server for the servers that the Server team owns | | |
| E Together | | |
| F Free hours | 7 months | 11 months |
| G Missing | | |

Other small work, such as meetings and lists, is not in the table. Say it if you think that it is too much.

### Task 7. The evidence for the auditor

Answer the letter. For each of the five points A to E, write four short things:

1. **What we can show**, with a number.
2. **Where it is:** the file and the column, so that the auditor can count it again.
3. **What it does not show.** Think of the time as well: does a file for one month prove three months?
4. **Your word for it:** "shown", "shown in part" or "not shown".

Then answer for the three findings in the letter: was it gone within 30 days, and what proves it?

Do not promise repairs here. The auditor asks what was true from October to December.

### Task 8. The page for the director

Write one page with **at most 300 words**. The director is a doctor. She reads it between two meetings, and she decides on money on 15 March.

- The first two sentences answer her question.
- Use at most four figures. Dates and the numbers inside a decision do not count. Correct the old "94 per cent" openly.
- Say what could happen to a patient, in words that a doctor uses.
- Say what is not known.
- Ask for one to three decisions. Each one needs a date, and what happens without it.
- Use no names of flaws, no job numbers and no abbreviations that she does not know.

### The last check

Read the seven parts once more, one after the other, with these questions:

1. Does the same thing have the same number in every part?
2. Does every step have an owner and a date?
3. If a restart, a scan or a cut in the network is planned: did you say who agrees and how patients are safe?
4. Is there a sentence that sounds better than the data?

## What to submit

Fill in `s10-pack-template.txt` and paste the whole pack into the **Capstone deliverable** practical as one answer. You cannot attach files.

| Part | Content | Task | At most | About |
|---|---|---|---|---|
| 1 | The eight honest figures | 2 | 25 words for each figure | 1,600 characters |
| 2 | The figure of 94 per cent, and your three metrics | 3 | 350 words | 2,500 characters |
| 3 | The rule and the work list for February | 4 | 550 words | 3,800 characters |
| 4 | Three causes, each with one measure | 5 | 200 words | 1,500 characters |
| 5 | The hours and the roadmap | 6 | 400 words | 2,800 characters |
| 6 | The evidence for the auditor | 7 | 350 words | 2,400 characters |
| 7 | The page for the director | 8 | 300 words | 2,000 characters |
| | **Together** | | **2,350 words** | **16,600 characters** |

Short notes are welcome in Parts 1 to 6. Part 7 is a text in whole sentences. The words of the form and the sign "|" do not count as words. If a part is longer than its limit, your instructor reads up to the limit and then stops.

One answer holds at most 20,000 characters, counting spaces and line ends. Text beyond that is lost, and you may see no warning. Keep the whole pack **under 18,000**. The words are the limit for each part. The characters are a guide, and they include the lines of the form. Do not submit the workbook, but keep it until you have your mark.

The pass mark is 70 of 100. Different choices can earn full marks if you give a reason from the files.

## References

- NIST, *SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning*, section 3.6: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- Center for Internet Security, *CIS Controls Assessment Specification, Control 7*, version 8.1: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
