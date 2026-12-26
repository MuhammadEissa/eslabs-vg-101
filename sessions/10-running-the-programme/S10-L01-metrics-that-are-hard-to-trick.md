# S10-L01 — Metrics that are hard to trick

## Overview

A figure on a report changes how people work, and not always in the way you wanted. In this lesson you see how an honest team can produce a wrong number, and you learn to choose metrics that show better work and nothing else.

## Learning objectives

- **VG101-S10-O1** Choose metrics that resist gaming

## 1. Which month was better?

A ferry company has one team that repairs vulnerabilities. Its manager wants to print one figure on the monthly report: the **average number of days until a finding is repaired**. A finding here is one flaw on one computer. This is the draft:

| | June | July |
|---|---|---|
| Findings repaired | 10 | 14 |
| Average days until the repair | 5 | 37 |

The manager is worried. In June the team needed 5 days, and in July 37. He wants to ask the team what went wrong. Before he does, look at the two lists behind the figures.

- **June:** ten new findings, repaired after 2, 3, 3, 4, 5, 5, 6, 7, 7 and 8 days. Together 50 days, divided by 10 is 5.
- **July:** again ten new findings with the same ten numbers. In addition, the team finally repaired four old findings on the ticket machines. These had been open for 90, 105, 120 and 153 days. Together 50 + 468 = 518 days, divided by 14 is 37.

July was the better month. The team did the same work as in June, and it also removed four flaws that had been open for three to five months. But the figure punishes it. And what does the figure advise for August? "Leave the old ones alone."

Nobody on the team is dishonest. But suppose that the manager praises June and asks hard questions about July. In August, the four oldest findings will stay at the bottom of the list. The figure will be beautiful again.

A **metric** is a number that you calculate in the same way every time, so that you can compare it and decide something. When a metric gets better although the work did not, we say that it was **gamed**. This word sounds like cheating, and sometimes it is. Mostly, however, people simply do what the number rewards.

## 2. Five ways to a better number without better work

You will meet these five again and again. Learn to recognise them in your own reports first.

**1. Leave something out.** The line below a percentage becomes shorter. "The old machines do not count, because we are replacing them." "That department has its own IT." Each reason can be a good one. The percentage rises all the same, and nobody repaired anything.

**2. Move the finish line.** "Repaired" used to mean that somebody had checked it. Now it means that the ticket is closed. The word in the report is the same, and the work behind it became smaller.

**3. Do the easy work first.** Fifty small updates by a tool take an hour. One old server takes two weeks. If the report counts pieces, the old server never has its turn. The ferry company's average has the same weakness: only finished work is in it, so the difficult work is invisible until the day when it is finished.

**4. Count in another way.** Yesterday 12 computers with the same missing update were 12 findings. Today they are one finding with 12 computers. The list became much shorter overnight. The opposite is also possible: a team that is measured by closed tickets writes smaller tickets.

**5. Look less.** The surest way to fewer findings is to search less. A scan that covers fewer computers, or that does not run in a busy month, always brings a better number. Here nobody has to decide anything. A technical problem is enough.

Four of the five need no lie and no bad will. They happen when somebody is under pressure and has to choose between two ways of counting. Therefore do not ask "who cheated?" Ask: "Which way of counting does this figure reward?"

### Try it yourself

A museum reports: "Open findings: 80 in March, 50 in April. A great success." Which of the five ways could be behind it? You cannot know from this sentence, and that is the point. Ask at least three questions:

- Did the scan reach the same computers in both months?
- Did anybody change what counts as one finding?
- Of the 30 that are gone, how many were repaired, and how do we know?

If the answers are good, congratulate the museum. If nobody can answer, the figure is not yet a result.

## 3. Write a card for every metric

A metric without a written definition changes a little every time that another person calculates it. The remedy costs half a page. Write a **metric card** with eight lines before you publish the figure for the first time.

| Line | Question | Example of the ferry company |
|---|---|---|
| 1 Name | How do we call it? | Repaired in time |
| 2 Decision | What do we decide with it? | If it falls below 80 per cent, the manager and the team look for the reason in the next meeting |
| 3 Above | What exactly counts as good? | Findings that a new scan no longer showed within 30 days |
| 4 Below | Of what? | All findings whose 30 days ended in this month |
| 5 Uncomfortable | Who is in it that we would like to leave out? | The ticket machines, which only the maker can repair |
| 6 Source | Which list, on which day? | The list of findings on the last day of the month |
| 7 Trick | How could it get better without better work? | The scan does not reach the ferries that are at sea |
| 8 Second number | What shows this? | The share of the computers that the scan reached |

