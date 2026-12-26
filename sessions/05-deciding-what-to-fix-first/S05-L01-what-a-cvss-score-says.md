# S05-L01 — What a CVSS score says

## Overview

Two people sort the same flaws by their score and get opposite orders. Both used official numbers. This lesson shows how that can happen, how to read a score and the text behind it, and which questions a score cannot answer.

## Learning objectives

- **VG101-S05-O1** Use CVSS v4.0 and v3.1 correctly, including what the base score leaves out

## 1. Two lists, opposite orders

It is Monday morning at Gulf Meridian Bank. Mariam Qasim, who leads vulnerability management, is training two new colleagues. She gives them two real flaws and one question: which of the two is more severe? They have ten minutes.

Both flaws are in programs for Linux:

- **runc** is a small program that starts containers (packaged applications). It does not check one kind of file well enough.
- The **log server of sudo** is an optional program. It receives records of what administrators do. A stranger can stop it from the network.

The first colleague looks for the newest kind of score. The second looks for the kind that most reports still show. These are their tables. The values are from the snapshot of 25 December 2026, which is the fixed copy of public scores that this course uses.

| Flaw | First colleague: version 4.0 | Second colleague: version 3.1 |
|---|---|---|
| sudo log server, CVE-2026-150135 | **8.7** | 7.5 |
| runc, CVE-2025-31133 | 7.3 | **7.8** |

The first colleague says that the sudo log server is worse, 8.7 against 7.3. The second says that runc is worse, 7.8 against 7.5. Nobody made a mistake in copying. The two versions of the scoring system count in different ways.

Now imagine a third colleague with one mixed column: 8.7 for sudo and 7.8 for runc, each with the highest number that could be found. The order looks clear, and it means nothing. It compares a number from one scale with a number from another.

Mariam has to decide what she will allow in the bank's reports. Before we can help her, you need to know what these numbers are made of.

## 2. Five ideas you may know already

If you took CS 102, Session 6 introduced the ideas in this table. If you did not, the table is enough for now. The next lesson explains the third and the fourth.

| Idea | In one sentence | The question it answers |
|---|---|---|
| **Scanning** | A tool checks hosts for signs of known flaws | What may be wrong, and where? |
| **CVSS** | A public method that gives a flaw a number from 0 to 10 for its severity | How bad is the flaw by itself? |
| **EPSS** | A daily estimate of the chance that somebody will try to use the flaw in the next 30 days | How likely are attacks? |
| **KEV** | CISA's list of flaws that attackers are known to have used | Has it already happened? |
| **Exception** | A written permission not to follow a rule in one named case | What if we cannot fix it in time? |

Each idea answers a different question. Most mistakes in this session come from using one answer for another question. The most common one is to use severity as if it were risk.

Session 01 gave you both words. **Severity** is a rating of how serious a flaw is by itself, without looking at the place where it sits. **Risk** is the chance that something harmful happens, combined with how bad it would be. A serious flaw on a computer that is switched off is still a serious flaw. It is hardly a risk.

## 3. How a score is made

**CVSS** is the Common Vulnerability Scoring System. It is owned by FIRST, an international association of security teams. The score is not somebody's feeling. A person answers a fixed list of questions about the flaw. Each question is called a **metric**. The answers are written in a short line of text, the **vector**, and a published method turns the vector into a number.

Here is the vector of the sudo flaw in version 4.0:

```text
CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N
```

It looks like a code, but you can read it in two minutes. Each part is a question and an answer.

| Part | The question | The answer here |
|---|---|---|
| `AV:N` | From where can it be attacked? (attack vector) | From the network |
| `AC:L` | Must the attacker get around a protection first? (attack complexity) | Low: no |
| `AT:N` | Must something special be true on the target? (attack requirements) | None |
| `PR:N` | Which rights does the attacker need first? (privileges required) | None |
| `UI:N` | Must another person do something? (user interaction) | None |
| `VC:N`, `VI:N` | Can secrets be read or data be changed on this system? | No |
| `VA:H` | Can this system be stopped? | High: yes |
| `SC`, `SI`, `SA` | The same three questions for **other** systems behind it | No |

Now the number 8.7 has a meaning. A stranger on the network can stop the program with no help, but cannot read or change anything.

The vector of runc is different:

```text
CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:A/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H
```

Read it with the same table. `AV:L` means that the attacker must already be on the machine. `AT:P` means that something special must be true. `PR:L` means that some rights are needed, and `UI:A` that another person must act. But all the effects are high, and they reach other systems too.

