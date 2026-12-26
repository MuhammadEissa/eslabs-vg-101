# S10-L03 — Evidence for an auditor

## Overview

The data of your daily work is also your best evidence. In this lesson you learn to turn it into an answer that an auditor can check: what you claim, for which systems and which time, where the proof is, and what it does not show.

## Learning objectives

- **VG101-S10-O3** Show compliance evidence from the same data

## 1. Three attachments, one question

It is Tuesday 4 May 2027 at a company that prints school books. The internal auditor has written: "Please show me that you scanned your internal systems for vulnerabilities in the first quarter."

You have three things on your desk, and ten minutes before you go on holiday. Which one do you send?

1. The **security policy**, 12 pages, signed by the director. It says: "All systems are scanned every month."
2. A **screenshot** of the scanner from this morning. It shows a green line and the words "Last scan: completed".
3. An **export** of the scan log: 645 rows, one for each computer and month, with the date, and with "reached" or "not reached".

Most people send the policy, because it looks official. But it shows only what the company *wants*. The screenshot shows that one scan ended, some day in April or May. It says nothing about the first quarter, and nothing about the number of computers.

The export is the least beautiful of the three. It is the only one from which the auditor can count: so many computers in January, February and March, reached or not. If it also shows that 25 computers were never reached, it is still the best answer. You know these 25 before the auditor does.

You know from Session 01 that evidence has different strengths, and that a record made by a machine is usually stronger than a sentence. Now we take the next step. How do you build an *answer* from it?

## 2. Four parts of an answer

An auditor's question looks like one question. It has four parts. An answer that misses one of them comes back.

| Part | Question | In the example |
|---|---|---|
| **Claim** | What exactly do we say is true? | "We scanned the internal computers at least once in the first quarter" |
| **Scope** | For which systems and for which time? | All 215 computers in use on 31 March. 1 January to 31 March 2027 |
| **Proof** | What shows it, and how can you count it again? | Scan log, export of 2 April. Column "reached" = yes, at least one row for each computer: 190 of 215 |
| **Limit** | What does this proof not show? | 25 computers were not reached. The log does not say if the login worked |

And then **your own word**: "shown in part". Three words are enough: *shown*, *shown in part*, *not shown*. Decide yourself, and do not leave it to the auditor. Your word tells the reader that you have looked at your own evidence.

The two parts that people forget are the scope and the limit.

### The scope: which systems, which time?

The **scope** is what a rule covers: the hosts, people or cases. In an answer to an auditor, the period belongs to it as well.

The rule says "all internal systems". Your list has 215 rows. Is the list complete? The auditor will not ask the scanner. The auditor will ask for *another* list, for example from the purchasing department, and compare. So do it first.

Then the time. This mistake happens every year. A company has a perfect file from March. The question was about January to March. A file that holds only the **last** scan of each computer proves March and is silent about January and February. Perhaps the scans ran. You cannot show it. Then the honest word is "shown for March".

You cannot create evidence for a past month. But you can start to keep it today. Save an export on the last day of each month, under a name with the date, in a folder in which nobody can change files. This costs five minutes. In one year it is worth days.

### The limit: say it before others do

Every proof has a hole. A closed ticket does not show that the flaw is gone. "Installed" does not show that the new version runs. A scan without a login does not see most missing updates. You have learned all of this. An auditor who knows the work knows it too.

Write the limit as a fact and not as an apology. "Unfortunately we could not yet" tells the reader how you feel. "25 of 215 computers were not reached. 14 of them were switched off, and for 11 we do not know the reason" tells the reader what is true. If you have started to look for the reason, say who does it. Nothing more is needed.

If you name the limit yourself, something useful happens. The conversation changes from "Is this true?" to "What will you do about it?" A gap that the company found itself is a sign that the control works. The same gap, found by the auditor, is a sign that it does not.

## 3. The sample: from the list to the reality and back

An auditor rarely checks everything. The usual way is a sample, a few items from the full list. Imagine that the auditor of the printing company takes three findings from your list of 300 and asks: "Show me the way of each one."

For each finding, you should be able to show five dates in a few minutes: seen, decided, repaired, proved, closed. Try it before the audit. If you need two hours for one finding, the process does not leave a trace.

| | Finding 17 | Finding 122 | Finding 240 |
|---|---|---|---|
| First seen | 11 January | 3 February | 15 February |
| Decision | Class and team on 12 January | No record | Class and team on 16 February |
| Repaired | 20 January | 1 March | – |
| Proved | Scan 22 January | "Done, Peter" | – |
| Closed | 22 January | 1 March | Exception until 30 June, signed by the owner |

