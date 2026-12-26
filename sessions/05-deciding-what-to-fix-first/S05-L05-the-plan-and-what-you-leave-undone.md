# S05-L05 — The plan, and what you leave undone

## Overview

After the rule has done its work, you have a list in the right order. A list is not a plan. A plan says which team does what with the hours it has, and it says openly what will not be done. This lesson shows how to get from one to the other, and how to defend the result in front of people who wanted something else.

## Learning objectives

- **VG101-S05-O5** Defend a priority order, including what is deferred

## 1. A hundred findings, twenty-eight hours

It is Wednesday, 08:30. A team lead has 100 findings, already in the right order, and 28 hours until the end of next week. She must tell her team by 09:00 what it will do. If she gives them the list, everybody starts at row 1, and three people update the same server.

The first step is to stop looking at rows. Ask for each row: **which piece of work makes this row disappear?** One piece of work is a **fix**. Very often one fix closes many findings. In this invented example, the 100 rows become five fixes:

| Fix | What it is | Findings that it closes | Highest class among them |
|---|---|---|---|
| R | One Windows update, installed by a tool | 40 | P2 |
| S | One new version of a drawing program, installed by a tool | 22 | P2 |
| T | Replace two old servers that get no updates | 2 | P2 |
| U | One update by hand on 30 servers | 30 | P3 |
| V | One change of a setting, sent by a tool | 6 | P3 |

Now the lead has five decisions in place of 100. This step is called **grouping**.

Two rules keep the grouping honest.

**A fix takes the class of its highest finding.** Fix R closes 40 findings. Perhaps only one of them is P2 and the others are P3. The fix is still P2, because the one finding needs it within 14 days. The others come along at no extra cost.

**The number of rows does not decide.** Fix U closes 30 findings, and fix T closes only two. That does not put U before T. If you order by rows, you do the work that makes the report look good. Thirty rows can be one small flaw on 30 quiet servers.

## 2. What does a fix cost?

To make a plan, you need hours. Nobody knows them exactly, and that is no reason to leave them out. Use a few simple figures that the teams have agreed, and use the same figures every time. These are the bank's:

| Kind of work | Hours |
|---|---|
| A tool installs it | 4 for the fix, whatever the number of hosts, plus 1 for each host where the installation failed before |
| Somebody does it by hand | 4 for the fix, plus 1 for each started group of 25 hosts |
| A host is replaced | 16 for each host |

Why does a tool cost the same for 5 hosts and for 500? The work is in the preparation: test, ask for approval, announce, check. The tool does the rest. But a host where the last installation failed needs a person who finds the cause.

With these figures the five fixes cost:

- **R:** 4, plus 3 hosts that failed before: 4 + 3 = **7 hours**
- **S:** 4, no failures: **4 hours**
- **T:** two hosts: 2 × 16 = **32 hours**
- **U:** 30 hosts are two started groups: 4 + 2 = **6 hours**
- **V:** **4 hours**

Together this is 53 hours. The team has 28.

## 3. Fill the hours from the top

Start at the top of the ranked fixes. For each one, ask if it fits into the hours that are left.

| Order | Fix | Class | Needs | Left before | Decision | Left after |
|---|---|---|---|---|---|---|
| 1 | R | P2 | 7 | 28 | Do it | 21 |
| 2 | S | P2 | 4 | 21 | Do it | 17 |
| 3 | T | P2 | 32 | 17 | Does not fit. Replace one of the two servers: 16 | 1 |
| 4 | V | P3 | 4 | 1 | Does not fit | 1 |
| 5 | U | P3 | 6 | 1 | Does not fit | 1 |

V stands before U because V needs fewer hours, and nothing else is different between them in this example.

Three details in this table matter.

**What may be split?** Two servers can be replaced one after the other, and one finished replacement is worth something. Half a Windows update is worth nothing. So the bank allows a split only for replacements.

**What if something does not fit?** Go on to the next line. A small fix lower in the list may still fit into the hours that are left. In this example nothing does. But do not put it *before* the large one. You go down the list, and you do not choose the pleasant work first.

**Is it sensible that one old server takes 16 hours, when U and V together need only 10?** This is the question that somebody will ask. The honest answer is: the rule says that a P2 finding on an old server comes before 36 findings of class P3. If you do not agree, discuss the rule before the next plan. If the plan bends each time a fix is large, the old servers will still be there in three years. Large work is always inconvenient this week.

### One total can hide the problem

Now put a second team beside the first. A manager likes one number for everybody.

| | Has | Needs |
|---|---|---|
| Team 1 | 40 hours | 70 hours |
| Team 2 | 40 hours | 10 hours |
| **Together** | **80 hours** | **80 hours** |

