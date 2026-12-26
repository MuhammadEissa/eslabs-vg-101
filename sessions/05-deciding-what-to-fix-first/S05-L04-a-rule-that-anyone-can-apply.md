# S05-L04 — A rule that anyone can apply

## Overview

Two careful people order the same findings and get two orders. A written rule ends the discussion, but only if it is short, covers the unknown cases and gives an amount of work that the teams can finish. In this lesson you build the bank's rule, and then you try to break it.

## Learning objectives

- **VG101-S05-O4** Build a decision rule or tree and test it on real workload

## 1. Two people, two orders

It is Tuesday at 11:00. At 14:00 Mariam Qasim must show the leads of the patching teams how the bank orders its findings. She gave the same five findings to two experienced colleagues and asked for an order. The findings are invented.

| Finding | Score, v3.1 | EPSS | On the KEV list | Host |
|---|---|---|---|---|
| A | 9.8 | 0.03 | no | Internal, Medium |
| B | 6.1 | 0.02 | **yes** | Internet-facing, High |
| C | 7.5 | 0.01 | no | Internet-facing, High |
| D | 8.1 | 0.35 | no | Internal, Medium |
| E | 9.1 | 0.06 | no | Internal, Critical |

- The first colleague wrote: A, E, D, C, B.
- The second wrote: B, C, E, D, A.

Finding A is first in one list and last in the other. Both colleagues can defend what they did. The first followed the score. The second thought about attackers and hosts. If the bank asks a third person, it gets a third list.

With five findings, Mariam can discuss each one. With 600 she cannot. And when a team asks "why is my work first?", the answer "because Mariam thinks so" is not good enough. She needs a **decision rule**: a short written text that turns the facts of a finding into a class, so that two people with the same facts get the same class.

## 2. Four ways to write a rule

### One number

"Sort by CVSS score." This is easy, and you know the problem. It answers one question and hides four. In the table above it puts finding B last, although attackers use the flaw and anybody on the internet can reach the host.

### Points

"On the KEV list gives 3 points, internet-facing 3, High or Critical score 2, Critical host 2. Add them." This looks fair, because everything counts. Try it:

- A flaw on the KEV list, with a score below 7.0, on an internal, Medium host: 3 points.
- A flaw with a high score that nobody is known to use, on an internal, Critical host: 2 + 2 = 4 points.

The second one wins. Is that what you want? Perhaps, and perhaps not. The points made the decision, and nobody noticed it. Nobody can explain in a meeting why "internet" is worth 3 and not 4. Points hide decisions inside additions.

### A decision table

A **decision table** lists the possible answers and gives a result for each combination. The US agency CISA does this in its directive BOD 26-04, which you met in Session 01. It asks four questions about each flaw on each system, and each has two answers:

1. Is the system exposed to the public?
2. Is the flaw on the KEV list?
3. Can an attacker automate the whole attack?
4. Would the attacker get partial or total control?

Two times two times two times two gives 16 rows. The first row, "yes" to the first three with total control, says 3 days and a check for signs of a break-in. The last row, "no" to the first three with partial control, says that the fix can come with the next system upgrade. Between them stand 3, 14 and 60 days. Every combination has an answer, and nobody adds anything.

The directive binds US federal civilian agencies only. For the bank it is an example of a clear method.

### A decision tree

A **decision tree** asks the same kind of questions, but one after the other. Each answer sends you to the next question or to a result. The best-known example is **SSVC**, Stakeholder-Specific Vulnerability Categorization, made at Carnegie Mellon University together with CISA. "Stakeholder-specific" means that a maker of software and a user of software need different trees.

CISA's own tree looks at five things: whether the flaw is being exploited, the technical impact, whether an attack can be automated, how much the system matters for the organisation's mission, and the effect on public well-being. It has four results: **Track**, **Track\***, **Attend** and **Act**. They are not numbers. They are words that say how much attention the flaw needs, from the least to the most. CISA also publishes its answers to three of the questions for many CVEs, so you do not have to find them yourself.

A table and a tree can hold the same rule. A table is easy to check, because you see that no row is missing. A tree is easy to use, because you stop as soon as you have a result.

## 3. The bank's rule

Mariam's rule must work in a spreadsheet, fit on one page and be explained in five minutes. It uses the facts from the first three lessons. Here it is.

