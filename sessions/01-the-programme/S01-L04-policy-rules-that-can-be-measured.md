# S01-L04 — Policy rules that can be measured

## Overview

Mariam Qasim must write one number into a draft for Gulf Meridian Bank: how many days a team may take to fix a serious flaw. If the number is too low, every team fails. If it is too high, the rule protects nobody. This lesson shows how to choose that number, and how to write the words around it so that everybody can tell whether the rule was met.

## Learning objectives

- **VG101-S01-O4** Write policy statements and service levels that can be measured

## 1. A number that somebody must defend

Three people give Mariam three answers.

- A friend who is an auditor (a person who checks, from evidence, whether an organisation follows its rules) says: "Everyone uses seven days. Write seven."
- Faisal, from the Server team, says: "Write sixty, and we will never be late."
- An advertisement for a product says: "Fix all critical flaws within 24 hours."

None of them asked what the bank can really do. Mariam looks at the normal monthly run for the Windows servers. The bank does not update all servers on one night. It goes in groups, one group a week, so that a bad update stops at the first group and not at the whole bank. Counted from the day of release, the run looks like this:

| Day | What happens |
|---|---|
| 0 | The maker releases the update |
| 1 | Test servers |
| 7 | First group |
| 14 | Second group |
| 21 | Third group |
| 25 | Payments servers, on their own night |
| 27 | The last check is complete |

If the bank promises "seven days for every server", it will break its promise every month, and it can know that before it signs. The run needs 27 days *when everything goes well*. Mariam now has a real choice. She can give the routine run a limit that fits it and leaves a little room. Or she can shorten the run, and accept that a bad update will reach important servers sooner. For the few flaws that cannot wait, she needs a different, faster path with its own number.

**A number in a rule is a promise about work.** Look at the work first, and then write the number.

## 2. Policy, standard, procedure and service level

People say "policy" for four different documents. They have different readers and different lives.

| Document | Answers | Example | Changes |
|---|---|---|---|
| **Policy** | What must be true, and who answers for it? | "Every host has a named service owner" | Seldom; senior management approves it |
| **Standard** | Exactly how much, how often, which kind? | "Backups are kept for 35 days" | Sometimes |
| **Procedure** | How do we do it, step by step? | "Open the console, select the group…" | Often; the team changes it |
| **Service level** | How fast or how well must it be done? | "A lost laptop is blocked within 1 hour of the report" | After a review of results |

A **policy** is a short set of rules that the management of an organisation approves and that everyone it covers must follow. A **policy statement** is one rule in it. A **service level** is a promise with a number about how fast or how well a piece of work will be done.

In a small organisation all four may live in one file. That is fine. The danger is a policy full of buttons and screenshots, which is wrong after the next software version, or a policy with no numbers anywhere, which can never be wrong at all.

Because of that last danger, we need a test.

## 3. The test: two people, one record, the same answer

A statement is **measurable** if two people who have never met can look at the same record and give the same answer to the question "was this rule met?"

Try it on this statement, written for this lesson:

> Adequate testing is carried out before patching.

Ask Faisal. He says yes: he started one server and it looked fine. Ask an auditor. She says no: she expected a signed test report. Neither of them is lying. The statement allows both answers. Nobody can break it, so nobody can follow it.

Now the same idea, rewritten:

> The Server team installs each monthly Windows update on the bank's ten test servers and leaves it running there for at least one night before it installs the update on any other server. The installation times in the change record are the evidence.

Two strangers can now open the change record, compare two times and agree. The rule can be broken, and that is exactly why it is useful.

A measurable statement has five parts. You can remember them as questions:

1. **Who?** A role that exists. Not "IT", and not "it is ensured that".
2. **Does what?** A verb that you can see: installs, scans, approves, records. Not "supports", "considers" or "is aware of".
3. **To which things?** The **scope**: the hosts, people or cases that the rule covers. A stranger could check it against a list.
4. **By when, or how often?** A number with a unit and a starting point.
5. **Shown by what?** The record that proves it. This record is the **evidence**: something dated that another person can check.

The table shows words to stop at. They are not forbidden. They are signs that a decision is missing.

| When you read… | …the missing decision is |
|---|---|
| "in a timely way", "regularly" | How many days? How often? |
| "adequate", "sufficient" | Who decides what is enough, and by which test? |
| "is reviewed", "will be handled" | By whom? |
| "best practice", "industry standard" | Which document, which edition, which part? |

A sentence without any of these words can still fail. The five questions decide, not the style.

One more example, with a different fault:

> Scan reports are shared with the relevant teams in a timely way.