In the last line everything fits. In reality, team 1 leaves 30 hours of work undone, and team 2 has 30 hours that nobody uses for these findings. The people who look after the network cannot replace the database people, even if they want to. **Capacity**, the hours that are really available, belongs to one team. So a plan is made for each team, and never for the total.

A team that has too few hours for its work again and again is a **bottleneck**. You cannot repair a bottleneck by ordering the list better. You can only show it, with numbers, to somebody who can give the team people, money or less work.

## 4. Leave things undone, in the open

Every plan leaves something out. The difference between a good plan and a bad one is whether you can read what was left out.

To **defer** a fix means to decide, with a name and a date, that it will be done later. If there is no name and no date, you did not defer it. You only stopped talking about it.

For each deferred fix, write six short lines:

1. **What** is left out: the fix, how many hosts, how many hours.
2. **Why** it did not fit.
3. **The due date** of its highest finding.
4. **Who answers for it.** One role, and not "IT". At the bank this is the lead of the team that does the work. If a vendor does the work, it is the owner of the hosts.
5. **When it will be done.** A date that fits the hours of the following weeks.
6. **What protects the hosts until then.** If the answer is "nothing", write "nothing". This is important information for the person who signs.

### Does it need an exception?

Not every deferred fix breaks a promise. Compare the date of the work with the due date.

- **The work will be finished before the due date.** Then nobody needs a permission. Fix V is P3, and the bank's limit is 30 days. If the team does it in the next two weeks, it is in time. You need an owner and a date.
- **The work will be finished after the due date.** Then you need an **exception**, a written permission with a reason, a name and an end date. At the bank, the CISO approves it for P1 and P2, for at most 14 and 30 days. For P3 and P4, the service owner and the vulnerability management lead approve it together. The owner alone is not enough, because nobody should approve only their own delay.

Ask for the exception *before* the due date. After it, the same paper is an excuse.

### Work too large for one plan

Some work does not fit into any single plan. Here is an invented example. An old reporting program gets no more updates after 3 March. A team must move 24 reports to a new program, and each report takes 3 hours. That is 72 hours. In each period of two weeks, about 24 hours are left for it after the urgent work. The first period starts on 20 January.

- One period is enough for 24 ÷ 3 = 8 reports.
- 24 reports need three periods, which is six weeks.
- Six weeks from 20 January end on 2 March. That is one day before the date.

On paper it fits. But the plan has only one free day. One urgent week in February, or one report that takes 6 hours and not 3, and the date is missed. The person who signs must hear this in January, and not in March. There are four honest ways out, and each has a price:

- give the team more hours for this job, or pay somebody from outside;
- take other work away from the team, and say which;
- protect what is still open after the date, so well that the owner of the risk can accept a longer time;
- turn the old thing off, and live without it.

Do this calculation *now*, in the first plan. If you write "deferred to the next period" each time, nobody sees the date coming.

## 5. Defend it

On Thursday the plan is on the table, and five people have questions. They are good questions. Prepare the answers before the meeting.

| Question | A weak answer | A strong answer |
|---|---|---|
| "This flaw was in the news. Why is it not first?" | "The news always exaggerates" | "Two of our hosts have this program. Both are internal, and the update is planned for Thursday. The two fixes before it are for hosts that a stranger can reach" |
| "Why is my system so far down?" | "The rule says so" | "Here are the facts that the rule used for it. Which one is wrong?" |
| "Can we do a little more?" | "We will try" | "Yes. The next fix needs 6 hours of the Linux team. Which 6 hours do we take away?" |
| "How many findings will be left?" | "Many" | "This many, in these classes, each with an owner and a date. None of them is P1" |
| "What if you are wrong?" | "The rule is a good practice" | "These two things would change the order, and we look at them on this day" |

The strong answers have something in common. They name a **fact that can be checked**, or they show the **price** of another choice. They do not hide behind a tool, a rule or a standard.

The second question is worth a longer look. "Which fact is wrong?" is not a trick. The owner often knows something that the list does not: the server was moved, the service ended in December, the firewall rule was opened last week. If a fact is wrong, correct it and run the rule again. If all the facts are right, the order stays, and the owner has at least seen why.

Do not say these things, even if they are quick:

- *"The tool decided."* A tool calculates. A person decides and signs.
- *"Everything is under control."* You have just listed what is not done.
- *"It is only Medium."* Medium flaws are used in real attacks too. Say what you know about this one.

### Write it so that it can be checked later

In three months, somebody may ask why a certain server was not updated in January. A good plan answers without you. It has the date of the list, the date of the scores, the rule and its version, the hours of each team and the six lines for each deferred fix. That fits on two pages.