**Step 1: start.** Read this small table from the top, and stop at the first line that fits.

| If the flaw… | on an internet-facing host | on an internal host |
|---|---|---|
| is on the KEV list | **P1** | **P2** |
| has a High or Critical score, or has no score or no EPSS value | **P2** | **P3** |
| is anything else | **P4** | **P4** |

**Step 2: raise.** Move the finding up by one class, once, if the EPSS value is 0.10 or more, **or** if the host is rated Critical or not rated at all. A raise never makes a P1.

**Step 3: control.** If a control stands on the path to the flaw, cancel the raise. The control never lowers the class of step 1. Only the web application firewall and the jump servers count.

**Step 4: score.** Use v4.0 if there is one, otherwise v3.1, and only to see whether the rating is High or Critical.

**Step 5: order inside a class.** Use the next line only when the lines before it are equal:

1. on the KEV list first;
2. then internet-facing;
3. then by EPSS: 0.10 or more first, then an unknown value, then the values below 0.10; the higher number first in each group;
4. then the fix with fewer hours;
5. then the lower fix number.

The class then gives the days: P1 is 3, P2 is 14, P3 is 30 and P4 is 90 calendar days.

If you took CS 102: its Session 6 lab used another rule for this bank, with other classes and days. In this course, only the rule on this page counts.

Read it again and look for decisions. There are many, and each has a reason:

- *Why does only step 1 make a P1?* P1 means nights and weekends. If a high EPSS value on an important host could make a P1, there would be too many. The bank keeps P1 for flaws that are being used where strangers can reach them. The CISO can also declare an emergency (Session 09).
- *Why "once"?* A Critical host with a high EPSS value would otherwise jump two classes. Then the class would depend on how many reasons you can find.
- *Why does "no score" stand beside "High"?* Because nobody has rated the flaw yet. The finding waits in a class where somebody will look at it within 30 days.
- *Why do unknown EPSS values stand in the middle?* A likely attack comes first, because we know something. Then comes the unknown value, because nobody can say that it is low. A problem without a CVE ID, such as an old operating system, can never get an EPSS value. If it stood before all others, it would push back flaws that are very likely to be attacked.
- *Why "on the KEV list" and not "known to be exploited"?* Because everybody can check a list. If only the maker reports attacks, a named person reads the report and may move the finding by hand.

The rule also **simplifies** two things, and the bank knows it:

- Step 1 looks at the exposure of the *host*. It does not ask whether a stranger can reach this one flaw. A flaw that needs a signed-in user on a public web server is treated as internet-facing.
- Step 3 looks only at the *path*. It does not ask whether the web application firewall really stops this attack. Lesson S05-L03 gave you three questions for a control, and the rule asks one.

More questions would make the rule more exact, and also slower and harder to check. If a simplification gives a wrong result in an important case, a person corrects the case by hand.

Apply the rule to Mariam's five findings. Do it on paper before you read the table.

| Finding | Start | Raise? | Control? | Class |
|---|---|---|---|---|
| A | P3 (High or more, internal) | No: 0.03, Medium host | – | **P3** |
| B | P1 (KEV list, internet) | – | – | **P1** |
| C | P2 (High, internet) | No: 0.01, High host | – | **P2** |
| D | P3 | Yes: EPSS 0.35 | None on the path | **P2** |
| E | P3 | Yes: Critical host | None on the path | **P2** |

Inside P2, nothing is on the KEV list. C is internet-facing and comes first. Then D has the higher EPSS value, and E follows. The order is **B, C, D, E, A**. Neither colleague had exactly this list. From now on, both will have it.

## 4. Test it on real work

A rule can be logical and useless. If it puts 400 findings into P1, nothing is urgent any more. So before you publish a rule, let it run over a real list and look at three things: **the sizes of the classes, the hours, and the surprises.**

Here is a small list to test with. The first five findings are A to E. Seven more are below. All are invented. No control stands on any path except for finding F, which is reached through remote administration behind the jump servers.

| Finding | Score | EPSS | KEV | Host | Class by the rule |
|---|---|---|---|---|---|
| F | 7.2 | 0.004 | no | Internal, Critical | P3: raise cancelled by the control |
| G | 5.3 | 0.02 | no | Internal, Critical | P3: raised from P4 |
| H | 4.3 | 0.02 | no | Internal, Low | P4 |
| J | none | none | no | Internal, High | P3: no score |
| K | 8.8 | 0.008 | yes | Internal, Medium | P2: on the KEV list |
| L | 6.5 | 0.15 | no | Internal, Medium | P3: raised from P4 |
| M | 3.7 | 0.012 | no | Internal, High | P4 |

