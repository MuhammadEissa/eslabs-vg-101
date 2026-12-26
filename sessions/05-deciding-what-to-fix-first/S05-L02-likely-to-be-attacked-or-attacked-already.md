# S05-L02 — Likely to be attacked, or attacked already

## Overview

A team can do one update this week and has two on its table. The flaw with the lower severity is the one that attackers are more likely to use. This lesson explains the two public sources that speak about attacks, EPSS and the KEV catalogue, and shows where each of them stops.

## Learning objectives

- **VG101-S05-O2** Use EPSS and known-exploited lists, and say what each cannot tell you

## 1. One evening, two updates

The Endpoint team at Gulf Meridian Bank looks after the workstations. It has one free evening this week, Thursday. Two programs on the same 300 workstations need an update, and each update takes the whole evening. The team lead asks Mariam Qasim to choose. The two flaws are invented for this lesson:

| | Program A | Program B |
|---|---|---|
| CVSS v3.1 base score | 9.6 | 7.4 |
| EPSS probability | 0.003 | 0.42 |
| On the KEV list | No | No |

By severity, A comes first. If you know what 0.003 and 0.42 mean, you may choose B. Let us make these numbers easy to see.

Imagine 1,000 flaws, each with an EPSS probability of 0.003. In the next 30 days you would expect to see attacks on about **3** of them. Now imagine 1,000 flaws with 0.42. You would expect attacks on about **420**.

So B is far more likely to be used, 140 times more likely by this estimate. A would do more damage *if* somebody used it. Which one do you update on Thursday?

Most experienced people choose B this week and give A a fixed date next week. They can explain it in one sentence: "B is severe enough to hurt us, and somebody will probably try it soon." In this lesson you learn to say this sentence with the right degree of certainty.

## 2. What EPSS measures

**EPSS**, the Exploit Prediction Scoring System, estimates the probability that a published CVE will be **exploited in the wild** in the next 30 days. "In the wild" means in real attacks, and not only in a laboratory. A computer model calculates it every day for every published CVE. The work is led by a group at FIRST, the same association that owns CVSS. The scores are free.

EPSS gives two numbers, and people often mix them up.

- The **probability** goes from 0 to 1. A value of 0.05 means an estimated chance of 5 per cent.
- The **percentile** is a rank. A percentile of 0.93 means that this flaw has a higher probability than 93 per cent of all scored flaws.

Look at a real example from the snapshot of 25 December 2026. It is a flaw in the Windows kernel, CVE-2025-62215.

| Number | Value | How to read it |
|---|---|---|
| Probability | 0.04816 | About 5 in 100 flaws with this value will see attacks in the next 30 days |
| Percentile | 0.92451 | It stands above 92 per cent of all flaws |

If a report shows only "92", a manager thinks of a 92 per cent chance of an attack. The true estimate is about 5 per cent. **Write the probability, and never call a percentile a chance.**

How can 5 per cent be so high in the ranking? Most flaws are never used in an attack, so most probabilities are very close to zero. According to FIRST, a probability of 0.10 stands at about the 95th percentile. A number that looks small can still be far above the normal.

### What moves the number

The model looks at signs that it can collect every day. FIRST gives examples: exploit code becomes public, people discuss the flaw, a detailed analysis appears. When the signs change, the number changes, often overnight. So a value without a date is not much use. Write "0.42 on 24 December 2026".

The model itself also changes from time to time. The current one is version 5, called v2026.06.15, and its scores have been published since 15 June 2026. When a new model starts, many numbers move on the same day although nothing happened to the flaws. If you draw a line of EPSS values over a year, mark the date of the new model. A jump on that day says something about the model, and not about attackers.

## 3. What EPSS cannot tell you

FIRST is open about the limits. Read this table as a list of sentences that you must not write in a report.

| Wrong sentence | Why it is wrong |
|---|---|
| "EPSS is high, so our risk is high" | EPSS does not know your hosts, your protections or the damage. It speaks about the world, not about you |
| "EPSS is 0.01, so nobody will attack it" | One in a hundred still happens. With 200 such flaws, you would expect about two |
| "EPSS is low, so it is safe to wait a year" | It speaks about the next 30 days only |
| "EPSS went down after we patched" | Your patch does not change it. It is the same number for everybody |
| "The EPSS value is empty, so it is zero" | Empty means that there is no estimate, often because the problem has no CVE ID |

### Do not multiply

There is one very attractive mistake. If CVSS is severity and EPSS is probability, why not multiply them and sort by the result? Try it with two invented flaws:

- Flaw C: CVSS 10.0, EPSS 0.05. The product is 0.50.
- Flaw D: CVSS 5.0, EPSS 0.10. The product is also 0.50.

The result says that the two are equal. But C gives an attacker everything, and D may only slow down a page. The result has no unit and no meaning: a CVSS score is a rating, and not an amount of damage. A flaw with 10.0 is not "twice as bad" as one with 5.0. FIRST says it in one sentence: multiplying them "does not compute probability × severity and is never a good idea."

