# Lab 07 — What a good patch report hides

## Objectives

By the end of this lab you will be able to:

- **VG101-S07-O2** Patch Linux through package managers, including held packages and restarts
- **VG101-S07-O3** Handle browsers, runtimes and other third-party software
- **VG101-S07-O4** Diagnose failed and falsely reported installs

Your plan in Task 6 also uses the safe stops of Lesson S07-L05.

Time: about 4.5 to 5.5 hours, in three sittings. No scanner is needed.

| Sitting | Tasks | Time | Where to stop |
|---|---|---|---|
| 1 | 1 and 2 | About 1 hour 15 minutes | After Task 2, when the counts are written down |
| 2 | 3 and 4 | 1 hour 15 minutes to 1 hour 45 minutes | After Task 4, when Parts 1 to 4 of the answer are written |
| 3 | 5 to 7 | 2 to 2.5 hours | The end. You can also stop after Task 5 |

## Scenario

It is Tuesday 9 February 2027, 09:30, at Gulf Meridian Bank, a fictional bank in the UAE. IT Infrastructure has sent one sentence for the next board paper: "97 per cent of our servers run the January security updates."

Mariam Qasim leads vulnerability management. She writes to you:

> The scanner still finds the December version on servers that this report calls patched. I do not think that anybody is lying. But I will not put a number in front of the board that I cannot explain. Please find out what is true, and why the figure is different. Then write the plan that repairs it. I have to answer the CISO this week.

The CISO is the chief information security officer, the most senior person responsible for security in the bank.

## Before you start

**Files.** All seven are attached to this lab.

| File | What it holds |
|---|---|
| `s07-console-report.txt` | The report with the 97 per cent, on one page, with its counting rules |
| `s07-messages.txt` | Six messages about the January updates. Read them first |
| `s07-servers.csv` | 469 rows: every server that the bank knows |
| `s07-console.csv` | 294 rows: what the patch console has in its own list |
| `s07-windows.csv` | 306 rows: what was read from the Windows servers after a login |
| `s07-linux.csv` | 114 rows: three packages of each Linux server, read after a login |
| `s07-software.csv` | 99 rows: every copy of Java and Apache Tomcat found on the disks of the servers that have them |

The bank, its servers and all results are invented. Workstations and network devices are not part of this lab.

### What the names of updates mean

Real Windows and Linux systems show a build number or a package release, as in Session 04. The updates of January 2027 did not exist when this course was written. So the files give each update a course name, such as `UPD-2027-01-A`: the year, the month and a letter for the product. `runs_update` = `UPD-2026-12-A` means: the running system has the build number of the December update. Windows updates are **cumulative**: each one holds all the earlier ones.

### The columns

| File | Columns |
|---|---|
| Servers | `host`, `operating_system`, `site`, `ring`, `criticality`, `exposure`, `service_owner`, `patching_team`, `patched_with` (the tool or the people that install updates), `january_update` (the update that this server should run) |
| Console | `host`, `agent_version`, `last_contact_utc`, `update`, `status`, `exit_code`, `ended_utc` (when the installation program ended) |
| Windows | `host`, `read_on`, `login`, `runs_update`, `last_start_utc`, `patch_agent`, `free_gb_on_c` (free space on drive C:) |
| Linux | `host`, `read_on`, `package`, `newest_from_the_distribution`, `installed`, `in_use` (what the running system uses), `on_hold_since` |
| Software | `host`, `product`, `folder`, `from_update`, `in_list_of_programs`, `used_by_a_running_program` |

- **Agent:** the small program of the patch console on each server.
- **On hold:** an administrator told the package tool not to change this package.
- **UTC:** the world's common time. Local time (GST) is four hours later.
- **Exit code:** the number with which an installation program ends. Here: 0 is success, 3010 is success and a restart is required, 112 is not enough space on the disk, and 1618 is another installation already in progress. Code 1618 comes from the Windows Installer, the part of Windows that installs programs. The invented console of this lab passes on each code as it receives it.

### The bank's rules for this lab

**Three states.** A server is:

- **proved** if evidence that was read on the server shows that it runs its January update. For Linux, all three packages must be the newest from the distribution, installed and in use;
- **missing** if a fact shows that the January update is not there or is not in use;
- **unknown** if no fact decides.

**The rule that decides.** The states proved and missing both need a reading with a date, or a window that proves it. A window can prove that an update is missing: nobody can install an update in a window that ended before the update was released. Without a reading and without such a window, the server is unknown, even if you have a strong suspicion.

A tool's status, an exit code, a message and a letter are not evidence that a server is proved. But a message or a letter may tell you the date of a window.

**What nobody else may do.** Only the vendor may change the vendor-managed servers, and only in its own windows. The bank has no login to them.