**The sizes.** Count all twelve: P1 has 1 (B), P2 has 4 (C, D, E, K), P3 has 5 (A, F, G, J, L) and P4 has 2 (H, M). The top is small, and this is a good sign.

**The hours.** Suppose that each finding needs its own fix of 5 hours, and that the team has 30 hours in the next two weeks. P1 and P2 together are 5 findings, so 25 hours. They fit. There are 5 hours left for one P3 finding, and step 5 says which one: L, because its EPSS value is the only one of 0.10 or more. J, with its unknown value, would be next.

If P1 and P2 did not fit, the rule would promise 14 days for work that cannot be done in 14 days. Then you must change something: the rule, the hours or the promise. It is much better to learn this in a test than in a report to the board.

**The surprises.** Take the findings whose place would make somebody angry, and ask whether the rule is wrong or the person. Finding A has the highest score of all, 9.8, and it is only P3. Can you defend this? Yes: it is on an internal host of medium importance, nobody is known to use it, and an attack is not likely. It still gets 30 days. If you cannot defend a result, the rule needs work.

### Change one thing, and look again

What happens if somebody asks for a stricter rule, with the EPSS line at 0.01 in place of 0.10? Now A (0.03), H (0.02) and M (0.012) also get a raise. C (0.01) also has a reason, but it is P2 already, and a raise never makes a P1.

| | P1 | P2 | P3 | P4 | Hours for P1 and P2 |
|---|---|---|---|---|---|
| Line at 0.10 | 1 | 4 | 5 | 2 | 25 |
| Line at 0.01 | 1 | 5 | 6 | 0 | 30 |

P1 and P2 now need all 30 hours, and P4 is empty. The new rule sounds safer. In fact it uses the word "likely" for flaws with a chance of one in a hundred, and the team has no hours left for anything unexpected. With 600 findings, the effect would be much larger.

This is the right way to discuss a rule: **change one thing, run it again and compare the classes and the hours.** Arguments about "strict" and "relaxed" then become arguments about numbers.

## 5. How rules fail

You will meet these five failures more often than a wrong threshold.

1. **A case without an answer.** The rule says "High goes first" and does not say what happens to a finding without a score. Somebody decides silently, and usually the row disappears.
2. **A question that nobody can answer.** "Is the flaw attractive to attackers?" sounds clever. Two people will give two answers. Ask only for facts that stand in a list.
3. **Too many exceptions.** Each angry meeting adds a line: "except on Fridays, except for treasury". After a year nobody can apply the rule. If a case is really special, write an exception for the case and leave the rule alone.
4. **No tie-break.** Two hundred findings are P2. Which one is first? If the rule is silent, the team that complains most goes first.
5. **It never changes, or it changes every week.** Look at it on fixed dates, for example every quarter, with the results of the last plans on the table. Do not change it in the middle of a plan because somebody does not like the result.

There is one more temptation. Someone changes the *facts* until the rule gives the answer that he wants: the host becomes "Medium" on the day the finding arrives. Protect yourself with dates. A new rating counts from the day on which the service owner signs it, and the old one stays visible.

### When a person should overrule

A rule cannot know everything. The security team may hear that a certain group attacks banks this week with a flaw that is P3. Then a named person may move the finding by hand. By hand it can reach P2 at most. Only step 1 of the rule or a declared emergency (Session 09) makes a P1. The bank asks for three things: the name, the reason and the date. These cases are also useful. If the same reason appears three times, a question is missing in the rule.

## Case

Al Noor Health is a fictional hospital group in Abu Dhabi. It has no rule yet. On Monday 25 January 2027 Bilal Anwar, who leads clinical engineering, sends a draft to Maha Idris, the IT operations manager:

> Sort all findings by CVSS score, highest first. Work down the list. Findings without a score are not security findings: remove them from the list.

This week there is time for two fixes. These are five of the open findings. They are invented.

