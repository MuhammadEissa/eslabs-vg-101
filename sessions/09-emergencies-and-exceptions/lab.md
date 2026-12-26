# Lab 09 — An emergency in four releases

## Objectives

By the end of this lab you will be able to:

- **VG101-S09-O1** Decide when a vulnerability is an emergency
- **VG101-S09-O2** Run the first 72 hours: find, contain, patch, look for compromise
- **VG101-S09-O3** Choose and test compensating controls when no patch exists
- **VG101-S09-O4** Write an exception with an owner, a reason and an end date
- **VG101-S09-O5** Communicate under uncertainty

Time: 5 to 6 hours, in two to four sittings. No scanner is needed.

| Sitting | What you do | Time |
|---|---|---|
| 1 | This page, the files, Release 1 | 90 to 105 minutes |
| 2 | Release 2 | 60 to 70 minutes |
| 3 | Release 3 | 65 to 80 minutes |
| 4 | Release 4 and the look back | 90 to 105 minutes |

You can do one release in each sitting, or two together. Stop **between** two releases, and not in the middle of one: write the answers to the release first, and leave the next file closed.

## Scenario

You work for Gulf Meridian Bank, a fictional bank in the UAE. It is March 2027. You are the analyst on duty for vulnerabilities, and you report to Mariam Qasim, who leads vulnerability management.

A call comes in on Monday morning. The story then goes on for three days. You receive it in four parts, called **releases**. Each release is one file. It tells you what people at the bank know at that moment, and it asks for your decisions.

In real work, early information is often wrong or incomplete. The same is true here. You must decide with what you have, write down why, and correct yourself later. **You are marked for your reasons, and not for a lucky guess.**

The product, its maker and the vulnerability in this lab are invented. The id of the vulnerability, INV-2027-001, is an id of this course and not a CVE ID.

**Two clocks.** This lab has two kinds of time.

- **Story time** is the time at the bank, such as Monday 15 March, 07:30. It stands at the top of each release. When a question asks for a time, such as "until when do you wait for this person?", answer in story time.
- **Your own clock** is the real time at your desk. You need it for two things: the time limit of a release, and one line in your log.

A pause changes nothing in the story. If you go on two days later, the next release still begins at its own story time. The time limit counts only the minutes in which you work. When you come back, read your log first. This reading does not count.

## Before you start

**Files.** All seven are attached to this lab.

| File | When you open it |
|---|---|
| `s09-software.csv` | At the start |
| `s09-connections.csv` | At the start |
| `s09-release-1.txt` | At the start |
| `s09-release-2.txt` | When your answers to release 1 are written |
| `s09-release-3.txt`, together with `s09-release-3-data.csv` | When your answers to release 2 are written |
| `s09-release-4.txt` | When your answers to release 3 are written |

Nothing stops you from opening a file early. If you do, the lab becomes a reading exercise, and you lose the practice that you came for.

### The two files that are open from the start

`s09-software.csv` lists programs that wait for connections from other computers. The bank's scanner read them with a login on Saturday 13 March 2027, on the 306 Windows servers that the bank patches itself. Programs that do not wait for connections are in the list only if they belong to one of the same products. Vendor-managed servers are not in this file. The file is shortened for this lab. Other programs, such as those in the examples of the lessons, are not in it.

| Column | Letter | Meaning |
|---|---|---|
| `host` | A | The server |
| `login` | B | `ok`, or `refused` if the scanner could not sign in. Then the rest of the row is empty |
| `program` | C | The name that the program shows |
| `publisher` | D | The maker that the program names |
| `version` | E | The version, with a `v` in front |
| `main_file` | F | The file that runs |
| `listens_on_port` | G | The TCP port on which it waits. Empty if it does not wait |
| `read_on` | H | The day of the scan |

`s09-connections.csv` shows who connected to whom inside the bank in February 2027. The internal firewall and the switches recorded it. It is an extract: it holds only some kinds of traffic.

| Column | Letter | Meaning |
|---|---|---|
| `source_address` | A | The address that opened the connection. Addresses that begin with 10.99. belong to the bank's VPN |
| `source_host` | B | The name of this computer. Empty for the VPN |
| `destination_host` | C | The host that was asked |
| `port` | D | The TCP port on the destination |
| `days_used` | E | On how many days of February this connection was seen |
| `first_seen`, `last_seen` | F, G | The first and the last of these days |

A port is a numbered entrance on a host through which one program can receive messages.

### Open the files

1. Open each CSV file in a spreadsheet. Your spreadsheet must split the columns at the comma. If all text is in one column, use the import function and choose "comma" as the separator.
2. Save each one as a spreadsheet file (`.xlsx` or `.ods`) under a new name. Do not save over the CSV file.
3. Some countries write formulas with a semicolon in place of each comma. If a formula gives an error, try `;` in place of `,`.
4. If you sort, select all columns first. Otherwise the rows are mixed up. A filter is safer: choose Data, then the filter command (Filter or AutoFilter). Useful columns to filter are `main_file` in `s09-software.csv` and `port` in `s09-connections.csv`.

**Checkpoint.** Type these formulas in an empty cell of the right file:

| File | Formula | Result |
|---|---|---|
| `s09-software.csv` | `=COUNTA(A2:A745)` | 744 |
| `s09-software.csv` | `=COUNTIF(F2:F745,"hbagent.exe")` | 305 |
| `s09-connections.csv` | `=COUNTA(C2:C390)` | 389 |
| `s09-connections.csv` | `=COUNTIF(D2:D390,1433)` | 12 |

