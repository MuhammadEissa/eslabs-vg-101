# Lab 04 — Check 40 findings and write three tickets

## Objectives

By the end of this lab you will be able to:

- **VG101-S04-O1** Read a finding critically: plugin output, version logic, evidence
- **VG101-S04-O2** Confirm or reject a finding without exploiting it
- **VG101-S04-O3** Explain backported fixes and other common false positives
- **VG101-S04-O4** Group findings by root cause and fix
- **VG101-S04-O5** Write a ticket an administrator can act on

Time: 4 to 5 hours, in three sittings. No scanner is needed.

| Sitting | Work | Time |
|---|---|---|
| 1 | Tasks 1 and 2, and the first 20 findings of Task 3 | About 90 minutes |
| 2 | The other findings of Task 3, and Task 4 | About 90 minutes |
| 3 | Task 5, and the text that you submit | 60 to 120 minutes |

The lab tells you where to stop.

## Scenario

It is Tuesday 5 January 2027, in the morning, at Gulf Meridian Bank, a fictional bank in the UAE. The last scans have finished. Before findings go to the teams, somebody checks them. Today this is you, and your part is 40 findings.

Mariam Qasim leads vulnerability management. She writes to you:

> Last month we sent the teams a list that nobody had checked. The Linux team spent two days on flaws that were already fixed, and now they do not trust us. Please check these 40. Tell me what is true, what is not, and what we cannot know yet. Then put the true ones together by the work they need, and write three tickets that a team can use without calling us.

Colleagues read the evidence from the hosts this morning. You never test a flaw by using it. Everything you need is in the files, or the files say that it is missing.

## Before you start

**Files.** All five are attached to this lab.

| File | What it holds |
|---|---|
| `s04-findings.csv` | 40 rows. Each row is one report of the scanner. You work in this file |
| `s04-hosts.csv` | 32 rows. The hosts, their addresses, their owners and their teams |
| `s04-evidence.csv` | 159 rows. What was read from each host on 5 January 2027 |
| `s04-advisories.csv` | 31 rows. What the publishers say about each flaw and where it is fixed |
| `s04-ticket-template.txt` | The form for a ticket |

The flaws, the fixed versions and the advisories are real. They come from the course's snapshot of 25 December 2026 and from pages of the publishers read on the same day. Do not look up newer versions: your result would no longer match the lab. The hosts, the people, the scan results and the vendor of the web proxies are invented.

### The columns

| File | Columns |
|---|---|
| Findings | `finding_id`, `scan`, `scan_date`, `reported_for` (a host name, or an address if the scan knew no name), `finding`, `cve`, `how_checked` (what the scanner looked at), `scanner_output` (what it wrote) |
| Hosts | `host`, `address`, `outside_address` (how the internet sees the host; empty if the internet cannot reach it), `operating_system`, `purpose`, `service_owner`, `patching_team` |
| Evidence | `host`, `read_with` (the tool or page), `item`, `value` |
| Advisories | `cve`, `published_by`, `applies_to`, `fixed_from` (the first version with the fix), `note` |

SC-01, SC-02 and SC-03 are scans that log in to the host. Some of their checks still read only a banner over the network: `how_checked` tells you. SC-04, SC-05 and SC-09 look from inside the bank without a login. SC-07 looks from the internet.

A few words in the evidence:

- **winver** and **systeminfo:** two small programs of Windows. `winver` shows the full build. `systeminfo` shows the last start, but only the first part of the build.
- **/proc/version_signature:** a file in which Ubuntu shows the full release of the running kernel. **uname -r** shows it on Red Hat. We left out the ending `.x86_64`, which only names the type of processor.
- **uptime -s:** a command that shows the last start of a Linux system.
- **Deployment console:** the program with which the Endpoint team installs programs on workstations. A program needs a **package** there. Without one, the console never touches the program.
- **Scheduled task:** a job that a computer starts by itself at fixed times.
- **Firmware:** the software of a device such as a VPN gateway or a web proxy. **Pair:** two devices for the same service. One is active, and the other, the standby, takes over if the first one stops.
- **On hold:** an administrator told the package tool not to touch this package.
- **Old files still in use:** a program started before an update and still works with the old file.
- **HTTP/2:** a newer form of the web protocol, which a web server can have on or off.
- **DTLS:** a way to encrypt traffic that the VPN service can use.
- **C library:** the collection of basic functions that nearly every program on Linux uses. There is more than one; **glibc** (the GNU C library) and **musl** are two of them.
- **PAM:** the part of a Linux system that checks the sign-in of users.
- **KB number:** the number of an update of Microsoft. **CAB:** a kind of packed file, like a ZIP file.
- **GST:** the time in the UAE, four hours ahead of UTC.

