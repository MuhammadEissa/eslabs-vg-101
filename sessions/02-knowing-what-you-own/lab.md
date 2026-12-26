# Lab 02 — One list of systems from four exports

## Objectives

By the end of this lab you will be able to:

- **VG101-S02-O2** Reconcile conflicting inventories into one list
- **VG101-S02-O3** Rate criticality and exposure, including internet-facing services
- **VG101-S02-O4** Assign an accountable owner and handle orphan and end-of-life systems
- **VG101-S02-O5** Measure inventory coverage

Time: about 3.5 to 4.5 hours, in two sittings. No scanner is needed.

The first sitting is Tasks 1 to 4, and the second is Tasks 5 to 8. Task 4 ends with a good place to stop.

## Scenario

It is Monday 4 January 2027 at Gulf Meridian Bank, a fictional bank in the UAE. Four teams have each sent an export of "all our computers". The four lists do not agree.

Mariam Qasim leads vulnerability management. She writes to you:

> I need one list, and I must be able to defend every line of it. Tell me what we have, who answers for it, how important it is and who can reach it. Then tell me how much of the list each source really sees. Do not hide what you could not settle. Write it down as a question, with the name of the team that can answer it.

The lab uses an extract of the bank: the main servers and network devices of the data centre, and everything in branch 13.

## Before you start

**Files.** All four are attached to this lab. They show the position on 31 December 2026. The hosts, the teams and all results are invented.

| File | Rows | Comes from | Holds |
|---|---|---|---|
| `s02-directory.csv` | 100 | The directory, in which Windows computers of the bank have an account | One row for each computer account |
| `s02-agent.csv` | 52 | The console of the endpoint agent, a security program on the bank's own Windows servers | One row for each installation of the agent |
| `s02-scanner.csv` | 140 | The scanner, its full scans of December. The search for new addresses and the short checks after an update are not in it | One row for each address that answered, with its latest scan |
| `s02-purchases.csv` | 146 | The purchase records of the finance department, called the register below | One row for each machine that was bought |

### The columns

| File | Column | Letter | Meaning |
|---|---|---|---|
| directory | `computer_name` | A | Name of the account |
| | `operating_system` | B | What the computer told the directory |
| | `last_sign_in` | C | Last day on which the directory noted a sign-in by this computer. It can be up to 14 days behind |
| | `account` | D | enabled or disabled |
| | `managed_by` | E | The department that answers for the service. Service owners check this field every quarter |
| agent | `device_name` | A | Name that the computer gives itself |
| | `serial_number` | B | A number that belongs to one machine. In this bank a real one starts with SN- |
| | `operating_system` | C | What the agent read |
| | `last_contact` | D | Last day on which the agent spoke to the console |
| scanner | `address` | A | Address that answered |
| | `dns_name` | B | Name for this address in the bank's address book of names, the DNS |
| | `serial_number` | C | Read from the machine, only if the scan could log in |
| | `operating_system` | D | Read from the machine, or guessed and marked "likely (no login)" |
| | `login` | E | yes if the scan could log in |
| | `scan` | F | Number of the scan |
| | `last_scanned` | G | Day of the latest scan that got an answer |
| | `services_seen` | H | Filled only if the scan could not log in: what the network services say about themselves |
| purchases | `asset_tag` | A | Number of the row in the register |
| | `item` | B | What was bought |
| | `serial_number` | C | From the delivery papers |
| | `name_noted` | D | Computer name, typed by hand. Empty for network devices |
| | `paid_by` | E | The department that pays for the machine today |
| | `network_plan` | F | Where the buyer planned to use it: internal or internet |
| | `status` | G | in use or disposed |
| | `disposed_on` | H | Day on which finance closed the line |

**Words in the files**

| Word | Meaning |
|---|---|
| `GMB-LEG` | LEG stands for legacy: an old server that stands alone and never joined the domain |
| SSH | The usual way to sign in to a Linux server over the network |
| VPN gateway | The device through which staff connect to the bank's network from outside |
| Web proxy | The device through which the bank's computers open web pages |
| EDR console | The system to which the endpoint agents report |