**Fix by.** Every flaw that the January updates close is rated Medium, has an EPSS value below 0.10 and is not on the KEV list. By the bank's priority rule of Session 05 this gives:

| Server | Class | Clock started | Fix and prove by |
|---|---|---|---|
| `Critical` or `not rated` | P3, 30 days | 12 January 2027 | 11 February 2027 |
| All others | P4, 90 days | 12 January 2027 | 12 April 2027 |
| Java and Tomcat on the application and general servers | P4, 90 days | Java 19 January, Tomcat 12 January 2027 | Java 19 April, Tomcat 12 April 2027 |

If two servers have the same date, the one with `exposure` = `internet` goes first.

**Next windows** (GST). A repair of the January update in one of these windows is already approved.

| Servers | Next windows | Limit |
|---|---|---|
| Windows servers that the bank patches, except the servers in the next two rows | Wed 10 February, 01:05 to 04:05 (tonight); Wed 17 February; Wed 24 February; Wed 3 March, same hours | One domain controller of a site at a time |
| Test servers (ring R0) | Any working day, 08:00 to 17:00 | None |
| Payments servers | Sun 7 March, 00:00 to 04:00 | One at a time |
| Web servers, name servers | Fri 12 February, 02:00 to 04:00; Fri 19 February, same hours | Half of a group at once |
| Core banking servers (`cbs-`) | Sun 7 March, 00:00 to 04:00 | One at a time |
| Vendor-managed servers | Sat 13 February, 18:00 to 24:00 | The vendor does the work. It installs every update released up to 10 February |

- **The special row wins.** If a server fits two rows, the row that names its own kind counts. So a payments server has only the windows of the row "Payments servers".
- **Working days are Monday to Friday,** and they begin at 08:00.
- **Another date** needs the change manager, Dina Khoury, the service owner and 3 working days of notice. If you ask today, these are 10, 11 and 12 February. The first possible night starts in the evening of Friday 12 February.
- **The February update** is released tonight at 22:00. It reaches the Windows rings on 10 February (R0), 17 February (R1), 24 February (R2) and 3 March (R3).
- **An exception** is a written permission to miss a date. For P3 and P4, the service owner and Mariam Qasim sign it together, for at most 90 and 180 days.
- **The check** after a window is a scan with a login, on the first working day that begins after the window has ended. A window that ends at 04:05 on a Wednesday is checked on the same Wednesday. A window on a Sunday is checked on Monday.
- **Free space.** The bank wants at least 20 GB free on drive C: before it starts a Windows update. This is its own figure, the same as in Session 04, and it applies in this lab.
- **The ring rule.** The next ring starts only if at least 95 per cent of the servers of the ring before it have passed the check and no major incident caused by the update is open. The files of this lab name no such incident, so here the count decides. A server passes if it runs the update after the restart. If a ring does not pass, the change manager stops the run.

**Who does what.** Faisal Darwish leads the Server team, and Khalid Aziz leads the Linux team. For other teams write, for example, "lead of Directory services". IT Infrastructure is the temporary owner of the five servers without an owner. In the file they have `patched_with` = `nothing`.

## Tasks

### Task 1. Prepare the workbook

