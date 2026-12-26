# Lab 03 — What was really scanned, and a better plan

## Objectives

By the end of this lab you will be able to:

- **VG101-S03-O1** Choose between authenticated, unauthenticated, agent and passive methods
- **VG101-S03-O2** Design scope, schedule and credentials safely, with written authorisation
- **VG101-S03-O3** Protect fragile systems and handle scan failures
- **VG101-S03-O4** Measure scan coverage and credential success

Time: about 4 to 5 hours, in three sittings. No scanner is needed.

The sittings are Tasks 1 to 3, Task 4, and Tasks 5 to 7. Tasks 3 and 4 end with a good place to stop.

## Scenario

It is Thursday 31 December 2026 at Gulf Meridian Bank, a fictional bank in the UAE. The scanning engineer has sent the list of all scan jobs of December. Every line says "completed" and "100".

Mariam Qasim leads vulnerability management. She writes to you:

> The board will ask how much of the bank we really scan. The job list looks perfect, and that worries me. Please check it against the results for each host. Tell me what we scanned, what we scanned only from the outside of the host, and what we did not scan. Then write the plan for January that closes the gaps. Nobody starts a scan because of this work: you read files, and I take your plan to the CISO.

The CISO is the chief information security officer, the most senior person responsible for security in the bank.

## Before you start

You work only with files. **Do not scan anything for this lab.** A scan of a network that you do not own, or have no written authorisation for, can be a crime, and it can stop equipment.

**Files.** All eight are attached to this lab. The bank, its hosts and all results are invented. All times are in UTC. The bank's local time is four hours later.

| File | What it holds |
|---|---|
| `s03-scan-jobs.csv` | 25 rows, one for each scan job of December 2026 |
| `s03-host-results.csv` | 5,354 rows. Each row is one address that one job tried. You work in this file |
| `s03-hosts.csv` | 2,340 rows. Every host of the bank on 31 December 2026, from the inventory that was checked and corrected. This list is right |
| `s03-target-lists.csv` | The addresses that each scan is told to try |
| `s03-scanner.log` | The scanner's own messages. Open it in a text editor |
| `s03-calendar.csv` | Changes, incidents, maintenance windows and freezes, and the scans planned for January |
| `s03-authorisation.txt` | The written permission to scan, with its rules |
| `s03-outside-scan.txt` | The letter of the company that scans the bank from the internet |

**Words in the files.** *DMZ*: the part of the network for hosts that can be reached from the internet. *EDR console*: the page that shows what the protection programs on the bank's computers have seen. *Ring*: a group of hosts that is changed on the same night. *Appliance*: a device with its maker's own closed software, such as a router. *Image*: a ready-made copy of a configured system, from which computers are installed. *Kiosk*: a computer in a public place that runs one program for visitors. *MW* and *FZ*: the numbers of the bank's maintenance windows and change freezes.

### The scans

| Scan | Hosts | Login planned? | A result is current if its day is on or after |
|---|---|---|---|
| SC-01 | Domain controllers and the bank's own Windows servers | yes | 25 December 2026 |
| SC-02 | Workstations, in three parts: A Dubai, B Abu Dhabi with the kiosks, C branches | yes | 11 December 2026 |
| SC-03 | Linux servers | yes | 25 December 2026 |
| SC-04 | Appliances: firewalls, VPN gateways, web proxies, the EDR console and the branch routers | no | 1 December 2026 |
| SC-05 | Servers that vendors manage | no: the contracts do not allow it | 1 December 2026 |
| SC-06 | Discovery sweep: it only asks which addresses answer | no | never counts, see below |
| SC-07 | The outside addresses, from the internet | no | separate, see Task 5 |
| SC-08 | Check after a change: only the few findings that the change should close | as the group's own scan | never counts, see below |
| SC-09 | Addresses that the sweep found and no inventory explained | no | 1 December 2026 |

The dates follow the rhythm of each scan. SC-01 and SC-03 run every week, so a result may be 7 days old on 31 December. SC-02 reaches each part every third week, so a result may be 21 days old. The others run once a month.

