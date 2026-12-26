# S03-L04 — What did we really scan?

## Overview

A scan job can finish with a green tick and still miss a quarter of the hosts. In this lesson you count what was really scanned, say what each percentage is a percentage of, and write a report that shows its gaps before somebody else finds them.

## Learning objectives

- **VG101-S03-O4** Measure scan coverage and credential success

## 1. Two honest people, two percentages

An insurance company, an invented one, has 250 hosts. On Thursday the board wants to know: "How much of our company do we check for flaws with a login?" The board will decide about money for a second scanner.

The scanning engineer writes **95.7 per cent**. The auditor, who looked at the same scan, writes **72.0 per cent**. Both have calculated correctly. Both used the same number of successful hosts: 180.

- The engineer divided 180 by 188. These are the hosts on which the scan ran to its end.
- The auditor divided 180 by 250. These are all hosts of the company.

You must send one sentence to the board this afternoon. Which number do you use?

The question of the board decides it. They asked about "our company", and the company has 250 hosts. So the answer is 72.0 per cent. The other number answers another question: "When a scan runs to the end, how often does the login work?" That is a useful question for the engineer, and the wrong one for the board.

The number under the line of a division is called the **denominator**. It says what the 100 per cent are. Most wrong security figures are correct divisions with the wrong denominator.

## 2. Where hosts get lost

Follow the 250 hosts through the scan. At each step some are lost, and each loss has a different cause and a different person who can repair it.

| Step | Hosts left | Lost here | Who can repair it |
|---|---|---|---|
| In the inventory | 250 | – | – |
| On the target list | 200 | 50: nobody told the scanner about them | The person who keeps the target list |
| Answered | 190 | 10: off, away or blocked | The owner, or the network team |
| Scan ran to its end | 188 | 2: broke off | The scanning engineer |
| Login accepted | 184 | 4: refused | The team that manages the account |
| Software list read | 180 | 4: not enough rights | The same team |

Check the sum: 50 + 10 + 2 + 4 + 4 = 70, and 250 − 70 = 180. If your losses do not add up, you have forgotten a group or counted one twice. Always do this check. It costs one minute.

Three things in this table surprise many people.

**The largest loss is invisible to the scanner.** The scanner knows 200 addresses. It cannot report 50 hosts that nobody told it about. Its own report says "200 of 200 targets processed". So the first line must come from somewhere else: from the inventory. A coverage figure that is made only with the scanner's data is always too good.

**"Login accepted" is not the last step.** The scanner can sign in and still be refused when it wants to read the list of installed software. Tenable says it in one sentence: "Authentication success alone is not sufficient on any platform." If the list was not read, the scanner knows nothing about missing updates, and the report shows few findings. It looks like a very clean server.

**The job is "completed" in every case.** This word describes the job and not the hosts: the scanner has worked through its list. A percentage of progress says the same. With ten hosts switched off, the job still reaches 100. So a list of completed jobs tells you that the scanner works. It cannot tell you that the scan was useful.

## 3. Two figures, and what stands under the line

For a report you need two figures. In this course they are defined like this:

- **Coverage** = hosts that were scanned, with or without a login ÷ all hosts in the inventory
- **Login success** = hosts that were scanned with a useful login ÷ all hosts for which a login is planned

**Login success** is the share of the hosts with a planned login on which the scan could sign in **and** read what it needed.

Why does the second one not use all hosts? Because for some hosts the bank decided that there will be no login: a supplier's contract forbids it, or the device has no accounts. If you count these as failures, the figure can never become good, and people stop looking at it. If you leave them out silently, somebody will feel deceived. So name the group: "login planned for 230 hosts; 20 belong to a supplier".

For the insurance company, with 230 planned logins:

```text
Coverage       188 of 250 = 75.2 per cent
Login success  180 of 230 = 78.3 per cent
```

Other people define this in another way, and they are not wrong. The Center for Internet Security, in its own way of measuring Control 7, divides the hosts with a login by **all** internal hosts. For our company this is 180 of 250, or 72.0 per cent, the auditor's number. A figure can change by 6 points only because somebody chose another denominator.

The lesson is simple, and it is the rule of this course: **never write a percentage without its two numbers and a name for the lower one.** "78.3 per cent" can be attacked. "180 of the 230 hosts for which a login is planned, 78.3 per cent" can be checked.

## 4. Which results still count?

A scan is a photograph. A photograph from last year does not show today. So before you count, you must say how old a result may be. A result that is young enough for your rule is a **current result**.