1. Read `s07-console-report.txt` and `s07-messages.txt` in a text editor.
2. Open `s07-servers.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma. **If your computer writes 0,5 and not 0.5,** set the point as the decimal sign before you open the files. In Excel, look for "Use system separators" in the options and turn it off. In LibreOffice, choose "English (USA)" as the language in the import window. **In LibreOffice, always tick "Detect special numbers" in the same window.** Without it, the dates arrive as text.
3. Save it at once as a new workbook, for example `lab07.xlsx`. **Do not save over the CSV file.** Name the sheet `servers`.
4. Add four sheets: `console`, `windows`, `linux` and `software`. Open each of the other CSV files, copy all its cells and paste them into cell A1 of its sheet.

If your spreadsheet uses semicolons between the parts of a formula, replace each comma in the formulas below with a semicolon.

**Check that everything has arrived.** Type each formula into an empty cell far to the right, for example in column Z of the sheet `servers`:

| Formula | Result |
|---|---|
| `=COUNTA(servers!A2:A470)` | 469 |
| `=COUNTA(console!A2:A295)` | 294 |
| `=COUNTA(windows!A2:A307)` | 306 |
| `=COUNTA(linux!A2:A115)` | 114 |
| `=COUNTA(software!A2:A100)` | 99 |
| `=COUNT(console!C2:C295)` | 294 |

If the last formula gives 0, your spreadsheet has read the times as text. Close the file and open the CSV again as in step 2.

**Checkpoint: make the 97 per cent yourself.** These two formulas follow the report's own rules:

- `=COUNTIFS(console!C:C,">="&DATE(2027,1,26),console!E:E,"Installed")` gives 268.
- `=COUNTIFS(console!C:C,">="&DATE(2027,1,26))` gives 276.

And 268 ÷ 276 is 97.1 per cent. So the report has no error in its arithmetic. Your job is to find out what these two numbers are.

### Task 2. Find the true state of every server

First add one column to the sheet `linux`. Type `gap` in H1 and this formula in H2, and copy it down to H115:

`=IF(AND(E2=D2,F2=D2),0,1)`

Then add these columns to the sheet `servers`, and copy the formulas down to row 470:

| Column | Heading | Formula in row 2 |
|---|---|---|
| K | `runs` | `=IF(COUNTIF(windows!A:A,A2)=1,INDEX(windows!D:D,MATCH(A2,windows!A:A,0))&"","")` |
| L | `linux_gaps` | `=COUNTIFS(linux!A:A,A2,linux!H:H,1)` |
| M | `first_state` | `=IF(K2=J2,"proved",IF(K2<>"","missing",IF(COUNTIF(linux!A:A,A2)=0,"unknown",IF(L2=0,"proved","missing"))))` |
| N | `state` | Copy column M and paste it here as **values** ("Paste special", then "Values") |

**Checkpoint.** `=COUNTIF(M2:M470,"unknown")` must give 128.

A formula cannot read a letter or a contract. Filter column N for `unknown` and look at the 128 servers. They are of more than one kind. For each kind, use the rule that decides. If it gives `missing`, write `missing` over `unknown` in column N.

Take care with the filter. Type the word into the cells that you see, or type it once and fill it down over the visible cells. Do not paste a block of cells: a paste can also write into the hidden rows. Then remove the filter and test your work:

- `=COUNTIF(M2:M470,"proved")-COUNTIF(N2:N470,"proved")` must give 0.
- `=COUNTIF(N2:N470,"missing")-COUNTIF(M2:M470,"missing")` must give the number of servers that you changed.

From now on, use column N. It holds values, so it does not change if you change column M or a sheet behind it. If you correct something there, correct column N by hand.

Then write down:

1. How many of the 469 servers are proved, missing and unknown.
2. The share that is proved. Show the arithmetic. Then give the highest share that is possible if every unknown server turns out to be good.
3. The same three counts for each of these four kinds: patched with Meridian Patch, patched by the vendor, Linux, and without an owner. Use the column `patched_with` for the first two. "Linux" means the 38 servers of the Linux team (`patching_team` = `Linux`). "Without an owner" means the five servers with `patched_with` = `nothing`. Two of these five run Linux too, but they do not belong to the Linux team.

**You can stop here for today.** Save the workbook.

### Task 3. Find out why

Add these columns to the sheet `servers`:

| Column | Heading | Formula in row 2 |
|---|---|---|
| O | `counted_as` | `=IF(COUNTIF(console!A:A,A2)=0,"not in the list",IF(INDEX(console!C:C,MATCH(A2,console!A:A,0))<DATE(2027,1,26),"no contact",INDEX(console!E:E,MATCH(A2,console!A:A,0))))` |
| P | `ended` | `=IF(COUNTIF(console!A:A,A2)=0,"",INDEX(console!G:G,MATCH(A2,console!A:A,0)))` |
| Q | `last_start` | `=IF(COUNTIF(windows!A:A,A2)=0,"",INDEX(windows!E:E,MATCH(A2,windows!A:A,0)))` |
| R | `started_after` | `=IF(OR(N(P2)=0,N(Q2)=0),"no time",IF(Q2>P2,"yes","no"))` |

Format columns P and Q as date and time. An empty time can show as 0 or as a day in 1899 or 1900: read it as "no time". Column R compares the two times for you: `yes` means that the server started again after the installation program had ended. You need P, Q and R only for servers whose status is `Installed`.

**P and Q are in UTC, and the windows on this page are in GST.** Add four hours before you compare a time with a window.

**First, the 268 servers.** Filter column O for `Installed`. How many of these servers are proved, missing and unknown in column N? This belongs to Part 2 of your answer.

**Windows servers patched with Meridian Patch.** Filter for `patched_with` = `Meridian Patch` and `state` = `missing`. Put every one of these servers into exactly one group, by what went wrong. Column O gives you a first division. It is not always enough: where the servers of one division do not all tell the same story, divide again. Use P, Q and R, and the columns of the sheets `console` and `windows`.

**Linux servers.** Work on the sheet `linux` with `gap` = 1. Group the rows by what went wrong. Then count the servers, and not the rows.

For each group write:

- what went wrong, in one sentence;
- how many servers, and their names (a range such as FS01 to FS04 is enough);
- the facts that show it, for one server of the group, with its values;
- what the servers of the group have in common, if you see something. Write "likely" if the files do not prove it.

Then answer three questions:

1. Which servers run the January update although the report does not count them, or counts them as failed? How many are there, and what does this say about the report?
2. Look at every row of the sheet `linux` with a date in `on_hold_since`. What does each hold cost the bank today, and what should happen with it?
3. Which servers patched with Meridian Patch are still unknown, why, and what do you ask for?

### Task 4. Look at Java and Tomcat

The console does not look at these two products. The Server team updates them by hand. Read message 3 again. Then add two columns:

- On the sheet `software`, type `old` in G1 and `=IF(ISNUMBER(SEARCH("2027-01",D2)),0,1)` in G2. Copy it down to G100.
- On the sheet `servers`, type `old_copies` in S1 and `=COUNTIFS(software!A:A,A2,software!G:G,1)` in S2. Copy it down to S470.

1. Is message 3 true? Check its three numbers against the file, and write what it leaves out.
2. How many servers have at least one old copy? Divide them into kinds that need **different** work. For each kind write the servers, the work, and whether it is late today.
3. Count the servers that are proved **and** have no old copy of Java or Tomcat: `=COUNTIFS(N2:N470,"proved",S2:S470,0)`. What share of the 469 is this?

**This is a good place to stop.** Save the workbook, and write Parts 1 to 4 of your answer while the rows are fresh in your mind.

### Task 5. Find what is urgent

1. Which servers with the date 11 February are not proved? Filter `criticality` for `Critical` and `not rated`, and `state` for everything except `proved`.
2. Compare each of them with the next windows. Which can be repaired **and** proved by 11 February? Do not forget the check.
3. For the others, say what you ask for, who signs it, and until when.

### Task 6. Write the fix plan

Write the plan in **at most 8 blocks**. Together they must cover every group of Task 3, every kind of old copy of Task 4 and the servers that are unknown. Join groups if the same people do the same work, or work that is much alike. Put the blocks in the order in which the work should start. Each block has six short lines:

1. **Group:** what is wrong, and on how many servers.
2. **Owner:** the person or team that does the work, and the service owner if a service stops.
3. **Work:** what they do first, and what they do so that it does not happen again next month.
4. **Date:** the window. If the February update repairs the group at no extra risk, you may wait for it. Say why the date allows this.
5. **Safe stop:** the size of the first batch, the result that stops the work, and the person who decides whether it goes on.
6. **Proof:** what must be read on the server before you count it as proved.

This is a block from another company, so that you see the form and the length:

> 1. **Group:** the PDF reader is old on 40 office computers, because its licence ended in October.
> 2. **Owner:** the lead of the Endpoint team. The head of Finance, whose people use the program every day.
> 3. **Work:** first renew the licence, then install the new version. For next month: a reminder 60 days before a licence ends.
> 4. **Date:** Thursday 18 March after 17:00. The fix is due on 30 April, so there is time for a second evening.
> 5. **Safe stop:** 4 computers first. Stop if one of them cannot open and print a form. The lead of the Endpoint team decides.
> 6. **Proof:** the version of the program, read on each of the 40 computers on the next day.

Choose work that fits the cause. "Install again" is not a plan for a server on which the installation will end in the same way.

### Task 7. Correct the message

1. Write the text for the board paper that replaces message 1, in at most 120 words. It gives the true figure with its two numbers, says what is unknown, and says what happens next.
2. Is message 5 right? Test it with the ring rule, column N and the times in column P, and begin with ring R0. The servers were read on 6 February. For this question, take that reading as the position on the day of each check. Write your count, what follows from it, and on which day somebody had to act.
3. Write two rules for the monthly report, so that the same mistake cannot return.

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 07 deliverable" into your answer and fill in every line. It has seven parts:

1. The report: how the 97 per cent was made, and what is wrong with it as an answer.
2. The true position, from Task 2.
3. The causes, from Task 3.
4. Java and Tomcat, from Task 4.
5. What is urgent, from Task 5.
6. The fix plan, from Task 6.
7. The corrected message, from Task 7.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Do not paste the 469 rows, and do not submit the workbook.

## References

- *Error codes* (Windows Installer), Microsoft: https://learn.microsoft.com/en-us/windows/win32/msi/error-codes
- *UpdateInstallationState*, Microsoft: https://learn.microsoft.com/en-us/previous-versions/windows/desktop/ms752934%28v=vs.85%29
- *apt-mark*, Debian manual pages: https://manpages.debian.org/trixie/apt/apt-mark.8.en.html
- *NIST SP 800-40 Rev. 4: Guide to Enterprise Patch Management Planning* (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