### The four results that the bank uses

These words are the bank's choice. Other companies use other words.

| Result | When | What you write with it |
|---|---|---|
| **Confirmed** | The four questions of Lesson S04-L02 have the answer "yes": right host, flawed version, running or in use, flawed part there | The fact that proves it |
| **False positive** | One of the four questions has a "no" that you can prove | The fact that proves it |
| **Cannot tell yet** | The evidence does not decide | What is missing, and whom you ask |
| **Repeat of F-…** | The same flaw on the same host is already in an earlier row | The number of the earlier row. A repeat has no result of its own |

The fourth question needs work only if the advisory names an optional part or a setting. If it names none, the flaw is in a part that is always there, and the answer is "yes".

## Tasks

### Task 1. Prepare the workbook

1. Open `s04-findings.csv` in Excel or LibreOffice Calc. If a window asks about the separator, choose the comma. **If your computer writes 0,5 and not 0.5,** set the point as the decimal sign before you open any of the files. In Excel, look for "Use system separators" in the options and turn it off. In LibreOffice, choose "English (USA)" as the language in the import window. Otherwise a version such as 9.8 can turn into a date.
2. Save it at once as a new workbook, for example `lab04.xlsx`. **Do not save over the CSV file.** Your spreadsheet may show dates in your local format, and a saved CSV would keep the changed form.
3. Name the sheet `findings`.
4. Add three sheets: `hosts`, `evidence` and `advisories`. Open each of the other CSV files, copy all its cells and paste them into cell A1 of its sheet.
5. On the sheets `evidence` and `advisories`, switch on the filter (Data, then Filter or AutoFilter). Then you can show the rows of one host or one CVE.

**Check that everything has arrived.** Type each formula into an empty cell far to the right of the data on its own sheet, for example in column P. If your spreadsheet uses a comma as the decimal sign, write a semicolon in place of each comma inside a formula.

| Sheet | Formula | Result |
|---|---|---|
| `findings` | `=COUNTIF(B2:B41,"SC-03")` | 17 |
| `findings` | `=COUNTIF(B2:B41,"SC-01")` | 11 |
| `hosts` | `=COUNTA(A2:A33)` | 32 |
| `evidence` | `=COUNTA(A2:A160)` | 159 |
| `advisories` | `=COUNTA(A2:A32)` | 31 |

If a number differs, a copy is not complete. Copy that sheet again.

### Task 2. Find the host and the repeats

1. On the sheet `findings`, write `host` in I1, `same` in J1, `result` in K1, `proof` in L1 and `group` in M1.
2. In I2, type `=D2`. Copy it down to I41.
3. Some rows name an address and not a host. Look for the address on the sheet `hosts`, in the whole of the columns `address` and `outside_address`. Then type what you find over the formula in column I of the same row.
4. In J2, type `=COUNTIFS($I$2:$I$41,I2,$F$2:$F$41,F2)`. Copy it down to J41. The formula counts the rows with the same host **and** the same CVE.
5. Where J shows 2, two rows report one flaw on one host. The row with the higher number is the repeat. Write `repeat of` and the earlier number in column K.

**Do not sort the list after this step.** If you sort only some of the columns, names and findings no longer belong together. Use the filter.

### Task 3. Check each finding

For each row that is not a repeat, work in this order:

1. **The claim.** What does the scanner say, and what did it look at?
2. **The advisory.** Filter `advisories` by the CVE. There can be several rows. Which one fits what is installed on this host?
3. **The evidence.** Filter `evidence` by the host. Compare the installed version with `fixed_from`. Then ask what is running, and if the part with the flaw is there.
4. **The result.** Write one of the results in column K, and the fact that decides in column L. For "cannot tell yet", write what is missing and whom you ask.

How to compare versions: go from left to right, number by number. The first number that differs decides. So `5.15.0-94.104` is older than `5.15.0-101.111`, because 94 is less than 101. Compare a package only with the line of **its own** publisher and of the same system version. This is also true for the question which versions have the flaw: "versions from 1.9" in a line of the project speaks about the project's own versions, and not about the packages of a distribution.