Line 2 is a filter. If you cannot name a decision, you do not need the metric. The US institute NIST warns in its guide on patch management about "overly simplistic metrics, such as counting the number of vulnerabilities that the entire organization had and what percentage of them were patched". It calls them "not actionable": nobody knows what to do with them.

Line 5 is the most honest line. In every company there is a group of systems that makes the figure ugly. Usually these are the systems with the longest history and the fewest rights for the team. If the figure is about the team, they feel unfair. If the figure is about the **risk of the company**, they belong in it. An attacker does not care who holds the maintenance contract. You can show the team's own part as a second line, but not in place of the whole.

Line 7 needs courage. Give it to the person who likes to find mistakes. Ten minutes of friendly attack before the first report save a year of discussions.

### Judge only what had its time

Look at line 4 once more: "all findings whose 30 days ended in this month." Why so complicated?

Suppose that the ferry company takes all findings that are on the list on 30 June. One of them was found on 28 June. It is two days old and not repaired. Is that bad? Nobody knows yet. If you count it as "not in time", you punish the team for a scan that ran at the end of the month. If you leave out everything that is open, you hide the old ones. That is the first way of section 2.

The solution is to look at a group of findings that all had the same chance:

- Found from 2 to 31 May. Their 30 days ended from 1 to 30 June.
- There were 25 of them.
- 18 were gone within 30 days, and a scan proved it.
- 4 were repaired later. 3 are still open.

So the figure for June is 18 of 25, or 72 per cent. The findings from June are not forgotten. They get their judgement in July, when their time is over. In statistics, such a group is called a **cohort**: things that started in the same period and are followed together.

Every finding belongs to exactly one month. It cannot disappear between two reports.

## 4. A number needs a partner

No single metric is safe. But two metrics can watch each other, if the trick that improves the first makes the second worse. The second one is a **guard number**.

| Metric | The easy trick | Guard number |
|---|---|---|
| Repaired in time | Search less | Share of the computers that were really scanned |
| Repaired in time | Close tickets early | Share of the closed findings that somebody proved, and findings that came back |
| Average days until the repair | Leave old work alone | Age of the findings that are still open |
| Number of open findings | Count in another way | Number of computers with at least one serious finding |
| Updates installed | Leave out computers without contact | Computers without contact, as a number |
| Exceptions with a signature | Sign everything | Exceptions whose end date has passed |

Read the third line again and go back to the ferries. In June, the average for the repaired findings was 5 days. The age of the four open ones was between 60 and 123 days on 30 June. If both numbers stand side by side, nobody will praise June and blame July.

### Average, median, oldest

For times, one more choice matters. The **average** adds all values and divides by their number, so one very old finding can move it far. The **median** is the value in the middle when you sort the list: half of the values are smaller, half are larger. In July the ferries had 14 values: 2, 3, 3, 4, 5, 5, **6, 7**, 7, 8, 90, 105, 120, 153. With an even number of values, you take the two in the middle and use the point between them: 6.5 days. The average is 37.

Which one is right? Both, for different questions. The median says: "A normal repair takes about a week." The average says: "Something in this list is very old." Neither says it clearly. So show the median together with **the oldest open findings and their age**. Everybody understands an age. The NIST guide, too, shows the average time and the median time side by side in its example table, and adds the share that was finished before the deadline.

Be careful with percentages of small groups. A company has four internet servers. One is late: 75 per cent. Next month none is late: 100 per cent. That is no trend. It is one server. For fewer than about 20 things, write "3 of 4", and name the fourth.

### One total can hide a bad group

One figure for the whole company can look fine while one group is in trouble. So cut the figure once, in the place where the damage would be greatest: the systems that customers need, the systems that keep people safe, the ones that a stranger can reach. Show these lines beside the total. You do not need twenty groups. One good cut is enough for most readers.

## 5. How many, and what happens when they change?

**Few.** Five or six metrics are enough for a programme. Everything else stays in a working file for the team. A useful mixture answers different kinds of question. A NIST guide on measurement, SP 800-55 Volume 1 from December 2024, names four kinds of measures:

| Kind in the NIST guide | In simple words | Example |
|---|---|---|
| Implementation | Do we do it, and where? | Share of the servers with a monthly update |
| Effectiveness | Does it work? | Share of the repairs that a scan proved |
| Efficiency | Is it quick enough? | Repaired in time |
| Impact | What does it mean for our work and our money? | Hours in which the ferries could not sell tickets because of an update |

Most reports have only the first kind. It is the easiest to count, and it says the least.

**A question before a target.** People like to set a target on the first day: "95 per cent by summer!" But if you do not know today's honest value, the target is a wish. Measure two or three months first. Then choose a target together with the people who do the work. And decide what happens if the target is missed: a conversation about the reason, and not a punishment. When people are punished for a red number, they soon learn to deliver green ones.