If a number differs, import the file again before you go on.

### The bank's rules that you need

All of these rules are the bank's own choice. Other organisations choose other rules.

**The priority rule of the bank.**

1. **Start.**
   - On the KEV list: **P1** on an internet-facing host, **P2** on an internal host.
   - Otherwise, a CVSS score of 7.0 or more, **or** a missing CVSS score, **or** a missing EPSS value: **P2** on an internet-facing host, **P3** on an internal host.
   - Anything else: **P4**.
2. **Raise by one class, once,** if the EPSS value is 0.10 or more, or if the host's criticality is `Critical` or `not rated`. A raise never makes a P1.

The KEV list is the list of known exploited vulnerabilities of CISA, an agency of the United States. It holds only flaws with a CVE ID. A declared emergency is always P1.

**The emergency test of the bank.** Declare an emergency when three things are true together:

- (a) the flaw is on one of our hosts, or may be;
- (b) an attacker could use it before the normal plan would close it;
- (c) the damage could reach a Critical service, our customers or the control of other systems.

"Not known" counts as "yes" until somebody has checked it. You propose an emergency to the vulnerability management lead, who takes the proposal to the CISO. The CISO, the most senior person responsible for security, declares it. The decision names a time at which people look at it again, and it can be ended.

**An emergency change.** The change manager and the CISO approve it by phone. It is written up within 1 working day.

**The people on call, in this order.** The SOC shift lead has already called you.

1. Mariam Qasim, vulnerability management lead
2. Dina Khoury, change manager
3. The CISO

Each person has 30 minutes to answer before the next one is called. If somebody else calls for you, two calls may run at the same time. Dina Khoury and the CISO are both needed for an emergency change. The SOC is the team that watches for attacks, day and night. Karim Nassar leads it.

**P1.** The fix is due on day 3. Day 0 is the day on which the bank first saw the flaw. An exception for P1 is approved by the CISO. It starts on the due date and lasts at most 14 days.

**How much a host matters.** This is a part of the bank's host list, in the order of the names:

| Hosts | What they do | Criticality |
|---|---|---|
| GMB-APP01 to APP12 | Run the core applications of the departments | High |
| GMB-BKP01 to BKP03 | Keep the backups of all servers | Critical |
| GMB-DC01 to DC06 | Domain controllers: check the sign-in of every user | Critical |
| GMB-FS01 to FS46 | Keep the files of the departments | High |
| GMB-JMP01 to JMP04 | Jump servers: administrators sign in there first, and then go on to the payments, core banking and card servers | High |
| GMB-PAY01 to PAY04 | Send and receive the payments of the customers | Critical |
| GMB-RDS01 to RDS04 | Remote desktop servers: give staff a Windows desktop over the network | High |
| GMB-SQL01 to SQL07 | Hold the databases of the applications | High |
| GMB-SRV001 to SRV213 | Other servers | Medium |
| GMB-VND001 to VND120 | Servers that a vendor manages for the bank | Medium |

## Tasks

**Your log.** Copy the template from "Submit your work" into a document. This is your log. For each release, do these five steps in this order:

1. Open the file or files of the release, and read all of it once.
2. Work on the questions at the end of the file. The file says how much time you have after the first reading. If the time ends, write what you have. Speed earns no marks and costs none.
3. Write each answer with its reason: name the record or the sentence that you use.
4. Write the line "What I assume". An assumption is something that you treat as true, although nobody has shown it yet. Two or three are enough.
5. Write the date and the time on your own clock. It shows that these answers were finished before you read on. Only then open the next release.

**Never change an earlier answer.** If you see later that it was wrong, add a line that starts with `Correction` to the release in which you noticed it. A wrong assumption costs no marks if it was reasonable and you marked it as an assumption. A mistake that you find and correct yourself keeps part of its marks.

**Task 1. Release 1 (26 marks).** Answer questions 1a, 1b and 1c.

**Task 2. Release 2 (20 marks).** Answer questions 2a, 2b and 2c.

**Task 3. Release 3 (22 marks).** Answer questions 3a and 3b.

**Task 4. Release 4 (26 marks).** Answer questions 4a, 4b and 4c.

**Task 5. Look back (6 marks).** Read your own log from the start. Then answer three questions, in at most 150 words together:

- Which of your assumptions turned out to be wrong, and how did you find out?
- Was your decision reasonable when you made it? Say which facts you had at that time.
- What would you do differently in the next emergency, and why?

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Submit the finished template as text, in the box "Submit your work" of this lab. Keep the names of the parts and the numbers of the questions.

The box takes 20,000 characters. If you keep these lengths, your log fits, and you never have to shorten an earlier answer. Your word processor counts the characters. Spaces count too.

| Part | Marks | At most, characters |
|---|---|---|
| Release 1 | 26 | 3,700 |
| Release 2 | 20 | 3,900 |
| Release 3 | 22 | 3,900 |
| Release 4 | 26 | 5,500 |
| Look back | 6 | 1,000 |

Check the length of a release before you open the next one. Shorten it then, and not later.

- Write short lines. A reader must find each decision and its reason.
- Name hosts by their full name, such as GMB-SRV001.
- Do not upload your spreadsheets.
- Do not paste data of a real organisation. Everything in this lab is invented, and your answers must be too.

Lab 09 is marked out of 100, and the pass mark is 70.

## References

- *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, NIST SP 800-61 Rev. 3: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4: https://csrc.nist.gov/pubs/sp/800/40/r4/final