What do you do in place of this? Ask two separate questions, one after the other. Is the severity High or Critical? Is an attack likely? Then let a rule say what each pair of answers means. You will build such a rule in Lesson S05-L04.

### Where is the line?

When is an EPSS value "high"? FIRST does not name a limit that suits everybody. It says that setting one is "a very localized effort". It depends on your hours and on how much you are willing to miss. The arithmetic below is from an invented list of 400 findings:

| If "likely" starts at | Findings above the line | Hours to fix them |
|---|---|---|
| 0.50 | 6 | 20 |
| 0.10 | 22 | 70 |
| 0.01 | 130 | 390 |

A team with 90 hours can live with the line at 0.10. At 0.01 it would need more than four times its hours, and the word "likely" would no longer help anybody to choose. At 0.50 it would have hours left, and 16 findings would wait without need.

Gulf Meridian Bank uses **0.10**. This is the bank's own choice. If somebody asks why, the honest answer is: "With this value, the group is small enough to finish. We look at it again every quarter."

## 4. What the KEV catalogue tells you

EPSS is an estimate about the future. The **KEV catalogue** is a record of the past. KEV stands for Known Exploited Vulnerabilities. The US agency CISA keeps it. On 23 December 2026 it held 1,867 entries.

A flaw enters the list only if it passes three tests:

1. It has a CVE ID.
2. There is reliable evidence that it has been used in real attacks.
3. There is a clear action against it, such as an update.

The second test is strict. Exploit code that somebody published is not enough. Somebody must have used the flaw against a real target. So an entry is a strong fact: it has happened.

### Reading an entry

Two dates matter.

- **Date added** is the day on which CISA put the flaw on the list. The attacks began earlier, on a day that nobody may know.
- **Due date** is the day by which US federal civilian agencies should act. Since June 2026 it is 3 or 14 days after the date added. CISA calculates it from what it can see in general. It binds those agencies only, and it says nothing about whether your host can be reached. The bank therefore does not copy it. The bank uses its own limits: 3 days for a flaw on the list on an internet-facing host, and 14 days on an internal one.

Older texts say that every entry has two weeks. That is out of date.

### What an empty cell means

Suppose that a flaw is **not** on the list. What do you know? Only this: on that date, it had not passed CISA's three tests. There are several possible reasons:

- Nobody has used it.
- Somebody has used it, and nobody noticed.
- Somebody has used it and there is a report, but the evidence is not yet good enough.
- It was used in attacks and there is no CVE ID or no clear action.

So write "not known to CISA as exploited on 23 December 2026". Do not write "not exploited". The first sentence stays true for ever. The second can be false on the day you write it.

What if the maker of the software reports attacks, and the flaw is not on the list? Do not wait for the list, and do not invent an entry. At the bank a named person, usually Mariam, reads the report. She may move the finding up by hand, and she writes down the reason and the date.

The list also does not say how often a flaw is used, whether the attackers are interested in banks, or whether your own host has already been attacked. An entry from three years ago and one from yesterday look the same.

## 5. When the two disagree

You now have two sources: an estimate about the next 30 days and a record of the past. They often agree, and sometimes they seem to say opposite things. These four flaws are real, with values from the snapshot of 25 December 2026.

| Flaw | On the KEV list | EPSS probability |
|---|---|---|
| 7-Zip loses the "downloaded from the internet" mark, CVE-2025-0411 | Yes, since 6 February 2025 | 0.45986 |
| Windows kernel, timing error, CVE-2025-62215 | Yes, since 12 November 2025 | 0.04816 |
| OpenSSH server, timing error, CVE-2024-6387 | No | 0.99506 |
| sharp, a program library for images, CVE-2026-114111 | No | 0.00162 |

Take them one at a time.

**Both say yes.** The first row is easy. It has been used, and the model expects more.

**On the list, but low EPSS.** The Windows flaw has been used in real attacks, and the model still gives only 5 per cent. Is one of them wrong? No. The list says "this has happened". EPSS says "in the next 30 days we expect to see it in few cases". Perhaps it is used rarely and against chosen targets. FIRST gives a simple rule for this case: when a flaw is on the KEV list, treat it as actively exploited, whatever the EPSS value. The bank does the same. **A low EPSS value never lowers a finding that is on the list.**

**Not on the list, but very high EPSS.** The OpenSSH flaw has the value 0.995, and it is not on the list. The model expects to see activity against it almost certainly. The two sources use different tests. EPSS estimates what its data partners will observe. CISA asks for a CVE ID, reliable evidence and a clear action, and somebody must add the entry. This flaw is a good reason to have both columns: a team that looks only at the list would miss it. On an internal host, the bank moves such a finding up by one class. On an internet-facing host it stands high in the order already, and a high EPSS value alone never puts it into the most urgent class.

**Both say no.** The last row is quiet on both sides *today*. That is a reason to handle it in the normal order. It is not a reason to delete it.

Here is the same idea as a small table that you can keep:

| | EPSS 0.10 or more | EPSS below 0.10 |
|---|---|---|
| **On the KEV list** | Used, and expected again: first | Used: still first |
| **Not on the KEV list** | Expected: move it up on an internal host | Normal order; look again next time |

