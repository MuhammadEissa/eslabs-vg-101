# Lab 06 — A patch calendar and a change request

## Objectives

By the end of this lab you will be able to:

- **VG101-S06-O2** Test patches in proportion to risk
- **VG101-S06-O3** Plan rings, maintenance windows and change approval
- **VG101-S06-O4** Prepare rollback and communicate downtime
- **VG101-S06-O5** Verify installation, restart and closure by rescan

Time: about 4 to 4.5 hours, in two or more sittings. No scanner is needed.

Tasks 1 to 4 are the plan. Tasks 5 and 6 are the results. There are three good places to stop: after Task 2, after Task 4 and after Task 5.

## Scenario

It is Wednesday 10 February 2027, 08:00, at Gulf Meridian Bank, a fictional bank in the UAE. Yesterday was Patch Tuesday. The updates of the month came out at 22:00, and the patching teams are waiting for a plan. You coordinate the cycle.

Dina Khoury, the change manager, writes to you:

> I need three things today. The calendar until the last check of this cycle, with every date compared with the freezes. The test depth for the main groups of servers. And a complete change request for the new firmware of the VPN gateways. I will read it at 16:00.

One week later, Faisal Darwish, who leads the Server team, will ask you for a decision about ring R1. That is Task 6.

## Before you start

**Files.** All five are attached to this lab. Open the last three only when their task says so. They belong to later days, and a plan made with tomorrow's news is no plan.

| File | Open it in | What it holds |
|---|---|---|
| `s06-updates.csv` | Task 1 | The six updates of this cycle |
| `s06-roles.csv` | Task 1 | What the Windows servers of each ring do |
| `s06-thursday.csv` | Task 5 | Seven Linux servers after the first Thursday night |
| `s06-ring1.csv` | Task 6 | The 60 servers of ring R1 after their night |
| `s06-incidents.csv` | Task 6 | The incident list of the service desk |

The hosts, the updates and all results are invented. The updates have course ids such as UPD-2027-02-A. To keep the files short, they name the update that is on a host, and not a build number or a package release.

**Times.** The files use UTC. The bank's people use Gulf Standard Time (GST), which is UTC + 4 hours. This page gives GST, and calls each window by its GST time. In the notes of the incident list, every time is marked with UTC.

**Nights.** A night window is named by the evening on which it starts. "Tuesday night, 16 February" is really Wednesday 17 February, 01:05 to 04:05.

**Days.** Day 0 of all six updates is Tuesday 9 February. Days are calendar days. Working days are Monday to Friday. Public holidays and Ramadan hours are not modelled.

### The columns

