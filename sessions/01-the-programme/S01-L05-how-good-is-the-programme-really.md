# S01-L05 — How good is the programme, really?

## Overview

The CISO of Gulf Meridian Bank must tell the board, the group of directors who lead the bank, next week how good the bank's vulnerability programme is. The CISO asks Mariam Qasim for one honest page. Mariam can write what people believe, or what the evidence shows. This lesson teaches the second.

## Learning objectives

- **VG101-S01-O5** Assess a programme's maturity from evidence

## 1. "We are quite good at this"

Mariam asks three colleagues how the programme is doing.

- The scanning engineer: "Very good. We scan every week."
- The Server team: "Good. We patch every month."
- A service owner: "I think it is fine. I have not heard of any problem."

All three are honest. All three describe something true. And from the three answers together Mariam still cannot say whether one serious flaw, found last month, has been fixed.

Look at what each answer really tells her. The first describes an activity, not a result. The second describes a plan, not what happened to the servers that failed. The third describes silence. Silence can mean that everything works. It can also mean that nobody is looking.

The CISO does not need opinions with a number attached. The board paper, the short report that the directors read before their meeting, needs three things: what works and can be proven, what is weak, and what to improve first. The word for this is maturity.

**Maturity** is how reliably an organisation does a piece of work: whether it happens every time, for everybody, in the same way, and whether the organisation would notice if it stopped. Notice what is not in the definition. Maturity is not the number of tools. It is not the size of the team. A small company with one spreadsheet that is always correct is more mature than a large one with four tools that disagree.

A test of maturity that costs nothing is this question: **what happens when your best person is on holiday for a month?** If the work stops, you have a very good person. You do not have a mature programme.

## 2. Four levels

A **maturity model** is a scale that describes the steps from unreliable to reliable work. Several published models exist, with different numbers of levels. This course uses a small one of its own. It has four levels and no middle one, so you must decide whether the work is nearer to the bottom or to the top.

| Level | Name | How it looks | What you can prove |
|---|---|---|---|
| 1 | By chance | Work happens when somebody remembers, or after a scare | Almost nothing; people tell you about it |
| 2 | Repeated | Work happens on a rhythm. How well it goes depends on who does it, and its failures are not recorded | That it happens |
| 3 | Defined | A written rule names who, what and when. Records show that it is followed, including the times it failed | That it happens as agreed, and where it did not |
| 4 | Measured | Results are compared with a target, and somebody acts when they are poor | That it works, and that it gets better |

Two details make the scale useful.

**The step from 2 to 3 is about honesty.** At level 2 you know that a scan ran. At level 3 you also know which hosts it missed. Many teams get stuck here, because recording failures makes a report look worse. The programme did not become worse. It became visible.

**Level 4 needs an action.** A chart that nobody uses is decoration. Look for one example in which a poor result led to a change: a decision, a new date, more people, a different method. If there is no example, the area is at level 3 with a chart.

### Three teams, one task

The scale is easier to use after some practice. Take one task: checking that the scanner's account can still log in to the servers. Here is what three teams in three organisations tell you, and what they can show.

| Team | What you hear and see | Level, and why |
|---|---|---|
| A | "Sami usually checks it. He is very careful." Sami shows you nothing in writing | 1. It depends on one person, and nothing proves it |
| B | A calendar entry every Friday, ticked each week. No list of servers where the login failed | 2. The work repeats, but its failures are not recorded |
| C | A written rule, a list of failed logins for every week, and an owner for each failure. No target | 3. The work is defined, and you can see where it failed |

What would move team C to level 4? A target, such as "at least 98 of every 100 servers", and one example in which a poor week led to a change. The number 98 is only an illustration. The team must choose its own and be able to explain it.

Notice that team A may do the best work of the three. Sami may never miss a server. The level does not judge his skill. It says what the organisation can rely on when he is away, and what it can prove to somebody who has never met him.

### Assess the parts, not the average

Do not give one level to the whole programme. A single number hides everything that you want to know. Assess the parts separately. The six stages from the second lesson give you a ready list: Know, Find, Check, Decide, Fix, Prove. Add one more line, Report, because the assessment itself depends on it.

Do not calculate an average either. If Find is at 4 and Prove is at 1, the average is 2.5. That sounds acceptable. In reality the organisation finds everything and does not know whether any of it was fixed. Stages depend on each other, so the weakest stage limits the whole.

## 3. Evidence: four strengths

An assessment is only as good as its evidence. When somebody tells you something, ask yourself which of these four you are holding.