Finding 17 is good. Finding 240 is good as well: it is not repaired, but a named person has decided this, with an end date. Finding 122 is the problem, although it is repaired. Nobody can show the decision or the result.

The sample can go in **two directions**, and each finds another mistake.

- **From the list to the reality.** Take a line from the list and look at the computer. Is it true? This finds things that are written but not done.
- **From the reality to the list.** Go into an office, look at any computer, and search for it in the list. This finds things that are missing. A list can be right in every line and still forget a whole floor.

Companies usually practise the first direction only. If you have half an hour, use it for the second.

### A machine does not make it true

One warning about records that a tool makes. A finding that is missing in the new scan is often counted as repaired. The specification of the CIS Controls says this openly. It works with the assumption that "Asset-vulnerability combinations not found in the most recent scan are indicative of remediation of that vulnerability on that asset." In plain words: if the flaw is not found any more, we take it as repaired.

For a calculation this is a reasonable start. But it is an assumption, and an assumption must be written into the limits. It is true only if the new scan looked at the same computer in the same way. You know from Sessions 03 and 04 how many other reasons there are for an empty line.

## 4. One set of data for several rules

Companies often have to answer to several texts at once: a standard, a customer, a law, their own policy. Many people then collect evidence several times. This is not necessary. The texts ask about the same work, in other words and with other times.

First sort them. This saves you from bad promises.

| Text | What it is | For whom |
|---|---|---|
| **CIS Controls**, version 8.1 | Advice, written as a list of actions. Control 7 is about vulnerability management | Everybody who chooses it |
| **PCI DSS**, version 4.0.1 | Rules for companies that store, process or pass on payment card data | Those companies, by contract |
| **ISO/IEC 27001** | A standard for managing information security, which an outside body can certify. It has a control on technical vulnerabilities | Companies that choose it |
| **BOD 26-04** of CISA | An order for US federal civilian agencies | Only these agencies. For others it is an example |
| **Your own policy** | A promise by your own management | You. Auditors like to start here |

The last line is the one that hurts most often. Nobody forced the printing company to write "every month". If its policy says monthly and its scans run quarterly, the finding of the audit is not that quarterly is too slow. It is that the company does not do what it says. There are two honest repairs: scan monthly, or change the sentence.

Control 7 of the CIS Controls has seven actions, which are called **safeguards**. In short words, with their rhythms:

| Safeguard | Asks for | Rhythm in the text |
|---|---|---|
| 7.1 | A written process for vulnerability management | Look at it again every year, and after large changes |
| 7.2 | A written strategy for repairs, based on risk | Review monthly or more often |
| 7.3 | Updates of operating systems by a tool | Monthly or more often |
| 7.4 | Updates of applications by a tool | Monthly or more often |
| 7.5 | Scans of internal systems, with and without a login | Quarterly or more often |
| 7.6 | Scans of the systems that the internet can reach | Monthly or more often |
| 7.7 | Repair of the flaws that were found | Monthly or more often |

Now put your files beside the questions. We call this an **evidence map**. The printing company needs four files for all seven lines:

| File, saved on the last day of the month | Answers |
|---|---|
| Process document, with the date of the last review | 7.1, 7.2, own policy |
| Export of the update tool, with "in use" and not only "installed" | 7.3, 7.4 |
| Scan log, with "reached" and "login worked" as two columns | 7.5, 7.6 |
| List of findings, with first seen, proof, exception | 7.7, and the sample |

The same four files also help with the scans that PCI DSS asks for, if the company handles cards. One example: it wants passing external scans by an approved scanning company, an **ASV**, at least once every three months. Look at the difference. An own scan of the internet servers can satisfy CIS 7.6, and it does not satisfy this rule, because here it matters *who* scans. So write into the map not only the file, but also who made it.

Do not write "we are compliant with everything" at the end. Write, for each line, the claim, the proof, the limit and your word. **Compliance** means that you do what a rule asks. It does not mean that nobody can attack you. A company can pass every line and have one open door that no line asks about. The opposite also happens: a safe company that cannot prove anything.

## 5. Give it over safely

The evidence is a list of your weak places, with names. An attacker would pay for it. So think about the way as well.