If two people could read the evidence in different ways, choose the result that you can prove, and write your doubt in column L.

**Two places to stop.** The first is after F-10720. The second is after F-10740. Save the workbook each time.

### Task 4. Put the confirmed findings into groups

Take only the confirmed findings, without the repeats. **One group is work that one team does in the same way, for the same cause.** Two rules help:

- If one job on a host closes several findings, they belong to one group.
- If the fix is missing for another reason, or needs other work, it is another group, even if the CVE is the same.

Write a short group name in column M. For each group, write down the team, the cause, the fix, the hosts and the numbers of the findings. Take the cause from the evidence. If the files show that a fix is missing but not why, write "cause not known" after what you can see. This is a full answer.

**The third place to stop.** Save the workbook.

### Task 5. Write three tickets

Use `s04-ticket-template.txt`. Write one ticket for each of these:

1. **Server team:** your group with the most hosts.
2. **Linux team:** your group with the most hosts.
3. **Network security team:** your group with the most hosts.

Write one ticket for the whole group, also if its hosts have different owners. Name every owner in line 2. If two of your groups for a team have the same number of hosts, take the one with more findings.

A ticket is good if the team can start and finish the work without asking you anything. Use the exact version from the advisory. Take the rest from these two tables. They show the bank's rules for a **normal change**, a change that is planned and approved before it starts.

| Hosts | Next windows (GST) | Limit |
|---|---|---|
| Windows servers | Wed 13 January, 01:05 to 04:05; Wed 20 January, same hours | At most 240 servers in one window |
| Web servers, partner file exchange, internal DNS | Fri 15 January, 02:00 to 04:00; Fri 22 January, same hours | At most half of all servers of one kind at once. There are 24 web servers, so at most 12 of them |
| Appliances (VPN gateways, web proxies) | Fri 22 January, 21:00 to 24:00; Fri 29 January, same hours | One of a pair at a time. The service of the pair may stop for 15 minutes in total in the whole window |

| Hosts | Before the work | The way back |
|---|---|---|
| Windows servers | The backup of the evening before is good. A snapshot, which is a saved state of the whole server, in the first 15 minutes | Uninstall the update, or return to the snapshot |
| Web servers | The same | Return the server to the snapshot |
| Appliances | Save the configuration | Install the previous firmware and load the saved configuration |

- **Space for an update.** A Windows server needs at least 20 GB free on drive C: before the installation. This is the bank's own figure.
- **New updates.** Microsoft publishes the updates of January on Tuesday 12 January at about 22:00 GST. The bank puts no update on a server on the day it appears, and test servers get it first.
- **Approval.** The change manager, Dina Khoury, and the service owner approve a normal change. They need 3 working days: 6, 7 and 8 January.
- **Hosts with an outside address.** A stranger can reach them. If your ticket has one, add to line 9: "Mariam Qasim is asked today to request an emergency change." At the bank, the change manager and the CISO approve an emergency change, by phone. The CISO is the head of information security. It is for P1 only, the most urgent class. You learn in Session 05 which findings are P1. An emergency change can use any night, and a host that gets one leaves your ticket and gets its own.
- **Check after the work.** The vulnerability management team checks on the first working day that begins after the window, before 17:00 GST. Working days are Monday to Friday.
- **Proof.** A tool that says "installed" is not a proof. The proof is read from the host itself, after the work, and shows two things: the fixed version is there, and it is the one that is running.

Leave the due date as it is on the form. Priorities are the subject of Session 05.

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 04 deliverable" into your answer and fill in every line. It has five parts:

1. The 40 results: one short line for each finding, in the order of the numbers.
2. The false positives: why the scanner was wrong, and what would make the finding true.
3. The open findings: what is missing, whom you ask, on which day you look again, and what each answer would mean.
4. The groups.
5. The three tickets.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000: in Part 1, use at most 20 words for each finding. Do not paste the evidence, and do not submit the workbook.

## References

- *Backporting Security Fixes*, Red Hat: https://access.redhat.com/security/updates/backporting
- *Ubuntu security notices*, Canonical: https://ubuntu.com/security/notices
- *Security Update Guide*, Microsoft: https://msrc.microsoft.com/update-guide/
- *Debian security FAQ*, Debian: https://www.debian.org/security/faq

This product uses the NVD API but is not endorsed or certified by the NVD.
