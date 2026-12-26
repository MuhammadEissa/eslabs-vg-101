# S10-L04 — Repair the cause

## Overview

A team can close hundreds of findings and still have the same number next year. In this lesson you find out where new findings come from, you test if you have found a real cause, and you choose one measure that you can check after three months.

## Learning objectives

- **VG101-S10-O4** Reduce the causes, not only the count

## 1. Thirty in, thirty out

A chain of 40 bakeries has two people for IT security. Here are their last six months:

| | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| New findings | 30 | 31 | 29 | 30 | 32 | 30 |
| Repaired | 30 | 30 | 30 | 30 | 30 | 30 |
| Open at the end of the month | 60 | 61 | 60 | 60 | 62 | 62 |

They work hard. They repaired 180 findings in half a year. And they have two more open findings than in January.

Their manager can pay for one of two things:

- **Offer A:** a person from an outside company for three months. He repairs 20 additional findings a month.
- **Offer B:** the two people use half of July to find out why 30 new findings arrive every month. In this time they repair only 15.

Which one would you choose? Do the arithmetic before you read on.

With A, the list falls by about 20 a month, from 62 to about 2 at the end of September. Then the person leaves. From October on, 30 new findings arrive and 30 are repaired. The small number stays only as long as nothing goes wrong. And the money is gone.

With B, the number first gets worse: at the end of July there are about 77. Suppose that they find one cause that produces half of the new findings, and that they remove it. From August on, 15 arrive and 30 are repaired. The list falls by 15 a month: 62, 47, 32, 17, 2. It takes until the end of December. But now it does not come back, and the two people have half of their time for other work.

A list of open findings is like a basin with a tap and a drain. If you look only at the water level, you buy a larger drain. The question of this lesson is: **who opened the tap?**

You cannot always choose B. If a flaw in the basin is dangerous today, close it today. But a programme that does only this never ends.

## 2. Find the taps

You need no special tool. You need the list of findings of the last three to six months, the **closed ones too**. The open findings show what nobody has done. The closed ones show what comes again and again.

### Step 1. Group in different ways

Each way of grouping shows another cause. Do at least three of them:

| Group by | A large group could mean |
|---|---|
| The program or the repair | A program that nobody updates automatically |
| The team or the owner | A team without time, without rights, or systems without an owner |
| The place | One site that works in another way |
| The age of the computer | Something wrong in the way new computers are made |
| The time from "found" to "repaired" | A step in which work waits, such as an approval |
| Findings that were closed and came back | The repair is undone by something |

Compare the size of the group with its share of all computers. The bakeries have 200 computers. 20 of them stand in the central bakery, that is 10 per cent. If 10 per cent of the findings come from there, nothing is special. If 50 per cent come from there, you have found a place to ask questions.

### Step 2. Ask why, until somebody can change something

In Session 04, the root cause was the reason why a flaw is still on a host: the installation failed, the restart did not happen. That was enough for a good ticket. Now you go further. *Why does this reason keep appearing?*

Here is the largest group of the bakeries. In six months, 80 of the 182 new findings were in the program for the cash desks' label printers.

1. Why do these findings exist? *The program is old on 40 computers.*
2. Why is it old? *The update tool does not know it. Somebody must install it by hand.*
3. Why does the tool not know it? *A shop manager asked for the program, and the supplier installed it in most shops.*
4. Why did nobody in IT prepare it for the tool? *IT learned about it from the scanner.*
5. Why? *Shops may buy programs without asking anybody.*

Where do you stop? Not after a fixed number of questions. Stop at the first answer that fulfils two conditions: **somebody can change it**, and **if it changes, the findings stop coming.** Here answer 2 is such a place: put the program into the tool. Answer 5 is another one: a rule for buying programs. Answer 2 stops this program. Answer 5 stops the next one.

Do not go on to "people do not care about security". Nobody can change that by Friday, and it is an insult and not a cause.

### Step 3. Test your cause

An idea about a cause feels true very quickly, because it explains what you see. So try to break it. Three tests are quick:

- **The number.** How many findings of the list does it explain? If you say "the supplier is the problem", and only 6 of 182 findings are on his computers, you have found an annoyance and not a cause.
- **The counterexample.** Is there a group with the same cause and *without* findings? Or one with findings and without the cause? The bakeries have 5 shops without the label program. If these shops have just as many findings, your idea is wrong.
- **The prediction.** What must happen next month, if you are right? "If we do nothing, about 13 new findings for this program will arrive in July." Write it down and look.

People in a conversation often name the cause that annoys them most. Listen to them, because they know the work. Then look for the number.