- Send counts and the description by e-mail, and the raw files only by the way that your company has for secret documents. Or let the auditor look at them on your screen.
- Give only the columns that the question needs. The auditor of the scans does not need the names of the users.
- Never give an auditor an account with more rights than reading.
- Write down what you gave, to whom and when. That is evidence too.
- Do not repair the file before you hand it over. If you find a mistake in it, keep the original, and add a note with your name and the date. A list that was "cleaned" for the audit is worth nothing any more, and it can cost you your job.

And one point about people. Under pressure, somebody will ask you to "find" a document from February. A document that was written in May must carry the date of May. You can say: "We did this in February, and we have no record. This page was written on 4 May, from memory." That is weak evidence, and it is honest. The other way is a forgery.

## Worked example

The company and its numbers are invented.

### Finding

On Wednesday 5 May 2027 the auditor of the printing company asks: "Show me that a tool updates your operating systems at least once a month. I look at January to March." The policy of the company promises the same.

### Evidence

- The update tool looks after 180 of the 215 computers.
- The other 35 control printing machines. The makers of the machines update them at their visits.
- Exports exist for 31 January and 31 March. Nobody saved February.
- In the export of 31 March, 171 of 180 computers use the March update. 9 have it installed and were not restarted.
- **Not confirmed:** the state of the 35 machine computers. The makers send a bill, and it does not name a version.

### Decision

The IT lead could write "171 of 180, 95 per cent". It is correct, and it hides three things: the 35 computers, the missing month and the policy, which says "all". She decides to answer for all 215 and to use the word "shown in part".

### Action

> **Claim.** A tool updates the operating systems of our computers every month.
> **Scope.** 215 computers in use on 31 March 2027. January to March.
> **Proof.** Exports of the update tool of 31 January and 31 March, columns "installed on" and "last restart". On 31 March, 171 of 215 computers used the update of March.
> **Limit.** 9 computers had not been restarted. 35 computers of printing machines are not in the tool, and we have no version for them. There is no export for February.
> **Our word:** shown in part, for January and March. For the 35 computers: not shown. Our policy promises more than we do.

### Check

The auditor counts the 171 again from the export and gets the same number. She takes two of the 35 machine computers as a sample and finds what the answer says: no record. The audit report names the gap, and in the next line it says that the company found it itself. The IT lead now has what she needs for the makers of the machines: a written question from outside. And since May a small job saves the export on the last evening of each month.

## Knowledge check

1. A colleague wants to prove quarterly scans for the last quarter. She has a list that shows the date of the *latest* scan of each computer, exported today. What does the list prove, and what does it not prove?

Answer: It proves that each computer was scanned on its latest date. If this date lies after the quarter, the list says nothing about the quarter. It does not show earlier scans, and it does not show computers that are missing from the list.

2. The auditor takes a printer that stands in the corridor and asks for its line in your list of systems. Why does she not choose a line from the list?

Answer: She wants to find what is missing. A sample from the list can only show if the written lines are true. A sample from the building shows if something exists without a line.

3. Your policy says "monthly", and an outside standard says "quarterly". You scan quarterly. Your boss says that the auditor will be satisfied. Is he right?

Answer: Not for the policy. Against the standard the rhythm is right, but the company does not do what it has promised itself. Either scan monthly or change the policy by the normal way, and tell the auditor which one you chose.

## Key terms

- **ASV** — Approved Scanning Vendor: a company that the PCI council has approved to run external scans for payment card security.
- **Claim** — The exact sentence that an answer to an auditor says is true.
- **Compliance** — Doing what a rule, a standard or a contract asks for.
- **Evidence map** — A table that shows which file answers which questions of which rules.
- **Limit** — In an answer to an auditor: what the proof does not show.
- **Safeguard** — In the CIS Controls, one action with a number, such as 7.5.
- **Scope** — The hosts, people or cases that a rule covers.

## Summary

- An answer to an auditor has a claim, a scope, a proof and a limit, and your own word: shown, shown in part or not shown.
- A file about one month does not prove a quarter. Save an export on the last day of each month, starting now.
- Test samples in both directions: from the list to the computer, and from the computer to the list.
- The same few files can answer several rules. Write down which text binds you and which is only advice.
- **At work this week:** take one finding that was closed two months ago and try to show its five dates. Stop the clock after ten minutes.

## References

- *CIS Controls Assessment Specification, Control 7: Continuous Vulnerability Management*, version 8.1, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
- *PCI DSS document library*, PCI Security Standards Council: https://www.pcisecuritystandards.org/document_library/
- *ISO/IEC 27001*, International Organization for Standardization: https://www.iso.org/standard/27001
- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