**A change must be visible.** Sometimes you must change a definition, because the old one was wrong. That is fine, if you follow three rules:

1. Say it in the first lines of the report, and not in a footnote.
2. For one period, show both ways of counting next to each other.
3. Do not draw one line through old and new values.

For example: "Until May we counted closed tickets. From June we count findings that a scan proved. In the old way, June would be 88 per cent. In the new way, it is 72 per cent. The work did not become worse. We see it more clearly now." After three sentences like these, the reader trusts your next figure more, and not less.

If you find such a change in somebody else's report and it is *not* explained, calculate the new month in the old way. Then you know if the jump came from the work or from the counting.

## Worked example

The company and all numbers are invented.

### Finding

On Monday 7 June 2027 the ferry company chooses its metrics for the second half of the year. The manager proposes one: "Closed tickets per month. More is better. The team that closes most gets a dinner."

### Evidence

- In May, the workstation team closed 120 tickets. A tool did most of the work.
- The ship team closed 6. Each one needs a ferry in the harbour, a captain who agrees, and a test before departure.
- Four findings on the ticket machines are older than 60 days. Nobody works on them, because they are "only four tickets".
- The scan reached 190 of 240 computers in May. The other 50 were on ships at sea.
- **Not confirmed:** how many of the 126 closed tickets were checked afterwards. Nobody had asked for it.

### Decision

The company does not use the number of closed tickets. It rewards small and easy work, and it says nothing about ships. The manager and both teams choose three metrics, each with a guard number:

1. **Repaired in time:** proved gone within 30 days, of all findings whose 30 days ended in the month. Guard: closed tickets without proof.
2. **Seen:** computers that the scan reached in the month, of all computers in use, ships as an extra line. Guard: the names of the ships that were not reached for two months.
3. **Old work:** the number of findings older than 90 days, and the age of the oldest. Guard: the number of exceptions.

### Action

The team lead writes three cards on Tuesday. The captain of the largest ferry reads them and attacks them for ten minutes. His best question is: "If my ship is in the dock for repair for two months, do I make your number red?" The answer is yes, and the report will name the reason. The team calculates April, May and June in the new way, without a target.

### Check

At the end of August the manager compares three months. "Repaired in time" is 70, 72 and 71 per cent. "Seen" has risen from 190 to 228 of 240, because the scan now runs when a ship is in the harbour. The new computers brought 35 new findings. In the old thinking this would look like a bad summer. The manager writes the sentence that shows that he has understood: "We have more findings, because we now see 38 more computers." And the dinner? He invited both teams.

## Knowledge check

1. A company reports "average time until repair: 6 days", and it is proud of it. What is not in this figure, and which second number do you ask for?

Answer: Everything that is still open is not in it, because only finished repairs have a time. Ask how many findings are open and how old they are, above all the oldest ones.

2. On 31 October a team has 40 open findings. 12 of them were found in the last week. Somebody wants to count these 12 as "not repaired within 30 days". Somebody else wants to leave out all 40. What do you propose for the figure of October?

Answer: Take the findings whose 30 days ended in October and count which of them were proved gone in time. The 12 new ones get their judgement in November. The older ones that are still open count as not in time in the month in which their 30 days ended.

3. A report says that the share of repaired findings rose from 60 to 85 per cent in one quarter. In the same quarter, the company stopped counting the systems of its partner firms. How do you find out if the work became better?

Answer: Calculate the new quarter once more in the old way, with the partner systems. If the result is near 60, the jump came from the counting. Show both numbers in the report and say what changed.

## Key terms

- **Cohort** — A group of things that started in the same period and are followed together, such as all findings first seen in May.
- **Gamed** — Of a metric: it got better although the work did not.
- **Guard number** — A second number that gets worse when somebody improves the first one by a trick.
- **Median** — The value in the middle of a sorted list: half of the values are smaller and half are larger.
- **Metric card** — A half page that fixes the name, the purpose, the way of counting, the source and the weak point of one metric.
- **Programme metric** — A number that is calculated in the same way every time, so that you can compare it and decide something.

## Summary

- People do what a number rewards. Before you publish a metric, ask what it rewards.
- A number can improve in five ways without better work: leave something out, move the finish line, do the easy work first, count in another way, look less.
- Write a card for each metric, and judge only findings that had their full time.
- Give each metric a guard number, and cut the total once where the damage would be greatest.
- **At work this week:** take one figure from your last report and write down how you could improve it by Friday without repairing anything. Then find the number that would show it.

## References

- *SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning*, section 3.6, National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *SP 800-55 Vol. 1, Measurement Guide for Information Security: Identifying and Selecting Measures* (December 2024), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/55/v1/final