SC-06 and SC-08 do not look for all flaws, so they never make a host "scanned". The teams proved some changes in another way. That is why the list has SC-08 jobs for Windows servers only. The SC-08 job on the first working day after a window of MW-01 tries exactly the hosts for which that window was open. So you can read there which hosts belong to a ring.

**What the files leave out.** The target lists hold whole ranges. The jobs and results leave out every address that never belonged to a host in the inventory. A server can have a second address. The inventory and the results show it only once, at its main address. None of this changes a number in this lab.

### The columns

`s03-host-results.csv`:

| Column | Letter | Meaning |
|---|---|---|
| `job` | A | Number of the job, such as J-1201 |
| `scan` | B | SC-01 to SC-09, without SC-07. The result of SC-07 is the letter `s03-outside-scan.txt` |
| `day` | C | Day on which the job ran |
| `host` | D | The host that the inventory gives for this address. Empty if no host of the bank has this address today |
| `address` | E | The address that the job tried |
| `answered` | F | `yes` if anything at this address replied |
| `finished` | G | `yes` if the job ran all its checks on this host to the end |
| `login` | H | `ok`, `refused`, `not tried` (nothing answered) or `not used` (this scan works without a login) |
| `software_read` | I | `yes` if the scan could read the list of installed software and updates |
| `checks` | J | `all`, `safe` (without checks that could disturb a device), `listed only` or `none` |
| `last_contact_utc` | K | The last time the host replied during this job |

`s03-hosts.csv` has `host`, `address`, `type`, `system`, `zone`, `criticality`, `exposure`, `outside_address`, `service_owner`, `patching_team`, `department` and `planned_scan` (columns A to L). The last one is the scan that should cover the host.

`s03-scan-jobs.csv` has `job`, `scan`, `part`, `start_utc`, `end_utc`, `targets` (how many addresses of the job stand in the results; for SC-07, how many the provider tried), `progress_percent` and `status`.

`s03-target-lists.csv` has `scan`, `first_address`, `last_address`, `what` and `list_changed_on`. `s03-calendar.csv` has `day`, `start_utc`, `end_utc`, `kind` and `what`. A window that starts at 21:05 and ends at 00:05 ends on the next day.

### The three states

Give every host one state for 31 December 2026. Use its **best current result**.

| State | A current result exists that… |
|---|---|
| **with login** | finished, **and** the login was `ok`, **and** the software list was read |
| **without login** | finished, but the login or the reading of the software list is missing |
| **not scanned** | does not exist, or did not finish |

A login that cannot read the software list tells you no more about missing updates than a look from the network. That is why it does not count as a scan with login. These states are the bank's own choice for this audit.

### Two figures

- **Coverage** = hosts scanned (with or without login) ÷ all hosts in `s03-hosts.csv`.
- **Login success** = hosts scanned with login ÷ all hosts for which a login is planned (SC-01, SC-02 and SC-03).

Write each figure with both numbers and one decimal, for example "45 of 60, 75.0 per cent".

### Facts for the plan

- Security engineering runs the scanner and changes the target lists. Only the CISO can sign a change to the authorisation: a new range, a new method, or a job outside the usual times.
- "Two working days of notice" means that two full working days lie between the message and the job. Working days are Monday to Friday. Ignore public holidays: this lab has none.
- The patching team of a host changes its accounts and rights, and it can read the version and the settings on the host or device itself. The Network security team changes the rules of internal firewalls.
- Access for the scanner itself is approved in advance and needs no maintenance window. A change freeze still counts. A limit on who may sign in, set as a protection, is not part of this: changing it needs the owner's agreement, and no date for that is known.
- All your messages go out today, Thursday 31 December. Plan with these times:

| Work | Ready after |
|---|---|
| Change of a target list or of the provider's list | the same day |
| Access for the scanner, when the cause is known | One full working day: Friday 1 January |
| Finding and repairing a cause that nobody knows yet | Five full working days: Thursday 7 January |
| A signature of the CISO | Five full working days: Thursday 7 January |
| A change by a vendor | Two weeks |

