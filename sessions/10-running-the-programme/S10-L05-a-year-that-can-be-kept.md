# S10-L05 — A year that can be kept

## Overview

After an honest report, everybody has ideas, and the year has only 12 months. In this lesson you choose what comes first, start from the dates that nobody can move, compare the plan with the hours of the people, and set up the small meetings that keep it alive.

## Learning objectives

- **VG101-S10-O5** Set a 12-month roadmap

## 1. Fourteen projects in January

A city library with 20 branches has checked its vulnerability management. The result was honest and not good. The IT manager asks everybody for ideas and gets 14 projects. All of them make sense: a new scanner, a complete list of systems, new computers for the reading rooms, a rule for exceptions, a contract with the maker of the lending machines, training, a dashboard and more. He puts all 14 into a table. In the column "Start" he writes "January" 14 times.

Two people do this work beside their other tasks. Together they have about 40 hours a month for it. The 14 projects need 900 hours.

What will the table look like in June? You can predict it: 14 projects at 30 per cent, none finished, two tired people, and a manager who no longer opens the table.

So something must wait. If you had to choose **three** of the 14 for the first quarter, how would you do it?

Here is one way, and the rest of this lesson explains it:

1. Which dates come anyway, if we are ready or not?
2. What do other steps need before they can start?
3. What stops new problems, and what only repairs old ones?
4. How many hours do we have?

A **roadmap** is a plan that shows in which order an organisation reaches named states over a longer time. It is not a list of everything that would be nice. The list of nice things may exist, on another page.

## 2. Start with the dates that you cannot move

Take an empty year. Before you write one idea of your own, write down what is already there. In the library it is this:

| Date | What happens | Can we move it? |
|---|---|---|
| 20 April | The contract for the lending machines ends and is renewed | No. After that, two years pass before we can change a word |
| 1 June to 15 July | Examinations: the reading rooms are full, no changes | No |
| 25 June | The maker ends the updates for the catalogue server | No |
| September | The city decides on next year's money | No. The request must be ready in August |
| 15 November | The auditor comes back | No |

Two of the five are more dangerous than they look.

**The end of support.** On 25 June the server does not stop. It works on 26 June as it did the day before. That is why people miss this date. But from then on, no repair exists for a new flaw. So the work must be *finished* before this day, and not begin on it.

Calculate backwards. The move to the new catalogue server needs: order the server (6 weeks), install and test (4 weeks), move the data (1 week), and a reserve (3 weeks). Together 14 weeks. The last possible day is not 25 June, because from 1 June the examinations forbid changes. So the move must end on 31 May. 14 weeks earlier is **22 February**. If the order is not signed in February, the date is already lost, and nobody will notice until June.

**The end of a contract.** A supplier listens best in the weeks before you sign. If you want a sentence about security updates in the contract for the lending machines, 20 April is your only chance for two years. The sentence costs perhaps five hours. The same wish in May costs a great deal of money, or it is impossible. NIST recommends exactly this: to think about the upkeep of software when you buy it. It gives a list of questions for the maker, for example: for how many years will you correct vulnerabilities?

Search all your files for such dates: end of support, end of contracts, licences, holidays, busy seasons, audits, budget. Look at the whole year, and also a little beyond its end.

## 3. Put the rest in an order

After the fixed dates, there is still space, and there are more ideas than space. A simple order helps. It is the course's own suggestion, and there are good reasons to change it.

| Step | Question | Why here |
|---|---|---|
| **0 Danger** | What could hurt somebody or stop us now? | This does not wait for a plan. It is in the work list of this month |
| **1 See** | Do we know what we have, and does the scan reach it? | Without this, you cannot check any later step |
| **2 Decide** | Who leads, who owns each system, which rule sets the order? | Without it, every job needs a discussion |
| **3 Close the taps** | What stops new findings from coming? | Each month in which it works saves hours in all later months |
| **4 Clear the old** | What has been open for a long time? | It takes many hours, and now nothing new is added |
| **5 Make it lighter** | What can a tool do? | You automate a way of working that you already know to be good |

Do you remember the four levels from Session 01: By chance, Repeated, Defined, Measured? You climb one step at a time. A dashboard with live figures, bought in January by a library without a list of systems, shows wrong numbers in beautiful colours. The same dashboard in the next year may be a very good idea.

Some steps depend on others. Say it in the plan: "The exception rule needs an owner for each system. So the owners come first." If A must be finished before B starts, B gets the later date, and not both "Q2".