| Strength | Kind | Example | What it proves |
|---|---|---|---|
| Weakest | A statement | "We always check after patching" | That somebody believes it |
| Weak | A document | A procedure that says "check after patching" | That somebody intended it |
| Strong | A record | Ten tickets, each with the version and last start time read after the change | That it was done, those ten times |
| Strongest | A result that you test yourself | You choose a closed ticket and read the version from the host today | That it is true now |

The danger is in the second row. A document looks official. It has a logo and a version number. It proves only that somebody wrote it. In an assessment, a document tells you *what to look for*. A record tells you *what you found*.

**Choose the records yourself.** If you ask a team for "some good examples", you will get good examples. Ask for the complete list, and choose from it. Taking a few items to learn about the whole is called **sampling**. For an honest small sample:

1. Get the full list for a period, for example all tickets closed in November.
2. Choose without looking at the content. Take every tenth ticket, or let the spreadsheet pick numbers at random.
3. Write down the questions before you open the first one.
4. Count a missing record as "no". Do not go and ask somebody to remember.

Suppose that you choose ten closed tickets and ask three questions:

| Question | Yes | No |
|---|---|---|
| Is there a named team? | 9 | 1 |
| Is there a due date? | 4 | 6 |
| Is there evidence, read after the change, that the flaw is gone? | 3 | 7 |

Ten tickets do not prove a percentage for the whole year. Do not write "30 per cent of our fixes are verified". Write "in a sample of 10, 3 had evidence of verification". But the sample is already strong enough for a decision. If verification were a working habit, you would not see seven gaps in ten. You do not need 500 tickets to know that a rule is not being followed.

**Ask for the failure.** This is the best single question in an assessment: *"Show me the last time this went wrong, and what you did."* A mature team has an answer within minutes, with a record. A less mature team says: "It never goes wrong." In work with hundreds of computers, that sentence is a warning. Ask how the team would know.

## 4. Traps in reading evidence

You will meet these four. In each one, a true fact is used for a claim that it does not support.

- **A falling count.** "We had 9,000 findings, and now we have 6,000." Perhaps 3,000 were fixed. Perhaps a server group was removed from the scan. Perhaps the scanner lost its password. A count can fall for good and bad reasons. NIST says in its patching guide that simple counts of vulnerabilities and of the percentage patched "are not actionable": they do not tell you what to do.
- **The new tool.** "We bought a new platform, so we are more mature." The tool shows what the organisation *could* do. Look at the records from the last month to see what it *does*.
- **One good month.** Before an audit, teams work hard and everything is closed. Look at the three months before that.
- **The famous case.** Everybody remembers one emergency that went very well. Emergencies get attention. The ordinary Tuesday shows the real level.

Notice that no trap needs a dishonest person. Most people who fall into them believe what they say. So be friendly when you assess. You are testing the evidence, not the person. The moment people think that a low level will hurt them, they stop showing you the failures, and you lose your best source.

## 5. From levels to a next step

A list of levels is not the goal. The goal is a decision: what do we improve first? Three rules help.

**Rule 1: raise the stage that limits the others.** If findings go out with no due date, faster scanning only creates a longer list. If nobody verifies fixes, faster patching only creates more "installed" messages. Look for the stage whose weakness makes the next stage's work worthless.

**Rule 2: move one level at a time.** You cannot measure work that nobody has defined. If verification is at level 1, do not begin with a dashboard. Begin with one written rule: who checks, when, and what they record. After three months you have records. Then you can set a target.

**Rule 3: not everything must reach level 4.** Each level costs time. For a stage that protects the bank's most important systems, level 4 may be right. For a small network of training computers, level 2 may be enough. Choose the target on purpose and write down why. "We stay at 2 here, and we accept it" is a respectable decision when somebody with authority takes it.

A useful result in an assessment has four lines. The numbers here are practice numbers, not results from the bank:

```text
Stage:     Prove
Level:     1, By chance
Evidence:  Sample of 10 tickets closed in November. 3 had a version and
           a last start time read after the change. 7 had none.
Next step: Verification by Security engineering within 2 working days of
           each change, recorded in the ticket. Review after 3 months.
```

It names the evidence, so the reader can check you. It proposes one step, not ten. And somebody can take that step next Monday.

**Say what you did not see.** Every honest assessment has a line that begins "Not assessed". Perhaps the cloud team was away. Perhaps you had no access to the records of a supplier. Write it. If you leave it out, the reader will assume that you looked and found everything in order. You know this problem already from the second lesson: "not looked at" and "no findings" must never look the same.