- The bank has 400 unused licences for the scanner's **agent**, a small program that checks a Windows computer from the inside and reports to the scanner. No agent is installed today. The Endpoint team can install agents within one full working day, when everything else is ready. The vendors' contracts do not allow agents.
- `s03-calendar.csv` ends with January. For a later scan, use the rhythm in the authorisation. SC-07 also reaches the outside addresses of the network devices. It goes on as planned, unless your plan says something else.

## Tasks

### Task 1. Prepare the workbook

1. Open `s03-host-results.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma. In LibreOffice, choose "English (USA)" as the language in this window, so that the days are read as dates.
2. Save it at once as a new workbook, for example `lab03.xlsx`. **Do not save over the CSV file.**
3. Name the sheet `results`.
4. Add a second sheet with the name `hosts`. Open `s03-hosts.csv`, copy all its cells and paste them into cell A1 of this sheet.

**Check that the days are dates.** Type `=COUNT(C2:C5355)` into cell P1 of the sheet `results`. It must give **5354**. If you get 0 or another number, your spreadsheet has read the days as text. Close the file and import it again as in step 1. If the column shows the days in your local format, that is fine.

### Task 2. Which results are current?

Add two columns to the sheet `results`. Type the heading in row 1 and the formula in row 2. Then copy the formulas down to row 5355. If your spreadsheet uses semicolons between the parts of a formula, replace each comma with a semicolon. If it changes the quotation marks into curly ones, type them again.

| Column | Heading | Formula in row 2 | What it does |
|---|---|---|---|
| L | `current` | `=IF(OR(AND(OR(B2="SC-01",B2="SC-03"),C2>=DATE(2026,12,25)),AND(B2="SC-02",C2>=DATE(2026,12,11)),B2="SC-04",B2="SC-05",B2="SC-09"),1,0)` | 1 if the result is current, otherwise 0 |
| M | `level` | `=IF(AND(L2=1,G2="yes"),IF(AND(H2="ok",I2="yes"),2,1),0)` | 2 finished with a useful login, 1 finished without one, 0 not usable |

**Checkpoint.** `=SUM(L2:L5355)` in cell P2 must give **2324**. If not, look first whether the formula was copied down to row 5355.

The formulas read whole columns, so you may sort and filter both sheets. This number counts rows and not hosts. Some hosts have two current rows, some rows have no host, and some hosts have no row.

### Task 3. The state of every host

1. Add two columns to the sheet `hosts`, down to row 2341. This can take your computer up to a minute.

| Column | Heading | Formula in row 2 |
|---|---|---|
| M | `state` | `=IF(COUNTIFS(results!D$2:D$5355,A2,results!M$2:M$5355,2)>0,"with login",IF(COUNTIFS(results!D$2:D$5355,A2,results!M$2:M$5355,1)>0,"without login","not scanned"))` |
| N | `current_rows` | `=COUNTIFS(results!D$2:D$5355,A2,results!L$2:L$5355,1)` |

2. Count the three states for each planned scan. This formula, for example, counts one cell of the table: `=COUNTIFS(L$2:L$2341,"SC-01",M$2:M$2341,"with login")`. A pivot table with `planned_scan` as rows, `state` as columns and the count of `host` gives the same result.
3. Calculate coverage and login success, with both numbers of each.
4. Answer three questions in one or two sentences each:
   - What do `completed` and `100` in the job list really tell you, and what not?
   - A colleague divides the hosts with login only by the hosts that finished a scan in SC-01, SC-02 and SC-03. What figure does he get? Which hosts disappear from it?
   - Another colleague uses every result of December, not only the current ones. (Without SC-06 and SC-08, which never count.) Would her coverage be higher or lower, and what would be wrong with it?

**This is a good place to stop.** Save the workbook, and write Part 1 of your answer.

### Task 4. Find out why

Look at two kinds of hosts in the sheet `hosts`:

- every host with the state `not scanned`;
- every host with the state `without login` for which a login **is** planned (filter `planned_scan` for SC-01, SC-02 and SC-03).

Put them into groups with the same cause. Use the filter and look at names, addresses, owners and `current_rows`. Then look at the rows of these hosts in the sheet `results`, and read the scanner log, the calendar and the target lists.

For each group write one line: the hosts, their number, the state, what the results show, the cause, and where you found it (file and day). Each host belongs to exactly one group, so the numbers of your groups must add up to your counts from Task 3.

Two rules:

- Two groups can look alike in the results and have different causes. Two hosts in one row range can also have different causes.
- If the files do not prove a cause, write "not confirmed", your best explanation, and whom you would ask.

**This is another good place to stop.** Write Part 2 of your answer first.

### Task 5. Compare with the permission

Read `s03-authorisation.txt` line by line.

1. Compare it with the jobs of December: times, checks, windows, and what happened during the job. Which jobs broke which rule? Give the job number, the rule or part, the evidence and what it led to.
2. What needs a new signature before it can be done? Check every gap from Task 4, and also every method that you want to use in Task 7. Give the reason from the authorisation.
3. Compare the outside addresses in `s03-hosts.csv` with the letter in `s03-outside-scan.txt`. Is every address on the list? If not, which host stands behind it, and why does this matter?

### Task 6. Which devices need more care?

Did a scan harm anything in December, or put it at risk?

1. Name the devices and give the evidence, with times.
2. What should have happened at that moment, by the bank's own rules?
3. How will the bank learn about the flaws of this kind of device from now on? Describe the method, the person who must be ready, and the point at which the work stops. Cover all devices of the same kind.

### Task 7. The scan plan for January

Write one line for each group from Task 4, and one for a gap from Task 5 if you found one. Each line needs:

- **Method:** with login, without login, agent, or another way to get the facts;
- **Do first:** what must be changed, and which role does it;
- **Signature:** none, or what the CISO must sign;
- **When:** day and time in UTC of the first planned scan in January or later that comes after the work before it. You may propose an earlier extra job instead; it needs a signature. If your method has no planned scan, such as an agent or reading by hand, give the first day on which it can bring a result. Break no rule of the authorisation;
- **Check:** which field in the next result will show that the gap is closed.

Your plan must not leave any host less protected than it is today.

Then write a message to the CISO in at most 120 words. Give the two figures, the gap that worries you most and why, and the signatures that you need.

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 03 deliverable" into your answer and fill in every line. It has six parts:

1. The states and the two figures, from Task 3.
2. The groups and their causes, from Task 4.
3. The comparison with the permission, from Task 5.
4. The devices that need more care, from Task 6.
5. The scan plan for January, from Task 7.
6. The message to the CISO, from Task 7.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Write ranges such as "GMB-FS07 to FS12". For a long group with scattered names, write the number and how you filtered for it, not every name. Do not submit the workbook.

## Optional: see a real scan

This part gives no marks, and nothing in the lab depends on it.

**Scan only machines you own or are authorised in writing to test.** Here that means one test machine of your own, on your own home network. Do not scan a computer of your employer, your school, a neighbour or a website, even with a free tool and good intentions.

Know the limits of the free scanners first (published by their makers, at the time of writing, Dec 2026):

- **Nessus Essentials:** 5 IP addresses, a licence of 30 days, tests for new flaws arrive 30 days late, and no reports or data export. It is for personal, educational and non-commercial use.
- **OPENVAS FREE:** a virtual machine with 2 processors, 5 GB of memory and a virtual disk of 500 GB. You ask for it through a contact form, so you may have to give personal details. It is for private use. Tests for many products of large companies are not in the free set.

If you have such a machine and a scanner:

1. Make a backup of the test machine.
2. Scan it once without a login, with safe checks on. Write down the number of findings.
3. Scan it again with a login that you made only for this test. Write down the number again.
4. Find the place in the result that says whether the login worked.
5. Delete the login when you have finished.

Compare the two numbers. A clean result does not prove that the machine is safe: perhaps no test exists for what is installed on it.

## References

- *Technical Guide to Information Security Testing and Assessment*, NIST SP 800-115 (September 2008), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf
- *CIS Controls Assessment Specification, Control 7: Continuous Vulnerability Management*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
- *Tenable Nessus Essentials*, Tenable: https://www.tenable.com/products/nessus/nessus-essentials
- *OPENVAS FREE*, Greenbone: https://www.greenbone.net/en/openvas-free/