The rewrite makes four decisions that the first version avoided:

> By 12:00 every Monday, Security engineering sends each patching team the list of open findings on that team's hosts. The sent message, kept for one year, is the evidence.

Read it critically. Why Monday? Because the server scan runs on Saturday. Why one year? Mariam chose it so that the yearly **audit**, a formal check of whether the rules were followed, can see a full cycle. You should be able to give a reason for every number that you write. If you cannot, ask the team that must live with it.

**A rule also needs a way to ask for something else.** Real life produces cases that no rule expected. If the policy has no such way, people do not follow the rule more strictly. They break it and tell nobody, and you learn nothing. The usual way is an **exception**: a written permission not to follow a rule in one named case. It says why, who agreed, what protects the system meanwhile, and on which day the permission ends. Session 09 shows how to write one.

## 4. A service level has a clock

How long does a fix take? The question sounds simple. Look at one fix with five dates:

| Date in December 2026 | Event |
|---|---|
| Tuesday 8 | The maker releases the update |
| Saturday 12 | The bank's scan first shows the finding |
| Tuesday 15 | Security opens a ticket |
| Tuesday 22 | The update is installed |
| Wednesday 30 | The check shows that the flaw is gone |

How long did it take? From ticket to installation: 7 days. From release to proof: 22 days. Both numbers are true. One team will report "seven days, well done" and another "22 days, too late", about the same server.

So a service level needs these decisions in writing:

- **Start.** Which event starts the clock? If the clock starts when somebody opens a ticket, a slow start becomes invisible. Nobody sees the days before the ticket.
- **Stop.** Which event stops it? If "installed" stops the clock, a missing restart becomes invisible. "Shown to be gone" is stronger.
- **Unit.** Calendar days or working days? Attackers work at the weekend. If you choose working days, say which days are not working days.
- **Scope.** Which findings, on which hosts?
- **Pause.** May the clock stop while you wait for a supplier? If yes, who may stop it, and who can see that it was stopped?

### Measuring the result, honestly

Now you need a figure that says how often you kept the promise. The usual figure is the **on-time rate**: the share of the work due in a period that was finished in time.

Suppose that 40 findings were due in one month:

- 30 were closed in time,
- 4 were closed, but late,
- 6 are still open, and their due date has passed.

The honest calculation divides by everything that was due: 30 ÷ 40 = 75 per cent.

The flattering calculation divides by everything that was *closed*: 30 ÷ 34 = 88 per cent. It leaves out the six that nobody finished. Those are the worst cases. With this method, the report gets *better* when a team simply never closes its late work.

A finding that is not due yet belongs in neither number. It can still be in time.

So write the calculation next to the service level: "Measured each month as findings closed in time, divided by all findings due in that month." That one line will save you many arguments.

### Choosing the levels

Return to the number that Mariam must write. This order of work gives a number that she can defend:

1. **Make two to four classes.** A fast one for the worst cases, a normal one for routine work, and perhaps a slow one. With only one class, teams cannot see what comes first.
2. **Define each class by facts, not feelings.** "A lost laptop that can open company email" is a fact. "Serious" is a feeling. For flaws, one such fact is public: the **KEV catalogue**, a list kept by the US agency CISA, names the flaws for which there is reliable evidence of real attacks.
3. **Look at the work for each class.** How many days does the normal run take? How long does a fast change need for a test, an approval and a restart?
4. **Test the draft on the past.** Take last month's cases. How many would have been late? If the answer is "nearly all", the number is a wish. If it is "none", ask whether it protects anybody.
5. **Agree it with the teams that must do the work, and with the owners who must allow the downtime.** Then let management approve it.

Agreement does not mean that the slowest team chooses the number. If the work takes 27 days and the risk allows 10, you do not write 27. You show management the gap and ask: more people, a faster method, or a risk that somebody accepts?

### One finished table

Here is a finished example from another subject. It belongs to the IT Service Desk of a hotel group, invented for this lesson. The desk blocks devices and closes accounts.

| Class | Which cases | The clock starts | The clock stops | Limit |
|---|---|---|---|---|
| 1 | A lost or stolen device that can open company email | The employee's report reaches the desk | The management tool shows the device as blocked | 1 hour, day or night |
| 2 | The account of a person who has left | 17:00 on the last working day in the staff list | The directory shows the account as switched off | 24 hours |
| 3 | Access that a person no longer needs in a new job | The first day of the new job in the staff list | The access list no longer shows the person | 14 calendar days |

*Measured each month for each class: cases finished within the limit, divided by all cases whose limit ended in that month. Owner: the head of the IT Service Desk.*