## 6. After the plan starts

The plan lasts two weeks, and the world does not wait. Three things will happen.

**A new urgent finding arrives.** Do it, and write down what it pushed out. The plan has a fixed number of hours. If something goes in, something else goes out, and it needs an owner and a date like all the others.

**A fix takes longer than you thought.** Tell the next person in the line on the same day. At the end, compare the hours with the figures from section 2. If "4 hours" is always 7, change the figure for the next plan, and do not work at night to protect it.

**A deferred fix is deferred again.** Once is planning. Twice is a sign. Three times means that somebody has accepted a risk without saying so. Mark each deferred fix with the number of times it was moved, and show this number to the CISO. This single column often does more than a long report.

## Worked example

The two programs and their flaws are invented.

### Finding

On Tuesday 19 January 2027 Mariam Qasim and the lead of the Endpoint team make the plan for 20 January to 2 February. After all higher fixes, the team has 9 hours left. Two fixes remain. Both are P3, internal and not on the KEV list, and a tool installs both.

| Fix | Hours | EPSS | First seen | Due (30 days) |
|---|---|---|---|---|
| Screen-sharing program | 6 (4, and 2 failed hosts) | 0.02 | 5 January | 4 February |
| Label-printing program | 5 (4, and 1 failed host) | 0.07 | 13 January | 12 February |

### Evidence

- Together the two need 11 hours. Only 9 are left, so one must wait.
- The bank's order puts the label-printing program first, because its EPSS value is higher.
- The next plan starts on Wednesday 3 February. The screen-sharing fix would then have two days: installation on many workstations, restarts and a check, all by Thursday 4 February.
- The label-printing fix would have ten days in the next plan.
- **Not confirmed:** how many workstations will be switched on in those two days. Some staff work in the branches and are not in every day.

### Decision

The rule gives the order inside a class, and it does not look at due dates. Here the order would probably break a promise, and the other order keeps both. Mariam therefore moves the screen-sharing fix up by hand. She writes the three things that the bank asks for: her name, the reason ("both due dates can be met only in this order") and the date.

Deferred: the label-printing program, 5 hours, due 12 February. The Endpoint team lead answers for it. It is planned for 3 to 5 February. This is before the due date, so no exception is needed.

### Action

The Endpoint team tests the screen-sharing update on the workstations of the IT staff on Wednesday 20 January and sends it to all others from Monday 25 January. If calls to the service desk show a problem, the team stops the tool and removes the update from the workstations that have it.

### Check

On 2 February the workstation report shows the fixed version on each host of the list, and 2 February is before 4 February. The first line of the next plan is the label-printing program. In March, when the bank looks at its rule, Mariam brings this case along: should the due date be part of the order?

## Knowledge check

1. Fix X closes 60 findings, all of them P3. Fix Y closes one finding, which is P2. Both need 6 hours, and the team has 8. Which one goes into the plan, and what do you write about the other?

Answer: Fix Y, because the class of the highest finding decides and not the number of rows. Fix X is deferred: write the hours, the due date, the owner, the date on which it will be done, and what protects the hosts until then.

2. A plan says: "Remaining items will be handled in the next cycle." What is missing?

Answer: Which items and how many hours, who answers for each one, a date, and whether this date is before the due date. If it is after it, an exception is missing too.

3. Two teams have 30 free hours each. One needs 50 hours and the other needs 5. A manager says: "60 hours are enough for 55." What do you say?

Answer: The hours belong to different teams with different skills. The first team leaves 20 hours of work undone, although the other team has 25 hours left. Show the numbers for each team.

## Key terms

- **Bottleneck** — A team or step that has less capacity than the work that arrives, so that everything behind it waits.
- **Capacity** — The hours that one team really has for this work in one period.
- **Defer** — To decide, with a name and a date, that a fix will be done later.
- **Exception** — A written permission not to follow a rule in one named case, with a reason, a name and an end date.
- **Fix** — In this course, one piece of work that closes one or more findings, such as one update, one change of a setting or one replacement.
- **Grouping** — Putting all the findings together that one fix closes.
- **Period** — The two weeks that one plan covers.

## Summary

- Rank fixes, not rows. A fix takes the class of its highest finding.
- Fill the hours of each team from the top. Never add the hours of different teams.
- Deferred means: a reason, an owner, a date and what protects the hosts until then. After the due date you also need an exception.
- Defend the plan with facts that can be checked and with the price of the other choice.
- **At work this week:** find one piece of work that was "moved to next month". Ask who answers for it, by which date, and how many times it has moved.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