| File | Columns |
|---|---|
| `s06-updates.csv` | `update_id`; `for` (the system); `hosts`; `highest_rating` (of the flaws that it closes); `kev_added` (empty: not on the KEV list); `class` (the highest class on any host, by the bank's priority rule; the whole update travels with it); `fix_is_in_use` (from which moment the fixed version really runs) |
| `s06-roles.csv` | `role`; `what_stops_without_it`; `ring_r0`, `ring_r1`, `ring_r2` and `ring_r3` (number of servers with this role in the ring) |
| `s06-thursday.csv` | `host`; `update_id`; `job_status` (what the installation job reported); `installed_at_utc`; `update_present` (the newest update found on the host); `last_start_utc` (last start of the host); `programs_on_old_files` (running programs that still use files from before the update). `named` in this column is the name of the DNS program |
| `s06-ring1.csv` | `host`; `role`; `console_status` (what the patching tool reports, from the exit code of the installer); `installed_at_utc`; `update_present`; `last_start_utc`; `checks_passed` and `check_note` (four short checks of the server's work, made on Wednesday morning) |
| `s06-incidents.csv` | `incident_id`; `opened_utc`; `host`; `impact`; `status`; `notes` |

`update_present`, `last_start_utc` and `programs_on_old_files` were read from the host itself: for the Linux servers on Friday 12 February at 08:30 GST, and for ring R1 on Wednesday 17 February at 09:00 GST. In `s06-thursday.csv`, `installed_at_utc` was read from the host too, from its own list of installed packages. In `s06-ring1.csv` it comes from the patching tool.

### The bank's rules for a cycle

**Class, days and run.**

| Class | Fix verified within | Run |
|---|---|---|
| P2 | 14 days | Fast |
| P3 | 30 days | Standard |
| P4 | 90 days | Standard |

**Who is in which ring.**

| Ring | Hosts | Update |
|---|---|---|
| R0, R1, R2, R3 | 10, 60, 140 and 96 Windows servers that the bank manages | UPD-2027-02-A |
| W0, W1, W2, W3 | 40, 185, 625 and 1,000 workstations. The 60 of them with the edition Pro get no more updates and are not part of this lab | UPD-2027-02-B |
| L1, L2, L3 | 4, 8 and 12 internet banking web servers. L3 is web-09 to web-16 and web-21 to web-24 | UPD-2027-02-C |

R3 holds the domain controllers of the data centre, the database servers and the other core servers. The four payments servers belong to R3 too, but they have their own window.

**Dates of the standard run.**

| Ring or group | When |
|---|---|
| R0 | The next working day after day 0, in office hours |
| R1 | The first Tuesday night after R0's first night |
| R2 | One week after R1 |
| R3 without the payments servers | One week after R2 |
| Payments servers | The first Saturday night after the night of R3 |
| W0, W1, W2, W3 | Deadlines: day 1, day 3, day 7 and day 10. The restart is forced on that day after 17:00 |
| L1, L2, L3 | L1: the first Thursday night after day 0. L2 and L3: one and two weeks after L1 |
| sftp and DNS servers | sftp-01, dns-01 and dns-02 with L1; sftp-02, dns-03 and dns-04 with L2 |
| Core banking and card servers | The same night as the payments servers, one node at a time |
| Vendor-managed servers | The vendor's next window. It installs every update that is at least three days old on that day |

**Dates of the fast run.** A fast run uses the fast nights: every Tuesday night and every Friday night. The night of day 0 does not count, because no server gets an update on day 0. A pair is never changed in one night: the first device in the first fast night after day 0, the second in the next fast night.

**Windows.**

| Window | GST | Limit |
|---|---|---|
| Tuesday night, Windows servers, and every fast run | Wednesday 01:05 to 04:05 | At most 240 servers |
| Friday night, fast run only | Saturday 01:05 to 04:05 | As above |
| Thursday night, web, sftp and DNS servers | Friday 02:00 to 04:00 | At most half of a group at once |
| Saturday night, payments, core banking, cards. One window for each cycle; if ring R3 moves, this window moves with it | Sunday 00:00 to 04:00 | The service owner is on call |
| Vendor-managed servers | Saturday 18:00 to 24:00, on 21 November 2026, 13 February 2027 and 8 May 2027 | Set by the vendor |

**Verification.** Every ring or group is verified on the first working day that begins after its window ends. If the window ends before 08:00 on a working day, this is the same day. For a workstation ring, the deadline is the end of its window. The finding must be verified as closed within the days of its class.

**The gate.** The next ring starts only when the one before passes. To pass, at least 95 per cent of its hosts have the update installed **and** in use, **and** no major incident caused by the update is open. A host that fails is repaired in the next window. An incident is **major** when it stops a service for customers or for a whole department.

- The gate is written for the whole ring, and the count never leaves a host out.
- If a ring misses the gate, the next ring does not start. Part of the next ring may still go only by a written decision of the change manager with the service owner, for hosts that do not have the role that caused the fault, after the incidents are closed. The missed gate stays on record with its figure.
- An incident closes when the service works again and its users have confirmed it. The search for the cause may go on after that.
- The sftp and DNS servers have halves and not rings. The second half starts when the first half has been checked and no major incident caused by the update is open. A host of the first half that needs a repair may get it in the window of the second half, one host after the other.

**The way back.** The way back is part of the approved change: the change manager and the service owner may start it at any hour while a major incident is open.

**Freezes.** In a freeze, no change is made to the hosts in its scope. Freeze days are GST days, from 00:00 to 24:00.

| Freeze | Days | Scope |
|---|---|---|
| FZ-01 | The last two working days of every month | Payments servers, the workstations of payment operations (ring W3), internet banking web servers, core banking servers, card servers |
| FZ-02 | 18 to 22 January 2027 | The 60 finance workstations, GMB-APP01 and GMB-APP02 |
| FZ-03 | 20 and 21 February 2027 | Payments, database and core banking servers |

If a freeze blocks a ring:

1. Only the hosts in the scope wait. The rest of the ring goes ahead.
2. The waiting hosts go in the first window of the same kind after the freeze.
3. If that would miss the limit of the class, they go in the first fast night after the freeze.

**Changes and approval.**

| Type | Used for | Approved by | Latest approval |
|---|---|---|---|
| Standard | A standard run in its own windows | Approved once a year by the change manager | Nothing more to approve. Service owners get the dates by the next working day after day 0 |
| Fast | A fast run. One change record covers all its nights | Change manager and service owner | By the end of the working day before the first fast night. If this is a Tuesday night, that means Monday |
| Normal | Anything else | Change manager and service owner | 3 working days before |

**Hours.** One ring in its window costs its team 6 hours. Two groups in the same night count as two, with one exception: the sftp and DNS servers of one night count together as one ring, and so do the core banking and card servers. The Linux team has 40 hours a week for all this work and does L1 to L3, the sftp and DNS servers, and the core banking and card servers. A night belongs to the week of its evening, and a week starts on Monday.

### The bank's rule for test depth

Read from the top, and stop at the first line that fits.

| Level | Use it when… | What is tested before the group's first window |
|---|---|---|
| Deep | the hosts are rated Critical, **or** the way back takes longer than the tolerable interruption | Everything in Normal. The way back is also practised once, with a clock |
| Normal | the hosts are rated High, **or** they can be reached from the internet | Everything in Light. The service owner also tries the three most important functions |
| Light | anything else | Install, restart, sign in, and see that the main service runs |

The rule is short on purpose. It looks at the group and not at the content of the update.

### The five calendar lines that are already done

| Line | Night or deadline | Real time (GST) | Verified on | Due |
|---|---|---|---|---|
| R0 | Wednesday 10 February | Office hours | Thursday 11 February | 11 March |
| W0 | Wednesday 10 February | After 17:00 | Thursday 11 February | 11 March |
| L1, sftp-01, dns-01, dns-02 | Thursday night, 11 February | Friday 12 February, 02:00 to 04:00 | Friday 12 February | 11 March; sftp-01: 10 May |
| W1 | Friday 12 February | After 17:00 | Monday 15 February | 11 March |
| R1 | Tuesday night, 16 February | Wednesday 17 February, 01:05 to 04:05 | Wednesday 17 February | 11 March |

## Tasks

### Task 1. Open the first two files

1. Open `s06-updates.csv` and `s06-roles.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma.
2. Save them at once as one workbook, for example `lab06.xlsx`, with one sheet for each file. **Do not save over the CSV files.** Your spreadsheet may show dates in your local form, and a saved CSV would keep the changed form.
3. On the sheet with the roles, type into an empty cell to the right: `=SUM(C2:F16)`

**Checkpoint.** The result is **306**: all Windows servers in the rings R0 to R3. If not, close the file and open it again with the comma as separator.

### Task 2. How deep must the test be?

**2a.** Give each of these eight groups a level with the bank's rule for test depth. For each one, name the fact that decided.

| Group | Rated | Reached from | Tolerable interruption of the service | Way back | Way back, measured |
|---|---|---|---|---|---|
| Print servers | Low | inside | 120 minutes | Uninstall the update | 40 minutes |
| Servers for report jobs | Medium | inside | 120 minutes | Uninstall the update | 40 minutes |
| File servers of the head office | High | inside | 120 minutes | Uninstall the update | 40 minutes |
| GMB-RDS01, remote desktop | High | internet | 120 minutes | Return to the snapshot | 20 minutes |
| Database servers | High | inside | 60 minutes | Uninstall the update | 75 minutes |
| Payments servers | Critical | inside | 60 minutes | Return to the snapshot | 20 minutes |
| Internet banking web servers | Critical | internet | None | Return to the snapshot | 20 minutes |
| VPN gateways | High | internet | 15 minutes | Previous firmware and saved settings | 45 minutes |

**2b.** Ring R0 is the only ring without real users. Compare it with ring R1 in `s06-roles.csv`. Which roles arrive in R1 although no server in R0 has them?

**2c.** Choose **two** of these roles for an extra check. For each one, say what somebody should check, who should do it, when, and why you chose this role before the others.

### Task 3. The calendar

Complete the calendar for the 13 lines of the template. For each line, write:

- the night or the deadline, with its date, and the real time in GST;
- the day on which it is verified;
- the due date;
- the type of change;
- the result of your comparison with the freezes: "none", or the freeze, and then what you did and by which line of the rules.

Compare the **real** date with the freeze days, and not only the evening that gives the night its name.

Then answer two short questions:

1. How many hours does the Linux team need in each of the four weeks that start on 8, 15 and 22 February and 1 March? Is one of these weeks too full?
2. The standard run also has windows for appliances: Friday 19 February for the first of a pair and Friday 26 February for the second. Would they be good enough for the VPN gateways? Give the reason with dates.

### Task 4. The change request

Write the change request for the firmware of the two VPN gateways, UPD-2027-02-F. Staff who work from home, and the people of several vendors, use the gateways to reach the bank. The Network Team is the service owner. The Network security team does the work.

These are the steps for one gateway. The minutes come from an upgrade in October, when somebody used a clock.

| Step | Minutes | What users notice |
|---|---|---|
| 1. Save the settings and copy them to another place | 5 | Nothing |
| 2. Move the users to the other gateway | 3 | The connection drops. They sign in again |
| 3. Install the firmware. The device restarts | 35 | Nothing: the other gateway works |
| 4. Check the gateway with test accounts | 15 | Nothing |
| 5. Move half of the users back | 3 | The connection drops. They sign in again |

The way back is to load the previous firmware and the saved settings, and to check the gateway again. It needs 45 minutes: the Network security team practised it once in October, with a clock. There is no test gateway, so the first gateway is also the test. At the bank, a way back must start at the latest 45 minutes before the window closes.

The gateways offer sign-in with a second factor for staff, and sign-in with a password for vendor accounts. Each gateway can carry all users alone for a night, but not for a full working day.

Your request needs these parts:

1. **What, where, when, why now:** both nights with real times; type of change; who approves it, and until which day.
2. **The clock** for one night: when the work ends if every step takes its planned time; how long users are interrupted, compared with the tolerable time from Task 2; the latest time at which the way back can start.
3. **The test:** what you check in step 4, and what must be true after the first night before the second gateway may start.
4. **The way back:** which observation starts it, who decides, the steps, and how you know that it worked.
5. **The notice to the users,** at most 120 words. Write it for people who do not know what firmware is.

The people of the two network teams have no names in this course. Write a role, for example "the leader of the Network Team, or the engineer who is the deputy that night".

**This is a good place to stop.** Write Parts 1 to 3 of your answer now, while the dates are fresh in your mind.

### Task 5. Friday 12 February: what may be closed?

The Linux team changed seven servers in the first Thursday night. It asks you to close the findings of all seven. Now open `s06-thursday.csv`.

For each of the seven servers, decide: **close** or **keep open**. Name the fact that decides. Use the column `fix_is_in_use` in `s06-updates.csv`. For each server that stays open, name the next step and the window in which it can happen.

Then say in one or two sentences what `job_status` is good for, and what it cannot tell you.

**This is a good place to stop.**

### Task 6. Wednesday 17 February, 14:00: the gate of ring R1

Faisal writes: "R1 looks good, nearly everything is green. Can I tell the owners of the 140 servers in R2 that we come on Tuesday?" Now open `s06-ring1.csv` and `s06-incidents.csv` and add them to your workbook as two more sheets.

**6a. Count.** `s06-ring1.csv` is the check of the ring: the state on Wednesday at 09:00 GST. The count for the gate uses this moment. Type `in_use` into cell I1 and this formula into I2, and copy it down to row 61. If your spreadsheet uses semicolons between the parts of a formula, replace each comma with a semicolon.

`=IF(AND(E2="UPD-2027-02-A",D2<>"",F2>D2),1,0)`

The formula gives 1 if the update is on the host and the host was started after the installation. Before you go on, type `=COUNTA(A2:A61)` into an empty cell to the right of the table. It must give **60**. Then filter `in_use` = 0 and look at every line that you see. You must be able to name the reason for each one. If you cannot, check the formula.

Write down: how many servers the console calls "Installed"; how many have the update in use; the percentage of the 60; and the servers that do not count, with the reason.

**6b. Find the cause.** Some servers did not pass all four checks. Which of these failures come from the update, and which do not? Give the evidence for both. Then test your explanation: is there any server that does not fit it? Explain why.

**6c. Decide.** Faisal needs an answer now: **go, stop or roll back?** Write:

- your decision about ring R2 today, and the rule that decides it;
- what happens to the servers of R1 now. Use groups, and put every server in one group;
- under what conditions R2, or a part of it, gets the update; who shows that they are met, and who decides;
- what your decision means for hosts in the later rings, and how many hosts that is.

Finish 6c before you read on.

**6d. The price of time.** Dina asks this question in every cycle, whatever the answer in 6c is: what does one week cost? Suppose that all of R2 waits one week. Use the calendar rules to find the new dates of R2, of R3, and of the payments servers with the day of their verification. Compare each of them with its due date. What do you find, and what would you do about it?

**6e. Close.** After your decision of 6c is carried out for ring R1, for how many of its servers can the finding of UPD-2027-02-A be closed? Which servers stay open?

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 06 deliverable" into your answer and fill in every line. In the calendar, separate the fields with | or with a comma. The template has five parts:

1. The test depth (Task 2).
2. The calendar (Task 3).
3. The change request (Task 4).
4. The first Thursday night (Task 5).
5. Ring R1 (Task 6).

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Do not submit the workbook.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