There is one more reason for this order. Every early step should make the later ones cheaper or safer. A complete list of systems makes the scan better. A better scan shows which old findings are real. When you doubt between two steps, ask: "Which of the two helps the other?" That one goes first.

And leave some months lighter. The library's two people take holidays, somebody will be ill, and at least once a year an emergency will take a full week. A plan that uses every hour is wrong on the day on which it is printed. The library plans 30 of its 40 hours a month and keeps 10.

## 4. One line that can be checked

Look at these two lines of a roadmap:

> Q2: Improve patch management processes. Owner: IT.

> 1 April to 31 May: every one of the 20 branches has a named person who agrees the time for restarts. Owner: head of the branches. Check: the list has 20 names, and in May each branch had at least one agreed restart.

The first line can never be finished, and it can never fail. Nobody will ask about it. The second one describes a **state**. On 31 May, two people who do not like each other can look and will agree: true or not true.

Write five things for each step:

1. **From and to.** Real dates. "Q2" is acceptable for steps that are more than half a year away.
2. **What will be true at the end.** A state, and not an activity. "Introduce", "improve", "support" and "work on" are activities.
3. **One owner.** One person or one role that answers for it. This is not always the person who does the work. "IT and Purchasing" means nobody.
4. **The check.** What do you look at to decide if it is true? Best is a number that you already calculate.
5. **The hours.** Whose, and how many. If the table becomes too wide, keep the hours in a second table, as below.

Six to ten such lines are enough for a year. If you have 25, you have written a work list and not a roadmap.

### The calculation that nobody likes

Now add the hours and compare. The library plans from April to December: 9 months with 30 hours each, 270 hours.

| Step | Hours |
|---|---|
| Move the catalogue server | 60 |
| A complete list of systems with owners | 40 |
| Update sentences in three contracts | 15 |
| Replace 110 old computers in the reading rooms, 2 hours each | 220 |
| Rule for the order and for exceptions | 20 |
| **Together** | **355** |

355 is more than 270. You are 85 hours short. There are four honest answers, and one other answer that you will often hear.

- **Do less.** Replace 67 computers this year and 43 next year. Write down what protects the 43 in the meantime.
- **Do it later.** Move a step, and say what that means.
- **Do it in another way.** With a prepared disk, one computer takes 1 hour in place of 2. This saves 110 hours, and the plan fits. Test it with five computers before you believe it.
- **Ask for help.** 85 hours of an outside company, for a job that is easy to describe.
- *"We will manage somehow."* This is the fifth answer. It means that you decide in June, under pressure, by accident.

The gap is not your failure. It is the most useful number in the plan. "We need 85 hours more, or 43 old computers stay another year" is a sentence that a director can decide. "We need more staff" is not.

## 5. Keep it alive

Most roadmaps do not fail because of a bad plan. They fail because nobody looks at them after February. Four small habits prevent this.

**One person leads.** A programme needs a name. This person does not do all the work and is not the boss of the teams. She keeps the list, prepares the figures, asks the questions and tells the management when something stands still. In a small organisation this can be one day a week. If you write "the security team" and there is no such team, the work belongs to nobody.

**Half an hour each month.** The same day, the same people, three questions: Which step is late, and what does it need? Which exception ends in the next 60 days? Does the first number or its guard number look strange? No presentations.

**One hour each quarter** with the person who can decide. The page from Lesson S10-L02 is made for this meeting. Look also at the plan itself. Is the order still right? You may change the roadmap. A plan that did not change in a year was probably not used. But write down *what* you changed and *why*. Silent changes are the first way of Lesson S10-L01: the late step simply disappears.

**Raise the promises slowly.** Perhaps you want to promise that dangerous flaws are repaired within 14 days. First measure how long it takes today. If the honest value is 60 days, a promise of 14 will be broken in the first month, and after that nobody takes your promises seriously. Promise 45 days for the most important group, keep it for two quarters, then go to 30. A promise that you keep is worth more than a strict one.

### For systems that people depend on

In a library, a wrong restart is annoying. In places where the safety of people depends on a system, three lines belong into the roadmap from the start:

- **An agreement on time.** Who says yes to an interruption, how long before, and what must never happen on the same day?
- **A way to work without the system.** The staff try it once, before it is needed.
- **A voice.** Somebody who knows the daily work, such as a nurse, a train driver or a machine operator, sits in the monthly half hour.

This costs little. And it changes the question from "May we update?" to "When is it safe to update?"

## Worked example

The library and its numbers are invented.