Each limit has a reason. Blocking takes ten minutes, and somebody is always on duty, so one hour is possible. The staff list arrives every morning, so 24 hours always includes one new list. In class 3 two managers must agree, and one may be on leave. Notice that no class says "important". A stranger could put a new case into the right class without a telephone call.

## 5. Optional: numbers from outside

**You can skip this box. The quiz does not ask about it.** It helps when somebody asks whether your number is reasonable. Position in December 2026.

| Source | What it says | Whom it binds |
|---|---|---|
| **PCI DSS** v4.0.1, the security standard of the payment card industry | Patches for critical vulnerabilities within 30 days | Organisations that must follow the card standard |
| **CIS Controls** v8.1, a public list of security practices | Operating systems and applications updated monthly or more often | Nobody by itself; an organisation chooses it |
| **BOD 26-04**, a directive of the US agency CISA, June 2026 | 3, 14 or 60 calendar days, or the next system upgrade | US federal civilian agencies only |

**Why does a bank in the UAE read a US directive?** Because BOD 26-04 shows its reasoning. It does not say "critical means 14 days". It asks four questions: is the system exposed to the public? Is the flaw in the KEV catalogue? Can an attacker automate the attack? Would the attacker get partial or total control? With the worst answer to all four, an agency has 3 days and must look for signs of a break-in. A flaw that is not public, not in the list and not automatable may wait for the next upgrade. The effort goes where an attack is likely.

For this bank the directive is a **benchmark**: something outside that you compare yourself with, not a rule that you must obey. The bank follows its own **regulator** (the public authority that supervises banks), its contracts and its own policy. Two older directives, BOD 22-01 and BOD 19-02, were revoked in June 2026, so do not quote them.

The standard ISO/IEC 27001, in its 2022 edition, also has a control on technical vulnerabilities. If your organisation is certified, ask your compliance team what your own documents promise.

## 6. Test your sentence before you publish it

A policy statement is like a program. It works in the head of its author. Test it before others depend on it. The test takes ten minutes and needs one colleague who did not help you write.

1. **The stranger test.** Give your colleague the sentence and one real record. Ask: "Was the rule met?" Do not explain anything. If the colleague asks a question, the answer to that question is missing from the sentence.
2. **The breaking test.** Describe one event that would clearly break the rule. If you cannot, the rule says nothing.
3. **The Monday test.** Ask the role that is named: "What will you do differently on Monday?" If the answer is "nothing", you either describe what already happens, which can be useful, or you wrote a decoration.
4. **The cheating test.** Ask how a tired and clever person could meet the words and miss the purpose. You saw one example already: closing nothing late, by never closing it.

Here is the cheating test on a sentence that looks good:

> The IT Service Desk closes every report of a broken laptop within 2 working days.

Who? The desk. What? Closes a report. By when? Two working days. The report system is the record. Now cheat. The desk writes "new laptop ordered", closes the report on day 2, and asks the employee to open another one next week. Every report is closed in time, and the employee still cannot work.

You can repair it with one more sentence: "A report is closed only when the employee has confirmed that a working laptop is there." Now the rule speaks about the purpose, and not only about the form.

### Two good rules can clash

A sentence can pass all four tests and still cause trouble beside another one. The hotel group once had these two rules:

> The IT Service Desk switches off the account of a person who has left within 24 hours of the last working day.

> The IT Service Desk keeps the account of a person who has left open for 30 days, so that the manager can save the files.

Each rule can be measured. But ask one question: "Is the account open on day 3?" The first rule says no, and the second says yes. The desk will break one of them every time. The repair is to find what each rule protects. The first protects against a stranger who uses the account. The second protects the files. So the second becomes: "The IT Service Desk keeps the *files* of a person who has left for 30 days and gives them to the manager on request." Now both can be kept.

Read every new rule beside its neighbours, and look for one question with two answers.

You will probably not find a perfect sentence. You are looking for one that is hard to misunderstand and easy to check.

## Case

Al Noor Health is a fictional hospital group in Abu Dhabi. You will meet it again in the capstone project. Four of its servers run the system that dispenses medicines in the pharmacy. They are rated Critical for importance, because the pharmacy cannot work normally without them. The supplier's engineers update them at a visit once every quarter. The pharmacy manager is the service owner.

The supplier sends a draft for the new contract. One paragraph says:

> The supplier will apply relevant updates to the pharmacy servers during the quarterly visit, subject to availability, and will inform the hospital of completion.