There is no correct age for everybody. A simple rule follows the rhythm: if a group is scanned every week, a result from the last seven days counts. If a group is scanned once a month, a result from this month counts. Two things matter more than the exact number. The rule is written down **before** you count. And it is the same rule next month.

Then comes the most common trap in a spreadsheet: **count hosts, not rows.** A host that was scanned four times has four rows, and it is still one host. A host that was never tried has no row at all, and it must be counted too. So start from the inventory, with one line for each host, and look up the results for it. If you start from the scan results, the missing hosts are missing for ever.

What if a host has several current results? Use the best one that ran to its end. If the login worked on Tuesday and was refused on Friday, you did look inside this week.

Here are six invented hosts. The group is scanned every week, today is Friday 13 March, and a result counts if it is from 6 March or later.

| Host | Results | State today |
|---|---|---|
| A | 7 March: login worked, list read | with login |
| B | 7 March: login refused, ran to its end | without login |
| C | 28 February: login worked, list read. 7 March: no answer | **not scanned** |
| D | 7 March: login worked, list **not** read | without login |
| E | none | **not scanned** |
| F | 7 March: broke off. 10 March: login worked, list read | with login |

Host C is the interesting one. There is a good result, and it is too old. If you count it, your figure says something about February. Host D looks like a success in a list of logins.

The result: 2 with login, 2 without login, 2 not scanned. If a login is planned for all six, coverage is 4 of 6, 66.7 per cent, and login success is 2 of 6, 33.3 per cent. A list of the last status of each job would have shown six green ticks.

## 5. Three groups, never one

Do not write "4 of 6 hosts were scanned" and stop. Always show three groups:

1. **Scanned with login.** We know what is installed.
2. **Scanned without login.** We know the doors, and not the inside.
3. **Not scanned.** We know nothing.

The words "no findings" have a different meaning in each group. In the first they are good news. In the second they are a small piece of good news. In the third they are no news at all.

### What the number of findings hides

Look at two reports from one team, for the same 100 servers:

| | October | November |
|---|---|---|
| Hosts with a useful login | 95 | 60 |
| Findings | 760 | 510 |

"Findings fell by 250. We are getting better." Nobody can know this. In November the scanner did not look inside 35 servers that it could read in October, and the findings on them are not gone. They are only not reported. To compare, take only the hosts that had a useful login in **both** months. If those 60 servers had 480 findings in October and have 510 now, the truth is the opposite: more, and not fewer.

So put login success on the same page as the number of findings. If it moved, say so first.

### Small gaps can be the important ones

70 missing hosts are a number. Which hosts are they? Sort the gap by the importance of the host. Sixty office computers of people on holiday are a different problem from the one server that pays the salaries. A percentage treats all hosts as equal. So add one sentence under the figure: which gap worries you most, and why.

A complete report for the board is short:

```text
Scan of the company, state of 13 March, results of the last 7 days

With login       180 of 250
Without login      8 of 250
Not scanned       62 of 250

Coverage       188 of all 250 hosts, 75.2 per cent
Login success  180 of the 230 hosts with a planned login, 78.3 per cent

The gap that matters most: 3 of the 50 hosts on no target list belong
to the payment of claims. The list is corrected on Monday.
Next figure: 10 April.
```

Compare it with the green tick. It is less comfortable, and it leads to a decision. The board can see that a second scanner would not help much: 50 hosts are missing because of a list, and not because of time.

### A good total can hide a bad part

One more trap waits in a single figure. A transport company, also invented, has 400 hosts:

| Group | Hosts | Scanned | Coverage |
|---|---|---|---|
| Office computers | 340 | 332 | 97.6 per cent |
| Servers | 40 | 38 | 95.0 per cent |
| Computers in the control room | 20 | 4 | 20.0 per cent |
| **All** | **400** | **374** | **93.5 per cent** |

"93.5 per cent" sounds healthy. The control room, which directs every lorry on the road, was hardly scanned at all. The large group of office computers hides the small group. So show the figure for each kind of host as well as the total. You can use the groups in which you scan, because then each line also has one person who can improve it.

Do not add up the three percentages and divide by three. The result, 70.9, is no percentage of anything. Add the hosts first, and divide once.

## 6. Make the count a habit

You need no special tool. You need four files: the inventory, the target lists, the results for each host, and the calendar of changes. Once a month, one person does five steps:

1. Write down the day and how old a result may be.
2. Give every host in the inventory one of the three states.
3. Count, and check that the three groups add up to the inventory.
4. Sort the gaps by cause. Give each cause a name, an owner and a date.
5. Keep the table. Next month compare the causes, and not only the percentage.