### Finding

It is Monday 8 February 2027. The IT manager of the library has thrown away the table with the 14 projects. He wants a roadmap from February to December that two people can keep.

### Evidence

- The fixed dates are in section 2. The order for the catalogue server must be signed by 22 February.
- The scan reaches 12 of the 20 branches. The other 8 have a line that is too slow in the evening.
- Of the 95 findings that were new in the last three months, 58 come from the old computers in the reading rooms.
- The hours: 30 a month can be planned. In February and March the two people have only 20 each month because of the annual accounts.
- **Not confirmed:** if the prepared disk really needs only 1 hour for each computer.

### Decision

He first chooses what cannot wait: the order for the server and the contract for the lending machines. Then he looks for what helps the later steps: the scan for all branches. The reading rooms are the tap that brings most of the new findings. But the examinations block them until 15 July, so they start after that. The dashboard, the training and five other ideas move to a page with the title "Not this year", each with one reason.

### Action

| From and to | What is true at the end | Owner | Check |
|---|---|---|---|
| 8 to 22 February | The new catalogue server is ordered | IT manager | Signed order |
| 8 February to 20 April | The contract for the lending machines says: security updates within 30 days, with a written list of versions | Head of purchasing | Signed contract, page and line |
| 1 March to 30 April | The scan reaches all 20 branches every month | Network technician | Scan log of April: 20 of 20 |
| 1 April to 31 May | The catalogue runs on the new server. The old one is switched off | Server technician | Scan of 1 June. The old server does not answer |
| 1 to 31 May | Each system in the list has one named owner | IT manager | No empty field, and 10 lines tested by a call |
| 16 July to 30 November | The 110 computers in the reading rooms have a supported system | Head of the branches | Scan of 1 December: 110 of 110 |
| 1 to 31 August | The city has our request for next year, with the missing hours | IT manager | Letter with a date |
| 1 to 31 October | A rule for order and exceptions is signed and was used for one month | Library director | List of exceptions, each with an end date |

### Check

In the first week of March, two computers are set up with the prepared disk as a test, a little before the plan. They take 70 and 80 minutes, and not 60. So the 110 computers need about 140 hours. From 16 July to 30 November there are about 135. This is just too tight, because the other steps of the autumn need hours too, and he sees it months early. He asks the city for a student for 20 hours in October. In the old table with 14 projects, he would have noticed it in November.

## Knowledge check

1. Support for a program ends on 31 October. The move needs 12 weeks, and the company allows no changes in October because of its yearly sale. When must the work start at the latest?

Answer: It must be finished on 30 September. Twelve weeks before that is 8 July. Somebody who counts from 31 October would start on 8 August and be in the middle of the work when the changes stop.

2. A roadmap says: "Q3: optimise exception handling. Owner: IT and Compliance." Write the line again, so that it can be checked.

Answer: For example: "By 30 September, every exception has the signature of the system owner and an end date. Owner: head of compliance. Check: the list on 1 October has no empty field and no date in the past." Other states are fine if there is one owner and two people would agree on the result.

3. Your plan needs 500 hours, and 380 exist. Your manager says: "Start with everything, and then we will see." What do you answer?

Answer: Show the gap of 120 hours and give him two or three ways, each with its result: leave out a named step, move it, do it in a cheaper way, or pay for help. If nobody chooses now, chance will choose later.

## Key terms

- **Fixed date** — A date in the plan that you cannot move, such as the end of support or of a contract.
- **Reserve** — Hours or days that a plan keeps free for things that nobody knows yet.
- **Roadmap** — A plan that shows in which order an organisation reaches named states over a longer time.
- **State** — In a roadmap: something that is true or not true on a given day, in contrast to an activity.

## Summary

- Write the fixed dates first, and calculate backwards from them. An end of support is a day on which the work must be finished.
- Then see, decide, close the taps, clear the old and make it lighter, in this order unless you have a reason.
- Each line has two dates, a state, one owner, a check and its hours.
- Compare the hours in the open. The gap is a question for the person who can decide.
- **At work this week:** search your contracts and your list of systems for every date in the next 12 months. Write them on one page. For each one, calculate when the work must start.

This was the last lesson of the course. In the capstone project you now use all ten sessions for one hospital. Take your time with it, and begin with the files and not with the text.

## References

- *SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning*, sections 3.6 and 3.7, National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *SP 800-55 Vol. 2, Measurement Guide for Information Security: Developing an Information Security Measurement Program* (December 2024), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/55/v2/final