## 6. A habit for your reports

You will repeat these values in tickets and tables. Four small rules prevent most of the arguments:

1. Copy the probability, and add the percentile only if somebody asks for it.
2. Write the date of the value and, once per report, the version of the model.
3. For KEV, write the date added or leave the cell empty. In the text, explain what empty means.
4. When a value changes the plan, say which one: "moved up, because it was added to the KEV list on 9 December".

Then somebody who reads the report in March can see why you decided as you did in January.

One more point is about time. Both sources change every day, and a plan lasts two weeks. If you follow each change, no team ever finishes anything. If you follow none, you may miss the one that matters. The bank looks at the values again when it makes a new plan. Between two plans, only two events change the order: a flaw on one of its hosts is added to the KEV list, or the bank declares an emergency.

## Worked example

The flaw and the program in this example are invented, so there is no CVE ID to look up.

### Finding

On Monday 4 January 2027 the report of Saturday's server scan (2 January) shows a flaw on GMB-JMP02. It is a **jump server**: administrators sign in there first and open their remote sessions from it. The flaw is in the program that draws the remote window. A person who already has an account on the server can get full rights. The score is 7.8, v3.1. EPSS is 0.02. The flaw was added to the KEV list on 29 December 2026.

### Evidence

- The scanner logged in and read the version of the program. It is older than the fixed one. The finding is confirmed.
- The host list shows GMB-JMP02 as internal, and its importance as High.
- One colleague says: "EPSS gives two per cent. This can wait for the normal run."
- The list shows that attackers have used this flaw. An attacker who steals one administrator's account could use it here to get more rights.
- **Not confirmed:** whether anybody has used it at the bank. The list cannot say. The sign-in records of the server can help.

### Decision

The bank gives a flaw on the KEV list 14 days on an internal host. The low EPSS value does not change this. The finding was first seen in the scan of Saturday 2 January, so the due date is 16 January.

Because of this decision, the Server team moves a smaller update of a print server from this week to the next.

### Action

The Server team updates GMB-JMP02 on Tuesday night, after a backup and a snapshot of the server. The other three jump servers stay in use during that time. Rollback: return to the snapshot if administrators cannot open a session. Mariam asks the security operations centre to look through the sign-in records of GMB-JMP02 since 1 December for accounts that suddenly received more rights.

### Check

On Wednesday a scan no longer shows the finding, and the program was started after the installation. The answer from the security operations centre is written in the ticket, also if it is "nothing found". If they do find something, this is no longer an update. It is an incident.

## Knowledge check

1. A report says: "EPSS 94, so there is a 94 per cent chance of an attack." The probability in the source is 0.07. What happened, and how do you correct the sentence?

Answer: The writer used the percentile, which is a rank. The estimate is 0.07, so about 7 per cent in the next 30 days. The flaw stands above 94 per cent of all scored flaws.

2. A flaw is not on the KEV list. Write one correct sentence about it for a report.

Answer: For example: "On 23 December 2026 this flaw was not on CISA's list of known exploited vulnerabilities." It does not say that the flaw is not used in attacks.

3. A flaw has been on the KEV list since last year, and its EPSS value is 0.01. A team wants to lower its class. What do you answer?

Answer: The class stays. The list records that attackers have used the flaw. EPSS estimates only what will be seen in the next 30 days. FIRST itself says to treat a flaw on the list as actively exploited, whatever the EPSS value.

## Key terms

- **EPSS** — Exploit Prediction Scoring System: a daily estimate, from 0 to 1, of the probability that a published CVE will be exploited in the wild in the next 30 days.
- **Exploited in the wild** — Used in real attacks, and not only in a test or a laboratory.
- **Jump server** — A computer that administrators must sign in to first, before they can open a remote session to other servers.
- **KEV catalogue** — CISA's public list of vulnerabilities for which it has reliable evidence of real attacks.
- **Likelihood** — How probable it is that something will happen.
- **Percentile** — A rank: the share of all scored flaws that have a lower value; it is not a chance.
- **Threshold** — A number that an organisation chooses as its line between two groups, such as "likely" and "not likely".

## Summary

- EPSS estimates attacks in the next 30 days, for the whole world. It does not know your hosts, your protections or the damage.
- The percentile is a rank. Report the probability, with its date.
- The KEV list records that attacks have happened. An empty cell means "not known to CISA on that date".
- When the two disagree, the list wins over a low EPSS value. A high EPSS value moves an unlisted flaw up on an internal host.
- **At work this week:** find one report that shows EPSS. Check whether the number is a probability or a percentile, and whether it has a date.

## References

- *Exploit Prediction Scoring System (EPSS)*, FIRST: https://www.first.org/epss/
- *EPSS: Frequently Asked Questions*, FIRST: https://www.first.org/epss/faq
- *Using EPSS*, FIRST: https://www.first.org/epss/using-epss
- *Known Exploited Vulnerabilities Catalog*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
- *Reducing the Significant Risk of Known Exploited Vulnerabilities*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/known-exploited-vulnerabilities-catalog/reducing-significant-risk-known-exploited-vulnerabilities