### The bank's rules for the list

These rules are the choices of this bank. Use them in this lab, also where you would choose another way. You can say so in your answer.

**Rule 1. What is on the list?** A machine is on the list if the directory, the agent or the scanner saw it on or after **1 December 2026**. The register alone never puts a machine on the list, and it never takes one off. Paper shows what somebody bought or closed, and not what is running.

**Rule 2. What is one machine?** Two rows with the same real serial number are the same machine, also if the names differ. Use the name that the machine itself gave most recently, in the agent or at its sign-in to the directory. A machine with two addresses is still one machine.

**Rule 3. Which source wins?**

| Fact | First | Then | Why |
|---|---|---|---|
| Operating system | A scan with login | The agent, if it made contact in December; then the directory, if it noted a sign-in in December; then a scan without login, marked "likely" | A fresh reading from the machine itself comes first. A guess from outside comes last |
| Owner | `managed_by` | `paid_by` | Owners check the first field every quarter. The second says only who pays |
| Address | The scanner | none | The address answered there |
| Exposure | The test from outside | none | The register holds only the plan of the buyer |

**Rule 4. Who answers for it?** The owner is one of these departments: IT Infrastructure, IT Service Desk, IT Collaboration, Security Engineering, Payments IT, Branch IT, Digital Channels, Core Banking IT, Card Services IT, Network Team. If `managed_by` is empty, or holds a name that is not in this list, the head of the department that pays is the owner. If nobody pays, IT Infrastructure is the temporary owner for 30 days, counted from 31 December 2026. If no other owner is found by then, the host is switched off.

**Rule 5. How important is it?** Take the highest rating whose test is met. Judge the facts, and not the words of the owner. If several machines do the same job together, rate the job.

A **main function** is the work of a whole branch, or a service that customers or all departments need. It *stops* if nobody can do it in another way on the same day.

| Rating | Test |
|---|---|
| Critical | The bank cannot serve customers or pay within 4 hours without it, **or** it controls access to everything else |
| High | A main function stops within a day, **or** it holds confidential records |
| Medium | One team is slowed |
| Low | Little effect for a week |
| not rated | Nobody could answer yet |

**Rule 6. Who can reach it?** `internet` if any service on the host answers an outside address, directly or through a shared address. Otherwise `internal`.

**Rule 7. What is coverage?** The hosts on the list that a source also shows, divided by all hosts on the list that the source should show. The directory, the agent and the scanner "show" a host if they saw it on or after 1 December 2026. The register shows a host if it has a line for it.

| Source | Should show |
|---|---|
| Directory | Every Windows computer that has joined the domain: all hosts with a name that starts with `GMB-`, except `GMB-LEG` |
| Agent | The same, without the branch workstations (`GMB-WKS`), for which the bank bought no agent here |
| Scanner | Every host |
| Register | Every host |

### What answers from outside

On Monday 28 December 2026 the network team tried these public addresses from a connection outside the bank. The team added where each address leads.

| Public address | Did a service answer? | Where the traffic goes |
|---|---|---|
| 203.0.113.10 and .11 | No, neither | Used only by outgoing traffic of the web proxies, 10.10.6.21 and .22 |
| 203.0.113.12 | Yes, web pages | Shared by 172.16.20.11 to 172.16.20.34 |
| 203.0.113.13 | Yes, a sign-in page | Shared by 172.16.21.21 and .22 |
| 203.0.113.14 | Yes, file transfer | Shared by 172.16.21.11 and .12 |
| 203.0.113.15 | Yes, remote desktop | 10.10.0.30 |
| 203.0.113.16 and .17 | Yes, both | The firewalls themselves, 172.16.21.31 and .32 |
| 203.0.113.18 | No | 10.10.2.47, by a rule from an old test |
| 203.0.113.58 | Yes, a management page | The router at 10.60.13.1 |

### When support ends