Which one is worse for you? It depends on whether you fear a stopped log server or an attacker who gets out of a container. The number hides this difference. The vector shows it. So here is the first habit: **read the vector before you argue about the number.**

The older numbers of section 1, 7.5 for sudo and 7.8 for runc, come from these two v3.1 vectors:

```text
CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H
CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:H
```

There are fewer questions, and some answers are different. For runc, the v3.1 vector says `UI:N`, no other person needed, and the v4.0 vector says `UI:A`. This is one reason why the two versions put the flaws in opposite orders.

### From a number to a word

The scale has names for parts of its range. They are the same in v3.1 and v4.0.

| Rating | Score |
|---|---|
| Low | 0.1 to 3.9 |
| Medium | 4.0 to 6.9 |
| High | 7.0 to 8.9 |
| Critical | 9.0 to 10.0 |

Take care with the word "Critical". In this course it is used for two things: a **severity** of a flaw, as in this table, and the **importance** of a host, as in "a host rated Critical". They are different facts. In this session we always say which one we mean.

## 4. Two versions and four labels

Version 4.0 was first released in November 2023, and it is the current version. Version 3.1 is still everywhere: in older records, in reports and in contracts. You will work with both for years.

What changed? Three things matter for your daily work.

1. **A new question.** Attack requirements (`AT`) asks whether something special must be true on the target.
2. **Two sets of effects.** Version 3.1 had one difficult idea called Scope. Version 4.0 replaced it with separate effects on the **vulnerable system** (`VC`, `VI`, `VA`) and on the **subsequent systems** behind it (`SC`, `SI`, `SA`).
3. **A label for every number.** A v4.0 number must say which groups of questions made it.

The label is the most useful change. The questions of v4.0 come in four groups:

| Group | What it holds | Who fills it in |
|---|---|---|
| **Base** | The flaw itself, the same for everybody | Usually the maker of the software |
| **Threat** | Is there exploit code? Are there attacks? It changes with time | You, the user of the score |
| **Environmental** | Your hosts, your needs, your protections | You |
| **Supplemental** | Extra facts, such as how easily an attack can be automated | Optional. It never changes the number |

The label tells you which groups were used:

- **CVSS-B**: base only
- **CVSS-BT**: base and threat
- **CVSS-BE**: base and environmental
- **CVSS-BTE**: all three

Here is a real example from the snapshot of 25 December 2026. It is a flaw in firewalls of Palo Alto Networks, CVE-2026-0310. For its hardware firewalls the maker published this vector:

```text
CVSS:4.0/AV:N/AC:H/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:N/E:U/AU:N/R:U/V:D/RE:M/U:Red
```

Look at `E:U`. It is the threat question, called exploit maturity, and the answer U means "unreported": the maker knew of no attacks and no public exploit code. The published score is **7.2, CVSS-BT**.

What would the same flaw score without the threat answer? We put the base part of the vector into the published method and got **9.2, CVSS-B**. The maker gives the same number. So one flaw can honestly be called 9.2 or 7.2. The label explains the difference. Without the label, one report says Critical, another says High, and two teams argue for an hour.

Notice also what happens when nobody answers the threat question. The method then takes the worst case, as if attacks were already reported. A CVSS-B score is therefore a careful starting point, and not a prediction.

### The rules for mixing

FIRST says plainly that the same vulnerability gets different scores in v3.1 and v4.0. From this follow three rules:

1. **Do not mix the versions.** Section 1 showed why. An average of the two is just as empty.
2. **Always write the version**, and for v4.0 also the label: "8.7 (CVSS-B, v4.0)".
3. **Choose one version for each decision, by a fixed rule.** The bank uses v4.0 when there is one, and v3.1 when there is not.

You may see a problem in rule 3. If some flaws have only v3.1, one list will contain both versions. That is why the bank uses the number for one question only: is the rating High or Critical, yes or no? Each version can answer this question.

### When the two versions fall on different sides of the line

A flaw close to 7.0 can be High in one version and Medium in the other. This example is invented, but both numbers were calculated with the published methods. A person with a normal account on a report server can read every report on it over the network.

```text
CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N                      6.5, Medium
CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N   7.1, High (CVSS-B)
```

The answers say the same thing in both vectors: over a network, not difficult, some rights needed, all data can be read, nothing can be changed or stopped. Only the counting is different. The server is internal and of medium importance, and nobody is known to use the flaw. At the bank, a flaw rated High on such a server has a limit of 30 days, and a flaw rated Medium has 90.