## 3. Choose one measure

A **measure** is a decision that changes the way of working, so that a cause becomes weaker or disappears. "Update the 40 computers" is not a measure in this sense. It is a repair. It must happen, and next month you need it again.

Some kinds of measures are stronger than others. Look from the top to the bottom, and take the first one that is possible:

| Kind | Idea | Example of the bakeries |
|---|---|---|
| **1 Remove** | What does not exist needs no update | 11 shops have not used the label program for a year. Uninstall it |
| **2 Make it automatic** | The right thing happens without a person | Put the program into the update tool |
| **3 Change the start** | New things begin in a good state | New computers get the newest version on the first day |
| **4 Change an agreement** | Another company or department has a duty with a date | The supplier's contract says who delivers updates, and how soon |
| **5 Add a check** | Somebody notices when it goes wrong | A list every month of programs that the tool does not know |
| **6 Remind** | People should think of it | An e-mail to all shop managers |

Number 6 is the most popular one, because it costs nothing and nobody disagrees. It also works for about two weeks. If your measure begins with "raise awareness" or "remind", go back to the top of the table.

**One cause, one measure.** People like to write five measures under each cause. Then each one gets a fifth of the attention, and later nobody can say which one helped. Choose the one with the best effect for its price. If it does not work, take the next.

### What does it cost?

Compare hours with hours. By hand, the label program costs the two people about 6 hours each month. To prepare it for the tool costs 14 hours once, and then half an hour each month. After how many months is it cheaper?

- By hand: 6, 12, 18 hours after one, two and three months.
- With the tool: 14.5, 15, 15.5 hours.

After three months the tool has paid for itself. This small calculation is often the strongest line in your proposal, because it needs no fear.

### How will you see it?

A measure without a number is a hope. Choose the number before you start, together with a date:

| | Weak | Good |
|---|---|---|
| Number | "Fewer findings" | "New findings per month in the label program" |
| Today | "Too many" | "13 on average, January to June" |
| In three months | "Better" | "2 or fewer in October" |
| If not | – | "We look at who still installs it by hand" |

Why "new findings per month" and not "open findings"? Because the open ones also fall when you simply work harder. **New findings** show if the tap is closed. A second good number is the share of findings that were closed and came back.

Give it time. A measure of July cannot show its effect in July. And change only one thing in one place at a time, if you can.

## 4. Causes that live between two teams

Some causes are easy to see and hard to repair, because no single team owns them. Look at the bakeries once more. 30 findings each half year are on the ordering tablets in the shops. IT says: "They belong to Sales." Sales says: "IT looks after computers." The supplier says: "We answer to orders for updates. Nobody has sent one."

All three are right. Nobody has made a mistake. And the tablets will have flaws for ever.

These causes have signs that you can learn to hear:

- "We thought that they do it."
- "Nobody ever asked us."
- "We are waiting for an answer." *(since when, and from whom?)*
- "It has always been like this."

You cannot solve them with a better ticket. They need a person above both teams. This is one of the best uses of the page for executives. Do not write: "Sales does not cooperate." Write: "The ordering tablets have no owner for updates. We propose: Sales owns the service, IT installs the updates at night, and the supplier delivers them within 30 days. Please decide by 15 August."

And look for the reason behind a refusal. When a team says "no restarts", something has probably happened once. A restart stopped the ovens at three in the morning. If you ignore this story, your measure will fail. If you ask for it, you often get the solution: "Any night is fine if the ovens are off. That is Sunday."

### A safe system for people

In some workplaces a wrong repair can hurt somebody: an oven, a crane, a train, a hospital bed. There, "make it automatic" is not always the strongest measure. An automatic restart at the wrong minute is worse than a flaw that waits for a week. For these systems, first agree on *when* and *with whom*. Then automate everything up to this point, and let a person say "now".

## 5. Blame ends the search

You find that one administrator, Sami, switched off the updates on 12 computers in March. Is Sami the cause?

Ask one question: *would another good person in the same place have done the same?* The program of the accounting department crashed after an update on the last day of the month. Sami had to pay the salaries. He switched off the updates, and nobody had told him how to do this for one program only, or whom to tell. Another good person would probably have done it as well. So the cause is that there is no way to ask for an exception, and no list that shows switched-off updates.

If you write "Sami" into the report, two things happen. The updates are switched on again, and the next person who switches something off will not tell you. The first is a small gain. The second is a large loss.

This does not mean that nobody answers for anything. A *measure* always has a name. A *cause* never has the name of a person.

## Case