Maha Idris, the IT operations manager, must answer by Thursday. The pharmacy manager says that any restart must avoid the busy morning hours.

1. Which decisions are missing from the supplier's paragraph? Use the five questions from section 3.
2. Rewrite the paragraph so that two strangers would agree whether it was met. State any number that you had to choose, and why.
3. A serious flaw becomes known two weeks after a visit. Who should decide whether the hospital waits for the next visit, and what does that person need to know?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The missing decisions.** *Who* is only "the supplier", and nobody at the hospital receives the message. *Does what*: "relevant updates" does not say which updates, or who decides. *To which things* is nearly clear, but the four servers should be named. *By when*: "subject to availability" allows a visit to be missed, with no new date. *Shown by what*: a message that the work is complete is not evidence.

**2. One good rewrite.** "At each quarterly visit, on a date agreed with the pharmacy manager two weeks before, the supplier's engineer installs on the four named servers every security update released up to seven days before the visit. Restarts take place outside the morning, at an hour that the pharmacy manager agrees. On the same day the engineer sends the IT operations manager the version before and after, and the last start time, of each server. A missed visit takes place within ten working days." Two weeks let the pharmacy plan its work. Seven days let the supplier test the update. Your numbers may differ, if you can give a reason.

**3. Who decides.** The pharmacy manager is the service owner, and weighs the harm to the pharmacy. Patients can be affected too, so the decision should go higher, for example to the hospital director. Maha explains and proposes. The supplier gives facts. The person who decides must know what can happen, whether the flaw is used in attacks, who can reach the servers, what an earlier visit costs, and what can protect the servers until then.

## Knowledge check

1. A statement says: "Laptops are encrypted as appropriate." Name two decisions that are missing.

Answer: For example: which laptops (all, or only some?), who does it, by when after a laptop is issued, and which record proves it. "As appropriate" also hides who may decide that a laptop needs no encryption.

2. A team closed 18 findings in time and 2 late. Another 5 were due and are still open. What is the on-time rate?

Answer: All work that was due is 18 + 2 + 5 = 25. The rate is 18 ÷ 25 = 72 per cent. Dividing by the 20 closed findings would give 90 per cent and hide the five that are still open.

3. Two teams report on the same repair. One says "4 days", and the other says "11 days". Neither is lying. How is this possible, and what is missing?

Answer: They started or stopped the clock at different events, for example "ticket opened" and "fault reported". The service level does not say in writing which event starts the clock and which one stops it.

## Key terms

- **Audit** — A formal check, from evidence, of whether rules were followed.
- **Benchmark** — Something outside the organisation that you compare yourself with, not a rule that you must obey.
- **BOD 26-04** — A directive of the US agency CISA (June 2026) that sets times for security updates from exposure, known exploitation, automation and impact; it binds US federal civilian agencies only.
- **CIS Controls** — A public list of security practices from the Center for Internet Security; version 8.1 at the time of writing.
- **Evidence** — Something dated that another person can check, and that shows whether something was done.
- **Exception** — A written permission not to follow a rule in one named case, with a reason, a name and an end date.
- **KEV catalogue** — CISA's public list of vulnerabilities for which it has reliable evidence of real attacks.
- **Measurable** — Of a statement: two people who look at the same record give the same answer to the question whether it was met.
- **On-time rate** — The share of the work due in a period that was finished in time; open work that is past its due date counts as not in time.
- **PCI DSS** — The security standard of the payment card industry; version 4.0.1 at the time of writing.
- **Policy** — A short set of rules that the management of an organisation approves and that everyone it covers must follow.
- **Policy statement** — One rule in a policy.
- **Procedure** — A description of how a task is done, step by step.
- **Regulator** — The public authority that supervises an industry, such as banks.
- **Scope** — The hosts, people or cases that a rule covers.
- **Service level** — A promise with a number about how fast or how well a piece of work will be done.
- **Standard** — A document that fixes exact amounts, frequencies or kinds, such as how long backups are kept.

## Summary

- A measurable statement answers five questions: who, does what, to which things, by when, shown by what.
- A service level needs a start, a stop, a unit and a scope. Without them, one fix can take 7 days or 22.
- Divide by everything that was due, not by everything that was closed.
- Make a few classes from facts, and give a reason for every number. A number from outside is a benchmark unless it binds you.
- **At work this week:** take one sentence from a policy that you must follow and give it to a colleague with one real record. Ask only: "Was it met?"

## References

- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- *Just Published: PCI DSS v4.0.1* (2024), PCI Security Standards Council: https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1
- *CIS Control 7: Continuous Vulnerability Management* (Controls v8.1), Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