Which limit is right? The rule has already decided: there is a v4.0 score, so the bank uses 7.1. The limit is 30 days. If the maker had published only the v3.1 score, it would be 90 days. That is a weakness of every fixed line, and you should know it. Two things keep it honest:

- The choice was made **before** the flaw arrived. Nobody may pick the version that gives more time.
- The ticket shows both scores and both vectors, so a colleague can see that this one was close.

## 5. What the base score leaves out

FIRST writes that base scores measure severity and "should not be used alone to assess risk". Here is what is missing, in five questions.

| Question | Does the base score know? | Where you find the answer |
|---|---|---|
| Is anybody attacking it? | No | The KEV list, EPSS, reports from your own security team |
| Can a stranger reach it **here**? | No | Your list of hosts, a scan from outside |
| How important is this host to us? | No | The rating in the inventory, the service owner |
| Does something already stand in the way? | No | Your list of controls, a test |
| What does the fix cost, and what can it break? | No | The team that will do it |

Look again at the vector `AV:N`. Many people read it as "it is on the internet". It says something else: *if* somebody can reach the program over a network, the attack works over that network. Whether anybody can reach **your** copy is a fact about your network, and the score knows nothing about your network.

The specification says who must add these facts: applying the environmental and threat metrics "is the responsibility of the CVSS consumer". The consumer is you.

There are two ways to do this work. One is to fill in the threat and environmental metrics and calculate a CVSS-BTE score for every finding. FIRST has a guide for this and recommends it, best with automation. The other is to keep the base score as one input and ask the other questions separately, in a rule. Gulf Meridian Bank does the second, because its rule must work in a spreadsheet, and because a manager can follow a question more easily than a decimal. Both ways are correct. The mistake is to do neither.

## 6. When the numbers disagree, or are missing

### Two organisations, one flaw

A score has an author. Often it is the **CNA**, the organisation that gave the flaw its CVE ID, which is usually the maker of the software. It can also be the **NVD**, the National Vulnerability Database of the US institute NIST, or CISA. They do not always agree, even in the same version.

A real case from the snapshot of 25 December 2026 is CVE-2025-32463, a flaw in sudo itself, the program that gives administrators full rights on Linux.

| Who scored it | Score, v3.1 | Vector |
|---|---|---|
| The CNA | 9.3, Critical | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| The NVD | 7.8, High | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |

Compare the vectors. The CNA says that the attacker needs no rights (`PR:N`) and that the effect goes beyond the program (`S:C`, scope changed). The NVD says that some rights are needed (`PR:L`) and that the scope is unchanged. These are two readings of one text. The bank's rule for this case is simple: take the higher score and write down who gave it. Another organisation may choose another order. What you may not do is choose, case by case, the number you like.

### No score at all

Some flaws have no score. The NVD does not score everything. Since April 2026 it gives priority to some groups of CVEs, and others are "not scheduled for immediate enrichment", which means that nobody there is adding a score soon. It also no longer routinely adds its own score when the CNA gave one. Three Linux flaws in our snapshot had no CVSS score from anybody.

And many real problems have no CVE at all: an expired certificate, an old operating system, a management page that is open to everybody.

**A missing score is not a low score.** It means that nobody has answered the questions yet. In a spreadsheet it is easy to get this wrong. An empty cell becomes 0 in a calculation, 0 looks like "no severity", and the row sinks to the bottom of the list. So:

- leave the cell empty, and write "none" under "scored by";
- never type 0, and never call it Low;
- never delete the row;
- use what you do know: known attacks, who can reach it, what the maker says.

### A score can be wrong

Scores are typed and calculated by people and programs. In 2026 the NVD reported that about 4,500 of its records had a wrong v4.0 number, and announced a correction. The vector lets you check. Put it into the calculator on the FIRST website and compare. In this course every v4.0 score in the snapshot was calculated again from its vector.

## Worked example

The flaw in this example is invented, so it has no CVE ID.

### Finding

On Monday 4 January 2027 the report of Saturday's server scan (2 January) shows a flaw on GMB-MAIL01, the server that sends mail from the bank's applications. The mail program accepts a message with a broken header and may run part of it as code. The report shows "9.2 Critical". On the maker's page a colleague finds "8.1 High". He asks Mariam which number is the right one.

### Evidence