Gulf Meridian Bank is a fictional bank in the UAE. On Monday 5 July 2027 Mariam Qasim, who leads vulnerability management, studies April to June. She takes 150 computers of the head office: workstations of the business departments, and servers of their projects. In three months, 240 new findings arrived on them. Mariam has made four groups. All programs and numbers are invented.

| Group | New findings | What we know |
|---|---|---|
| 1 | 96 | In the program FormFill. It is on 48 computers. 60 of the 96 findings had been closed before and came back. The log shows that an old sign-in script installs an old copy each time a person signs in for the first time on a computer |
| 2 | 70 | In different programs, on 14 test servers. A project built them in February 2027. The project ended in April. In the list of systems, the field "owner" still shows the name of the project |
| 3 | 24 | In the web browser, on 24 laptops of employees who travel. All were repaired within 9 days |
| 4 | 50 | In 31 different programs, on 40 computers. No program has more than 3 findings |

A colleague from the service desk says: "The real problem is group 3. The travellers never connect to our network. We should forbid them to take the laptops home."

1. Name the cause for group 1 and for group 2. For each, choose one measure and the kind from the table in section 3.
2. Is the colleague right about group 3? Use the numbers.
3. What would you do with group 4?
4. The 150 computers had 240 new findings in three months. If your two measures work completely, how many would you expect in the next three months? What could make this number wrong?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. Two causes.** *Group 1:* the script brings an old copy back. "FormFill is old" is not the cause, because it was repaired 60 times. A measure is to take the installation out of the script and to let the normal update tool install FormFill. This is kind 2, make it automatic, together with a better start for each new user. If you wrote "put the new version into the script", you have a repair: in the next month this copy is old again. Before you change the script, ask who wrote it, and why. Perhaps the normal tool was too slow.

*Group 2:* the servers have no owner any more, because a project was their owner and the project is over. The best measure is kind 1: ask the department that ordered the project if anybody still uses the 14 servers, and switch off the rest. For the future, one rule helps: a system may only have a person or a department as its owner, and a project hands over its systems before it ends. If you chose this rule as your one measure, that is also good, because it stops the next case. The 14 old servers then need a separate repair.

**2. Group 3.** No. 24 of 240 findings are 10 per cent. 24 laptops of 150 computers are 16 per cent, so the group is smaller than its share. All were repaired within 9 days, so updates reach these laptops, wherever they are. The colleague names what annoys him. To forbid the laptops would cost much and change nothing.

**3. Group 4.** This is normal life: many programs, few findings each. There is no common cause, at least not in this table. Repair them in the routine. You could look at one more thing: do all 40 computers really need so many different programs? But it would be wrong to invent a cause because every group "must" have one.

**4. The expectation.** Without groups 1 and 2, 240 − 96 − 70 = **74** new findings remain. It is only a rough number. The servers might need some weeks until they are switched off. New flaws could be published in the browser. Another project could start. And if the scan reaches more computers than before, more findings arrive although the measures work. So write the scan coverage next to it.

## Knowledge check

1. A team repairs the same missing update on the same six computers for the third time. The team lead asks for a faster way to repair it. What do you ask first?

Answer: What brings the old state back. If the repair is undone each time, a faster repair only means that you do the same work again sooner. Look for what happens on the computers between the repair and the next finding.

2. You propose the measure "remind all departments to report new software". Your manager says yes. Why should you be unhappy, and what is a stronger proposal?

Answer: A reminder depends on the memory of many people and is soon forgotten. Stronger is something that works without memory, for example that programs can only be installed by the tool, or a monthly list of programs that the tool does not know.

3. After your measure, the number of open findings falls from 90 to 40 in one month. Why does this not yet show that the measure works?

Answer: The open findings also fall when the team repairs more. Look at the number of new findings in the group that the measure was made for, over several months, with the same scan coverage.

## Key terms

- **Counterexample** — A case that does not fit an idea and so shows that the idea is wrong or not complete.
- **Measure** — In this session: a decision that changes the way of working, so that a cause becomes weaker or disappears.
- **Repair** — In this session: work that removes a flaw from a host but not the reason why it came.

## Summary

- Compare new findings with repaired ones. If both are equal, more work alone does not help.
- Group the findings of several months in at least three ways, also the closed ones.
- Ask why until you find something that somebody can change. Then test it with a number, a counterexample and a prediction.
- Choose one measure for each cause, as far up in the table as possible, and the number that will show it.
- **At work this week:** find one finding that was closed and came back. Ask what brought it back.

## References

- *SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning*, sections 3.6 and 3.7, National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *CIS Controls Assessment Specification, Control 7: Continuous Vulnerability Management*, version 8.1, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