| System | Support ends |
|---|---|
| Windows Server 2016 | 12 January 2027 |
| Windows Server 2019 | 9 January 2029 |
| Windows Server 2022 | 14 October 2031 |
| Windows 11 24H2 Enterprise | 12 October 2027 |
| Windows 11 24H2 Pro | 13 October 2026 |
| Ubuntu 20.04 LTS | May 2025 |
| Ubuntu 22.04 LTS | May 2027 |
| Ubuntu 24.04 LTS | May 2029 |
| Debian 12 | 30 June 2028 (long-term support, by a separate group; full support ended on 11 July 2026) |
| Red Hat Enterprise Linux 8 | 31 May 2029 (approximate) |
| Red Hat Enterprise Linux 9 | 31 May 2032 (approximate) |
| Branch router, model BR-2 (invented) | 30 September 2026 |
| VPN gateways, firewalls, web proxies, EDR console | Still supported; no date given |

**The bank uses the long-term support date for Debian**, and it has bought no paid extension of support. The dates of real products are those published in December 2026.

### What the owners say

You asked eight owners what happens if their host stops, and what is on it.

| Host | Answer |
|---|---|
| GMB-CA01 | "It makes the certificates with which our servers and staff prove who they are. If it stops, nobody notices for two days, because the old ones still work. Whoever controls it can make a certificate in any name." |
| GMB-SQL04 | "Scanned loan contracts of our customers, with their salaries. If it stops, the loan officers write on paper and type it in later. Loans go on all week." |
| GMB-MAIL01 | "This server is absolutely critical! It sends automatic messages from some programs to our staff. No customer data. When it stopped in May, the messages left one day late, and my team sent a few reminders by hand." |
| GMB-PRN02 | "It is the second of two print servers. Both print servers do the same job. In August both were off for nine days. Everybody printed directly on the printer in the room, and one person asked about it." |
| sftp-02 | "Companies send us their salary files here, with names and amounts. Both servers of the pair do the same job. If the job stops, we cannot take new files that day. Payments that we already have go on." |
| web-21 | "One of the 24 web servers of internet banking. If only this one stops, customers notice nothing. If internet banking stops, they cannot see their accounts or pay." |
| GMB-RDS01 | "Support staff open a desktop here from home. If it stops, no branch or office gets IT support that day. Counters and payments go on." |
| br-rtr-13 | "It connects branch 13. If it stops, the counters there close within the hour, and the branch cannot work until it is back. Customers can go to another branch or use internet banking." |

## Tasks

### Task 1. Prepare the workbook

1. Make a new workbook, for example `lab02.xlsx`. Import each CSV file into its own sheet. In Excel use "Data", then "From Text/CSV". In LibreOffice Calc use "Sheet", then "Insert Sheet from File". Choose the **comma** as the separator. The headings must be in row 1.
2. Name the sheets `directory`, `agent`, `scanner` and `purchases`. Excel gives a new sheet a name of its own, so rename it. It may also turn the rows into a table and fill a new column by itself. Both do no harm.
3. **Do not save over the CSV files.** Your spreadsheet may show dates in your local format, and a saved CSV would keep the changed form.

If your spreadsheet uses semicolons between the parts of a formula, replace each comma in the formulas below with a semicolon. If a formula shows an error after you copy it from this page, type the quotation marks again: some programs change them into curly ones.

**Check that dates are dates.** Type each formula into an empty cell far to the right on its sheet, for example Z1:

| Sheet | Formula | Result |
|---|---|---|
| directory | `=COUNT(C2:C101)` | 100 |
| agent | `=COUNT(D2:D53)` | 52 |
| scanner | `=COUNT(G2:G141)` | 140 |

If you get 0, the dates were read as text. Import the file again and choose the type "Date (YMD)" for this column.

**Do not sort any sheet in this lab.** Some formulas count from the top. Use filters.

### Task 2. Give every row a clean name

The same name is written in several ways. Add one column to each sheet. Type the heading in row 1 and the formula in row 2, and copy the formula down to the last row.