| Finding | Host | Score, v3.1 | EPSS | KEV | Exposure | Host rated |
|---|---|---|---|---|---|---|
| 1 | anh-srv-020, a clinical server | 9.8 | 0.01 | no | internal | High |
| 2 | anh-vpn-01, remote access for staff | 6.4 | 0.22 | yes | internet | High |
| 3 | anh-pha-02, dispenses medicines; support for its Windows version ended on 12 January | none | none | no | internal | Critical |
| 4 | anh-wks-adm-004, an office computer | 8.1 | 0.003 | no | internal | Medium |
| 5 | anh-dc-03, checks staff sign-ins | 7.4 | 0.04 | no | internal | Critical |

1. Which two findings does Bilal's draft choose? Which finding does it lose completely?
2. Order the five with the bank's rule from section 3. Show the class of each one. No control stands on any path.
3. Maha wants the hospital's own rule. Name two things in the bank's rule that she must decide again for a hospital, and why.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The draft.** By score, it chooses finding 1 (9.8) and finding 4 (8.1). It loses finding 3 completely, because an old Windows version has no score. It also puts finding 2 last of the four that remain. It is on the KEV list, and anybody on the internet can reach the host.

**2. The order.** Finding 2 is on the KEV list and internet-facing: P1. Finding 3 has no score and is internal, so it starts at P3; the host is Critical, so it moves to P2. Finding 5 is High and internal, so it starts at P3 and moves to P2 for the same reason. Findings 1 and 4 are High or Critical and internal, with no reason to raise: P3. Inside P2, finding 3 comes first: its EPSS value is unknown, and the value of finding 5 is below 0.10. Inside P3, finding 1 has the higher EPSS value. The order is **2, 3, 5, 1, 4**. This week: 2 and 3. Finding 3 cannot be closed by an update, so "fix" means to replace the system or to protect it while the replacement is prepared, together with its supplier.

**3. Decide again.** Many answers are good. *The EPSS line of 0.10 and the days* were chosen for the bank's hours, and the hospital has far fewer people. *Which controls count* is different, because the hospital has other controls and must prove their path. *The importance of a host* must include the safety of patients, and the person to ask is a ward or pharmacy manager. An answer that only says "the hospital is different" is not enough: say which line of the rule changes.

## Knowledge check

1. A rule says: "Findings with a high business impact go first." Two teams apply it and get different results. Which failure is this, and how do you repair it?

Answer: The question cannot be answered from a list, so each team answers from its own feeling. Replace it with a fact that stands in the inventory, for example the rating of the host that the service owner signed.

2. Your new rule puts 45 per cent of all findings into the top class. The teams can finish 10 per cent in the time that this class allows. What do you do?

Answer: Do not publish it. Change one thing, for example a limit, run the rule over the same list again and compare the classes and the hours. If the class cannot become smaller without losing real risks, show management the gap in hours.

3. Why does a good rule need a tie-break?

Answer: Because many findings get the same class. Without a written order inside the class, something else decides: which team complains most, or the order in which the rows happen to stand in the file.

## Key terms

- **Class** — In this course, one of the four groups P1 to P4 that say how soon a finding must be fixed.
- **Decision rule** — A short written text that turns the facts of a finding into a class, so that two people with the same facts get the same class.
- **Decision table** — A list of all combinations of answers, with one result for each.
- **Decision tree** — A set of questions asked one after the other; each answer leads to the next question or to a result.
- **Raise** — In the bank's rule, to move a finding up by one class because an attack is likely or the host is Critical or not rated.
- **SSVC** — Stakeholder-Specific Vulnerability Categorization: a method that uses decision trees; CISA's tree has the results Track, Track*, Attend and Act.
- **Tie-break** — The written order for findings that have the same class.
- **Workload** — The amount of work that a list of findings makes for the teams, in hours.

## Summary

- A rule is good when two people with the same facts get the same class.
- One number and points hide decisions. Tables and trees show them.
- The bank's rule has five steps: start, raise, control, score, order. It says what to do when something is unknown.
- Test a rule on a real list: the sizes of the classes, the hours and the surprises. Then change one thing and look again.
- **At work this week:** take five findings and ask two colleagues to order them alone. Where their orders differ, you have found the first line of your rule.

## References

- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- *Stakeholder-Specific Vulnerability Categorization (SSVC)*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/resources-tools/resources/stakeholder-specific-vulnerability-categorization-ssvc
- *Using EPSS*, FIRST: https://www.first.org/epss/using-epss