Step 5 is where the work pays. A figure that goes from 75 to 85 per cent is good. More useful is the knowledge that the 50 hosts on no list are gone, and that a new group of 15 has appeared since a network was changed.

What is a good result? Be careful with people who tell you one number for all. No organisation reaches 100 per cent every week, because laptops travel and servers are replaced. A steady 90 per cent with a list of the missing hosts is worth more than 99 per cent that nobody can explain.

## Case

Al Noor Health, a fictional hospital group in Abu Dhabi, has 620 workstations in its inventory. On Monday 25 January 2027 the IT operations manager, Maha Idris, receives this sentence from a colleague: "The workstation scan of last week is completed. 91 per cent success with login."

She asks for the numbers behind it. A login is planned for all workstations.

| Step | Workstations |
|---|---|
| In the inventory | 620 |
| On the target list | 608 |
| Answered | 512 |
| Scan ran to its end | 500 |
| Login accepted | 470 |
| Software list read | 455 |

1. How did the colleague get 91 per cent? Which hosts are not in his sentence?
2. Calculate coverage and login success as in section 3. Give both numbers each time.
3. How many hosts are lost at each step? Which loss would you look at first, and whom would you ask?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The 91 per cent.** 455 ÷ 500 = 91.0 per cent. The division is right. Its denominator is "workstations on which the scan ran to its end". 120 workstations are not in the sentence: 12 on no target list, 96 that did not answer, and 12 on which the scan broke off.

**2. The two figures.** Coverage is 500 of 620, 80.6 per cent. Login success is 455 of the 620 with a planned login, 73.4 per cent. The sentence for Maha: "We looked inside 455 of our 620 workstations last week. 45 more were seen only from outside, and 120 not at all."

**3. The losses.** 12 (not on the list), 96 (no answer), 12 (broke off), 30 (login refused) and 15 (list not read). The sum is 165, and 620 − 165 = 455. The largest loss is the 96 without an answer. Ask first at what hour the scan ran and whether these are computers of people who were away, and compare with the week before: is it always the same 96? The person to ask is the lead of the Endpoint team. Another good answer begins with the 12 on no list: they are few, but no repetition of the scan will ever find them, and somebody can correct the list today. If you chose this, you need the reason too.

## Knowledge check

1. A report says "coverage 100 per cent". The scanner's own list of targets was used as the number under the line. What does the 100 per cent mean, and what can it hide?

Answer: Every host that somebody told the scanner about was scanned. It hides every host that is not on the target list. The number under the line must come from the inventory, which is independent of the scanner.

2. In your spreadsheet you count 1,300 rows with a successful login, and the company has 900 hosts. What went wrong, and how do you repair it?

Answer: You counted rows, and many hosts were scanned more than once in the period. Start with the list of 900 hosts, one line each, and look up for every host whether it has a current result that ran to its end. Then no host counts twice, and the hosts without any row become visible.

3. Login success fell from 90 to 70 per cent this month. The number of findings also fell. What do you write first?

Answer: That fewer hosts could be read, so the two numbers of findings cannot be compared. Then the reason, or "not yet known, and who is looking for it". Only then a comparison for the hosts that were read in both months.

## Key terms

- **Current result** — A scan result that is young enough to count, by a rule that was written down before the counting.
- **Denominator** — The number under the line of a division; it says what the 100 per cent are.
- **Login success** — The share of the hosts with a planned login on which the scan could sign in and read what it needed.

## Summary

- A finished job is not a scanned host. Only the results for each host tell you what was scanned.
- Start from the inventory, not from the scanner. Count hosts, not rows, and only current results.
- Show three groups: with login, without login, not scanned. Give every percentage with both numbers and a name for the lower one.
- When login success changes, the number of findings changes without any fix.
- **At work this week:** take the last percentage that somebody showed you. Ask one question: "Per cent of what?"

## References

- *CIS Controls Assessment Specification, Control 7: Continuous Vulnerability Management*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
- *Nessus Credentialed Checks*, Tenable Nessus documentation: https://docs.tenable.com/nessus/Content/NessusCredentialedChecks.htm
- *Reports and Vulnerability Management*, Greenbone OPENVAS SCAN manual, GOS 24.10, for the login result of each host: https://docs.greenbone.net/GSM-Manual/gos-24.10/en/reports.html

The names and definitions of the two figures are this course's own choice. Your organisation may define them in another way, as long as it writes the definition down.