- The report's number is v4.0, CVSS-B. The maker's number is v3.1. The two cannot be compared, so neither is "the right one".
- Both vectors begin with `AV:N` and `PR:N`: over a network, and with no rights.
- The scanner logged in to the host and read the version of the mail program. It is lower than the fixed version on the maker's page. The finding is confirmed.
- The host list shows GMB-MAIL01 as internal, and its importance as Medium.
- The flaw is not on the KEV list.
- **Not confirmed:** whether mail from outside the bank can reach this server through another system. The host list says "internal", but nobody has tested the path of a message.

### Decision

The bank gives a High or Critical flaw on an internal host 30 days. The rating is Critical in one version and High in the other, so the limit is the same. Nobody needs to settle the argument about the number. The clock starts on the day of the scan. 30 days from 2 January is 1 February.

The open question matters more than the score. If a message from outside can reach the program, the host is not really "internal" for this flaw.

### Action

Mariam asks the owner, IT Collaboration, to follow one test message from outside and to answer by Thursday 7 January. The Server team plans the update in the host's normal weekly window, after a good backup and a snapshot (a saved state of the server to return to). Rollback: return to the snapshot if test messages do not arrive.

### Check

After the installation a new scan must no longer show the finding, and the running version must be the fixed one. If the test message shows a path from outside, Mariam changes the exposure, and the bank's limit becomes 14 days instead of 30.

## Knowledge check

1. A report shows two flaws: one with 8.2 in v3.1 and one with 7.9 in v4.0. A colleague writes: "The first is more severe." What is wrong, and what do you do?

Answer: The numbers come from two versions and cannot be compared. Look for a score of both flaws in the same version, or compare the vectors: who can attack, what is needed first, and what the effect is.

2. A maker publishes "6.6, CVSS-BT" for a flaw. Your scanner shows 8.7, CVSS-B, for the same flaw and the same version. How can both be right?

Answer: The base score holds only the flaw itself, and with no threat answer it assumes the worst case. The maker added a threat answer, for example that no attacks are reported, and this made the number lower. The threat answer can change on any day, so look at its date.

3. Name two facts about your own organisation that no base score contains.

Answer: For example: whether a stranger can reach the host, how important the host is, whether a control stands on the path, or how much work the fix takes.

## Key terms

- **Base score** — A CVSS score made only from facts about the flaw itself; it is the same for every organisation.
- **CNA** — CVE Numbering Authority: an organisation that may give CVE IDs, usually for its own products, and that often publishes the first score.
- **CVSS** — Common Vulnerability Scoring System: a public method, owned by FIRST, that gives a flaw a number from 0 to 10 for its severity.
- **CVSS-B, -BT, -BE, -BTE** — Labels that say which groups of questions made a v4.0 score: base, threat and environmental.
- **Environmental metrics** — The CVSS questions about your own hosts, needs and protections; the user of the score answers them.
- **Metric** — In CVSS, one fixed question about a flaw, with a short list of possible answers.
- **NVD** — National Vulnerability Database: a public database of CVE records kept by the US institute NIST.
- **Severity rating** — The word for a part of the CVSS scale: Low, Medium, High or Critical.
- **Snapshot of scores** — A dated copy of public scores, kept so that everybody works with the same values.
- **Threat metrics** — The CVSS questions about exploit code and attacks; the answer changes with time, and the user of the score gives it.
- **Vector** — The line of text that holds all the answers behind a CVSS score.

## Summary

- A CVSS base score gives the severity of a flaw. It is not a risk, and it knows nothing about your organisation.
- Read the vector: it says who can attack, what is needed first and what the effect is.
- Never compare a v3.1 number with a v4.0 number. Write the version, and for v4.0 the label.
- A missing score is not a low score. Keep the cell empty and the row in the list.
- **At work this week:** take one flaw from a report. Find its version, its label and its author, and read its vector aloud to a colleague.

## References

- *Common Vulnerability Scoring System version 4.0: Specification Document*, FIRST: https://www.first.org/cvss/v4.0/specification-document
- *Common Vulnerability Scoring System version 4.0: User Guide*, FIRST: https://www.first.org/cvss/v4.0/user-guide
- *CVSS v4.0 Consumer Implementation Guide*, FIRST: https://www.first.org/cvss/v4.0/implementation-guide
- *Common Vulnerability Scoring System version 3.1: Specification Document*, FIRST: https://www.first.org/cvss/v3.1/specification-document
- *National Vulnerability Database*, National Institute of Standards and Technology: https://www.nist.gov/itl/nvd