| Sheet | Column | Heading | Formula in row 2 |
|---|---|---|---|
| directory | F | `key` | `=UPPER(SUBSTITUTE(SUBSTITUTE(A2,"_","-")," ",""))` |
| agent | E | `key` | `=UPPER(SUBSTITUTE(SUBSTITUTE(A2,"_","-")," ",""))` |
| scanner | I | `key` | `=IF(B2="",C2,UPPER(LEFT(B2,FIND(".",B2&".")-1)))` |
| purchases | I | `key` | `=IF(D2="",C2,UPPER(SUBSTITUTE(SUBSTITUTE(D2,"_","-")," ","")))` |

The formulas write everything in capital letters, turn an underscore into a hyphen, remove spaces and cut off the part after the first point. A row without a name takes its serial number as its key.

Now make a fifth sheet with the name `all`, with the headings `source`, `key` and `serial` in A1 to C1. Copy the rows of the four sheets into it, one block below the other: the word `directory`, `agent`, `scanner` or `purchases` in A, the key in B, the serial number in C (empty for the directory). Paste with "Paste special", then "Values". Add two columns and copy them down to row 439:

| Column | Heading | Formula in row 2 | What it does |
|---|---|---|---|
| D | `first` | `=IF(COUNTIF(B$2:B2,B2)=1,1,0)` | 1 the first time a key appears |
| E | `look` | `=IF(C2="",0,IF(COUNTIF(C$2:C$439,C2)>COUNTIFS(C$2:C$439,C2,B$2:B$439,B2),1,0))` | 1 if this serial number also stands beside another key |

**Checkpoint.** The sheet `all` has 438 rows under the headings, and `=SUM(D2:D439)` gives **167 different keys**. If you have another number, look first at the last row of each block. This is a number of names. It is not yet a number of machines.

### Task 3. Find the machines with two names

1. Filter the sheet `all` for `look` = 1. Compare the rows with the same serial number, and look at the full rows on their own sheets. Decide by Rule 2: is this one machine, and which name stays?
2. Filter for keys that start with `SN-`. These rows had no name. Some already have an answer from step 1. For the network devices in the register, find the host on the sheet `scanner` by the kind of device. If several devices of one kind exist, take them in any order: the files cannot show which serial number belongs to which of them, so every order gets full marks. Write a line only for a host that you have found.
3. Make a sheet `other_names` with the headings `other_name`, `host` and `reason` in A1 to C1. Write one line for each key that must disappear: the key in A, the name that stays in B (in capital letters), your reason in C.
4. Add a column to each of the four source sheets and copy it down. It replaces each other name by the right one:

| Sheet | Column | Heading | Formula in row 2 |
|---|---|---|---|
| directory | G | `host` | `=IFERROR(VLOOKUP(F2,other_names!A$2:B$40,2,FALSE),F2)` |
| agent | F | `host` | `=IFERROR(VLOOKUP(E2,other_names!A$2:B$40,2,FALSE),E2)` |
| scanner | J | `host` | `=IFERROR(VLOOKUP(I2,other_names!A$2:B$40,2,FALSE),I2)` |
| purchases | J | `host` | `=IFERROR(VLOOKUP(I2,other_names!A$2:B$40,2,FALSE),I2)` |

5. Now check your work. Add three columns to the sheet `all`, and copy them down to row 439. The column `look` in step 1 finds one number with two names. The last column here finds the opposite, one name with two numbers.

| Column | Heading | Formula in row 2 | What it does |
|---|---|---|---|
| F | `host` | `=IFERROR(VLOOKUP(B2,other_names!A$2:B$40,2,FALSE),B2)` | The name after your work |
| G | `two_names` | `=IF(LEFT(C2,3)="SN-",IF(COUNTIF(C$2:C$439,C2)>COUNTIFS(C$2:C$439,C2,F$2:F$439,F2),1,0),0)` | 1 if this real serial number still stands beside two hosts |
| H | `two_numbers` | `=IF(LEFT(C2,3)="SN-",IF(COUNTIFS(F$2:F$439,F2,C$2:C$439,"SN-*")>COUNTIFS(F$2:F$439,F2,C$2:C$439,C2),1,0),0)` | 1 if this host has two different real serial numbers |