## Worked example

Mariam starts with one stage, *Find*, and one with a different result, *Decide*. The facts about the bank are those of 31 December 2026.

### Finding

The scanning engineer writes in the first draft: "Find: level 4. We scan every week, and we have reports for every scan." The CISO would like to copy this sentence into the board paper. It is a claim. Nobody has checked it yet.

### Evidence

- The scan schedule exists, and the job list shows that the scans start on schedule. This is a record. It is strong evidence that the work is repeated.
- No report gives a coverage figure. **Coverage** is the share of the hosts that a scan or a list should include that it really does include. The bank does not know this share.
- For *Decide*, Mariam looks at the tickets. They name the flaw and the team. They carry no due date.
- The monthly report counts findings. It says nothing about time, or about what was missed.
- **Not confirmed:** whether every scan could log in to the hosts that it reached. Nobody has collected that figure, so Mariam does not guess.

### Decision

*Find* is at **level 2, Repeated**. The scans really happen, and the team deserves credit for it. Level 3 needs records of the failures too, and there are none. Level 4 needs a result compared with a target. Without a coverage figure there is no result to compare.

*Decide* is also at **level 2**. Tickets are opened as a habit, with a team. Without a due date nobody can say whether a fix is late, so the decision is not complete.

Which one first? A due date costs little, and every later figure depends on it. Coverage takes longer, because the bank must first agree on the list of hosts. Mariam proposes to begin both now, and to promise the board a result for the due dates first.

### Action

- From Monday 4 January 2027, Security engineering puts a due date in every new ticket. The rule for choosing the date is written down and approved before that day.
- Security engineering collects the hosts that each scan missed, starting with the January scans. Session 02 and Session 03 of this course show how.
- Mariam tells the scanning engineer about the new level herself, before he reads it in the paper. She explains that the level describes the records, not his work.
- If the due dates cause problems for the teams in the first month, the old tickets stay as they are and only new ones follow the rule.

### Check

At the end of March, Mariam draws a sample of 20 tickets from the full list of tickets opened since 4 January. *Decide* moves to level 3 if the written rule exists, the tickets carry a due date, and the late ones are visible as late. If five or more of the 20 have no date, the level stays at 2. With one to four, she finds the reason for each before she decides. The limit of five is her choice for this check, not a general rule.

That check is still to come. The board paper goes out next week, so it says only what can be proven today: "The bank scans on a fixed schedule. It cannot yet show how much of its estate the scans reach. We will report that figure from the second quarter." (The **estate** is all the hosts and services that an organisation runs.) It is less comfortable than "level 4". It is also a sentence that the CISO can defend when a board member asks: "How do you know?"

## Knowledge check

1. A team shows you a well-written procedure for checking fixes. Which level does this document prove?

Answer: None by itself. A document shows intention. Records of finished work, chosen by you, show whether the procedure is followed. If they show that it is followed, and where it failed, the work is at level 3.

2. The number of open findings falls by half in one month. Name two explanations that are not good news.

Answer: For example, some hosts were removed from the scan, the scanner could no longer log in to many of them, or findings were closed without a check. Ask what was scanned in both months before you compare the counts.

3. A manager wants one maturity number for the whole programme. Find is at 4, Fix is at 3 and Prove is at 1. Why is the average misleading?

Answer: The average is about 2.7 and suggests a programme in the middle. But nobody can prove that the fixes worked, so the value of the other two stages is uncertain. Report the stages separately and name the weakest.

## Key terms

- **Coverage** — The share of the hosts that a scan or a list should include that it really does include.
- **Estate** — All the hosts and services that an organisation runs.
- **Maturity** — How reliably an organisation does a piece of work: every time, for everybody, in the same way, and with a way to notice when it stops.
- **Maturity model** — A scale that describes the steps from unreliable to reliable work; this course uses By chance, Repeated, Defined and Measured.
- **Sampling** — Taking a few items from a full list, without choosing them by their content, to learn about the whole.

## Summary

- Maturity is about reliability, not about tools or team size.
- This course uses four levels: By chance, Repeated, Defined, Measured. Assess each stage separately, and never average.
- A statement shows belief. A document shows intention. A record shows that it was done. A test of your own shows that it is true now.
- Improve the stage that limits the others, one level at a time, and write down what you did not assess.
- **At work this week:** choose ten closed tickets from a full list. Count how many contain evidence, read after the change, that the problem is gone.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology, section 3.6 for metrics: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf

The four levels and the four strengths of evidence in this lesson were written for this course. They are not a published standard.