**Checkpoint.** `=SUM(G2:G439)` must give **0**. If it does not, filter for `two_names` = 1: a line is missing in `other_names`, or a name in it is not written exactly as in column B. Then filter for `two_numbers` = 1. There can be two reasons for such a host. You joined two machines that are not one, or a machine was replaced and its name was used again. Read the full rows, and decide which reason is true.

### Task 4. Decide what is on the list

Make a sheet `list`. Filter the sheet `all` for `first` = 1, copy the column `key` and paste it as values into A2 of `list`. You should have 167 rows, down to row 168. Write the heading `host` in A1. Then add:

| Column | Heading | Formula in row 2 |
|---|---|---|
| B | `other` | `=COUNTIF(other_names!A$2:A$40,A2)` |
| C | `directory` | `=COUNTIFS(directory!G$2:G$101,A2,directory!C$2:C$101,">="&DATE(2026,12,1))` |
| D | `agent` | `=COUNTIFS(agent!F$2:F$53,A2,agent!D$2:D$53,">="&DATE(2026,12,1))` |
| E | `scanner` | `=COUNTIFS(scanner!J$2:J$141,A2,scanner!G$2:G$141,">="&DATE(2026,12,1))` |
| F | `register` | `=COUNTIF(purchases!J$2:J$147,A2)` |
| G | `on_list` | `=IF(AND(B2=0,C2+D2+E2>0),1,0)` |

`=SUM(G2:G168)` counts the hosts on the list.

Then filter for `other` = 0 and `on_list` = 0. These machines stand in at least one export, and nobody saw them in December. Read their rows on the source sheets and divide them into two groups:

- **retired:** the register says that the machine was disposed of, so the silence is explained;
- **to confirm:** nothing explains the silence. Write down which team you ask, and what.

**This is a good place to stop.** Save the workbook, and write Part 1 of your answer.

### Task 5. Choose between the sources

Add three helper columns. They keep a host name only where the row may be used under Rule 3:

| Sheet | Column | Heading | Formula in row 2 |
|---|---|---|---|
| directory | H | `fresh` | `=IF(C2>=DATE(2026,12,1),G2,"")` |
| agent | G | `fresh` | `=IF(D2>=DATE(2026,12,1),F2,"")` |
| scanner | K | `with_login` | `=IF(E2="yes",J2,"")` |

Then add to the sheet `list`:

| Column | Heading | Formula in row 2 |
|---|---|---|
| H | `os` | `=IFERROR(INDEX(scanner!D$2:D$141,MATCH(A2,scanner!K$2:K$141,0)),IFERROR(INDEX(agent!C$2:C$53,MATCH(A2,agent!G$2:G$53,0)),IFERROR(INDEX(directory!B$2:B$101,MATCH(A2,directory!H$2:H$101,0)),IFERROR(INDEX(scanner!D$2:D$141,MATCH(A2,scanner!J$2:J$141,0)),""))))` |
| I | `managed_by` | `=IFERROR(INDEX(directory!E$2:E$101,MATCH(A2,directory!G$2:G$101,0))&"","")` |
| J | `paid_by` | `=IFERROR(INDEX(purchases!E$2:E$147,MATCH(A2,purchases!J$2:J$147,0))&"","")` |
| K | `owner` | `=IF(I2<>"",I2,J2)` |

Now settle these six cases. For each one, write what the sources say, what you put on the list, and why:

1. `GMB-PRN02`: is it on the list?
2. `GMB-SQL05`: which operating system?
3. `GMB-BKP03`: the register has two lines. Is it on the list, and how many machines is it today?
4. `GMB-JMP03`: is it on the list, and which operating system?
5. `GMB-WKS-B13-015`: which edition of Windows 11, Pro or Enterprise?
6. `GMB-APP03` and `GMB-APP04`: one machine or two?

### Task 6. Rate importance and exposure

1. Add two columns to the sheet `list`:

| Column | Heading | Formula in row 2 |
|---|---|---|
| L | `address` | `=IFERROR(INDEX(scanner!A$2:A$141,MATCH(A2,scanner!J$2:J$141,0)),"")` |
| M | `network_plan` | `=IFERROR(INDEX(purchases!F$2:F$147,MATCH(A2,purchases!J$2:J$147,0)),"")` |

2. Add a column N with the heading `exposure` and fill it by hand. Use the table "What answers from outside" and Rule 6. Write `internet` or `internal` for each host with `on_list` = 1. The quick way: write `internal` in N2 and copy it down. Then filter by `address` and change the hosts that the table names.
3. Count the internet-facing hosts on the list. Then compare the columns `network_plan` and `exposure`. For which hosts is the register wrong, and in which direction? An empty cell in `network_plan` means that the register has no line for this host. It says nothing, so do not count it as wrong.
4. Rate the eight hosts under "What the owners say" by Rule 5, and give the exposure of each one. Name the test that decided.

### Task 7. Find an owner and look at the end of support

1. Filter the sheet `list` for `on_list` = 1 and look at all the different values in `owner`. Find each host whose value is empty or is not in the list of departments in Rule 4. For each one, name the owner by Rule 4. If the formula has taken a department from `paid_by`, the host has an owner and does not belong here.
2. For each host with a **temporary** owner, write: until which date, what the export shows about it, whom you ask first and why, and what you propose for the host. If the export gives no sign of a department, name a team that can find out more, such as the network team or the team that runs the platform for virtual machines.
3. Which hosts on the list run a system whose support has already ended on 31 December 2026? Which systems lose support in the 90 days after that day, so by 31 March 2027? Give the number of hosts for each system, and name one action for each. The scanner does not know the model of a network device. The register does, in `item`.

First open the filter list of the column `os` and read all the values. Then count. This formula, for example, counts the hosts on the list with Debian 12:

`=COUNTIFS(list!G$2:G$168,1,list!H$2:H$168,"Debian 12*")`

Keep the star before the last quotation mark. It means "and any text after this". Some values end with ", likely (no login)", and without the star the formula gives 0 for them.

### Task 8. Measure the coverage

1. Add two columns to the sheet `list`:

| Column | Heading | Formula in row 2 | What it does |
|---|---|---|---|
| O | `should_directory` | `=IF(AND(G2=1,LEFT(A2,4)="GMB-",LEFT(A2,7)<>"GMB-LEG"),1,0)` | 1 if the directory should show it |
| P | `should_agent` | `=IF(AND(O2=1,LEFT(A2,7)<>"GMB-WKS"),1,0)` | 1 if the agent should show it |

2. For each source, count the hosts that it should show and those that it does show. For the directory, `=SUM(O2:O168)` and `=COUNTIFS(O2:O168,1,C2:C168,">0")` give the two numbers. For the agent use the columns P and D. For the scanner use G and E, and for the register G and F.
3. Write each coverage as a division and as a percentage with one decimal. Your spreadsheet may show a comma in place of the decimal point. Both are accepted.
4. Name every host that the agent should show and does not. Give the reason that the export shows for each: no row at all, or an old one.
5. Now look at the hosts that the directory or the scanner should show and does not. Which are the most important ones, and why?
6. Which hosts does only **one** of the four sources show?
7. Why is it wrong to divide the number of **rows** in an export by the number of hosts? Give one example from the files. And what can none of your four percentages tell the bank?

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 02 deliverable" into your answer and fill in every line. It has five parts:

1. The list, from Tasks 2 to 4.
2. The six cases, from Task 5.
3. Importance and exposure, from Task 6.
4. Owners and end of support, from Task 7.
5. Coverage, from Task 8.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Do not paste the whole list, and do not submit the workbook.

## References

- *Windows Server release information*, Microsoft: https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info
- *Windows 11 release information*, Microsoft: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
- *The Ubuntu lifecycle and release cadence*, Canonical: https://ubuntu.com/about/release-cycle
- *Debian Releases*, Debian: https://www.debian.org/releases/
- *Red Hat Enterprise Linux Life Cycle*, Red Hat: https://access.redhat.com/support/policy/updates/errata
