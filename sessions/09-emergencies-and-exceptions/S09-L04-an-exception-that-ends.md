# S09-L04 — An exception that ends

## Overview

Sometimes a due date cannot be kept, and there is a good reason. Then somebody must say "yes, we accept this for a time" and sign. Many exceptions are only a sentence, and they live for years. In this lesson you learn to write one that a decision maker can understand, that protects somebody, and that ends.

## Learning objectives

- **VG101-S09-O4** Write an exception with an owner, a reason and an end date

## 1. Would you sign this?

You are responsible for security in a factory. It is 17:45, and this paper is on your table:

> **Request.** Please approve an exception for the packing server. The update is not possible at the moment for technical reasons. The risk is low, because the server is internal. We will do the update as soon as possible.

Would you sign? Look for the things that you do not know:

- Which update, and which flaw? When was it due?
- What are the "technical reasons"? Is it impossible, or only unpleasant?
- "Internal": who can reach the server? 5 people or 900?
- What protects it in the meantime?
- When is "as soon as possible"?
- Who calls you if this goes wrong?

If you sign this paper, you accept a risk that nobody has described, for a time that nobody has named. And in two years, somebody will show the paper and say: "But we have an exception."

An **exception** is a written permission not to follow a rule in one named case, with a reason, a name and an end date. An exception that is well written is not a weakness of a security team. It is a decision, made in the open, by the right person.

## 2. When do you need one?

Compare the date of the work with the due date. You know this from Session 05.

- The work is finished before the due date: no exception.
- The work is finished after the due date: exception, and you ask for it *before* the due date.
- There is no fix yet: at the bank, a control that was tested in time, **together with** a written exception, keeps the promise of the class.

Why does the bank want a paper in the third case? Nobody did anything wrong, and there is nothing to install. The reason is simple. Somebody must decide that the service goes on running with an open flaw. The other possibility always exists: turn it off. It may be a bad idea, but a named person should reject it, and not silence.

These are the bank's limits. They are the bank's choice and not a standard.

| Class | Fix within | Who approves an exception | Longest time after the due date |
|---|---|---|---|
| P1 | 3 days | CISO | 14 days |
| P2 | 14 days | CISO | 30 days |
| P3 | 30 days | Service owner and vulnerability management lead together | 90 days |
| P4 | 90 days | Service owner and vulnerability management lead together | 180 days |

The exception starts on the due date. Let us count one. A P2 finding was seen on 1 March. The fix is due 14 days later, on 15 March. The longest exception ends 30 days after that, on 14 April. So 14 April is the last possible day. It is not the *right* day. The right day comes from the work: when can it really be done?

NIST says about exceptions, in SP 800-40 Revision 4: "Organizations should closely track and monitor all exceptions to maintenance plans." To track means: somebody looks at a list, regularly, and acts when a date comes near.

## 3. Eight lines

A good exception fits on one page. It has eight parts. The first three describe, the next three decide, and the last two keep it alive.

| | Part | Good | Not enough |
|---|---|---|---|
| 1 | **What**: hosts, flaw, class, due date | "PACK-02, flaw in Form Print 3.1, P2, due 15 March" | "The packing server" |
| 2 | **Reason**: why the date cannot be kept | "The maker of the packing machine tests the update until 6 April" | "Technical reasons" |
| 3 | **What could happen**, and who would notice | "An attacker in the office network could stop the packing line. We lose about 4 hours" | "Low risk" |
| 4 | **Protection until then**, and when it was tested | "Only two computers can reach it. Tested 14 March, again each Monday" | "It is behind the firewall" |
| 5 | **What is still open** | "Whoever controls one of the two computers can use the flaw" | *(empty)* |
| 6 | **Owner**: who does the work and answers for it | "Lead of factory IT" | "IT" |
| 7 | **End date, and what must be done by then** | "8 April: update installed 7 April, version read on 8 April" | "As soon as possible" |
| 8 | **What ends it earlier** | "A report of attacks; a control test that fails" | *(empty)* |

And under it: a number, the name of the person who approves, and the date.

### The reason is not the wish

"We need the server" is a wish. Everybody needs his server. The reason explains why the *date* cannot be kept, and why you do not take another way. A helpful form is: "We cannot do it by [date], because [fact]. We looked at [other way], and we do not take it, because [price]."

Example: "We cannot update by 15 March, because the maker's test ends on 6 April. We looked at turning the server off until then. The line would stand still for three weeks." Now the person who signs can compare. Perhaps three weeks are too expensive. Perhaps there is a holiday, and nobody packs anything. In that case the paper has helped to find a better answer.

### What is still open

This is the line that people like to leave out. They fear that the exception will be refused. The opposite is true for a good decision maker: a paper without any weakness looks suspicious.

There is a second reason. The person who signs accepts the *rest*, and not the whole flaw. The part of a risk that is left after your protection is called **residual risk**. If you do not describe it, this person does not know what he or she has signed. And if it happens, the signature protects nobody.

### Who owns, and who approves?

The **owner** does the work, or makes sure that it is done. The **approver** accepts the risk. They should not be the same person, because nobody should approve only his own delay. If a vendor does the work, the owner is still somebody in your own organisation: the person who calls the vendor when the date is near. A vendor cannot answer for your risk.

## 4. The end date is a promise

A good end date has three properties.

**It is a day, and not a condition.** "Until the vendor delivers" is a condition. If the vendor never delivers, the exception never ends. Write a day. If the vendor is late, you must come back and explain.

**It comes from the work, with the check included.** Suppose that the installation is on 7 April. If the exception ends on 7 April, there is no time to prove that it worked. If it ends on 8 April, the proof is part of it. If you write the longest possible day, 14 April, "to be safe", you give away the only pressure that you have.

**Something happens on this day.** On the end date there are only three possible results:

1. The fix is there and proved. The exception is closed.
2. The fix is not there. The owner comes back *before* this day with a new request, a new reason and the new facts.
3. Neither. Then the rule applies again as if there had been no exception: the service is switched off or isolated, or the approver decides otherwise in writing.

Decide the third result now, while everybody is calm. On the end date itself, nobody wants to be the person who turns off a server.

### What ends it earlier

An exception is based on facts. If a fact changes, the permission must not live on. The typical changes are: attacks are reported or increase; the test of the control fails; somebody finds signs of a compromise; the fix arrives earlier than planned. Write one or two of them into the paper, with the person who would notice.

## 5. Old exceptions

At the end of 2026, Gulf Meridian Bank had 11 written exceptions. Seven of them had no end date. How does this happen? Nobody decides to be careless. A paper is signed on a busy evening, and then no process ever touches it again.

Three habits keep the list short.

**Put the end date where dates are seen.** The exception belongs in the same place as the tickets, with a reminder a week before. A paper in a folder reminds nobody.

**Count renewals.** The first exception is a plan. The second for the same case is a warning. At the third one, the question is no longer "until when?". The question is: "Do we pay for a replacement, or do we accept this for good?" That is a decision for the person with the money.

**Read the list once a month.** For each line: does the reason still hold? Is the protection still there, and when was it tested? Many exceptions can be closed in this meeting, because the server was switched off long ago.

NIST gives the same advice for systems that cannot be patched at all: organisations should be "periodically reevaluating their alternatives to patching".

### When you should say no

It is part of your work to advise against an exception. Say it openly in these cases:

- the protection was not tested;
- there is another way that costs little, and nobody looked at it;
- the flaw is used in attacks, and the way to it is open;
- signs of a compromise exist. Then this is a case for the incident team, and not for a paper about dates.

You advise. The approver decides. Write down your advice, also if the decision is different.

## Worked example

The program and its flaw are invented.

### Finding

It is Wednesday 10 February 2027 at Gulf Meridian Bank. Statement Archive is a program on GMB-SRV140, an internal server rated Medium. A flaw in it is P3. It was first seen on 18 January, so it is due on 17 February. The Server team asks for an exception "until the end of the year, because the program will be replaced anyway".

### Evidence

- The maker's fix needs a newer database, and this program cannot use it. So the fix cannot be installed here.
- The replacement project has a plan. The last user moves on Friday 16 April.
- Nine people in the finance department use the program. In January, only their computers, the backup server and the bank's scanner opened a connection to it.
- The flaw needs a valid user name and password.
- **Not confirmed:** whether the nine people still need the program every day. Two of them say "once a week".

### Decision

The analyst does not support "until the end of the year". No fact stands behind this date. The plan gives a better one: 16 April is the last user, and the server can be switched off in the following week. The proof is that the server no longer answers. So the end date is Friday 23 April 2027.

Is this allowed? The longest exception for P3 is 90 days from 17 February. That is 18 May. The date of 23 April is inside the limit.

### Action

The exception, as it goes to the two people who sign:

> **What.** GMB-SRV140, Statement Archive, one flaw, P3, due 17 February 2027.
>
> **Reason.** The fix cannot be installed, because the program does not work with the newer database. The replacement is planned, and the last user moves on 16 April. We looked at turning it off now. Finance would lose the statements for two month-ends.
>
> **What could happen.** Somebody with a stolen password of one of nine users could read all statements in the archive.
>
> **Protection.** Only the nine computers, the backup server and the scanner can connect. Tested on 9 February, and again on the first Monday of each month.
>
> **Still open.** Whoever controls one of the nine computers can use the flaw.
>
> **Owner.** Faisal Darwish, lead of the Server team.
>
> **End.** 23 April 2027: the server is switched off, and a scan gets no answer.
>
> **Ends earlier if** attacks are reported, or if a test of the protection fails.

The lead of IT Infrastructure, as service owner, and Mariam Qasim sign on 11 February. The head of the finance department has confirmed the date of the last move.

### Check

On Friday 16 April, a week before the end, the reminder arrives. Eight people have moved, and one is on leave until Monday. The owner writes this down, and the date stays. On 23 April the server is off, and the scan gets no answer. The exception is closed with this result.

## Case

**This Case is practice. You do not submit it.** Write your own answers before you read on.

You help Al Noor Health, a fictional hospital group in Abu Dhabi. It is Thursday 4 March 2027. The hospital has no rules in days. Its new draft says: a serious flaw is fixed within 14 days, and an exception needs an owner, a reason, a protection and an end date.

These are the facts. The program is invented.

- Ward Round is an app on 40 shared tablets of the nurses. It shows the list of patients of a ward. If a tablet is locked, the list that was opened last can still be read by anybody who holds the tablet in the hand. The flaw cannot be used through the network.
- The flaw was seen on Monday 1 March.
- The new version of the app is ready. 28 tablets can take it, and they get it tonight. The other 12 are too old for it.
- 12 new tablets are already in the store. For each exchange, a nurse and a colleague of IT need an hour together. The wards can give this time only on Wednesdays, for three tablets on each Wednesday. The first one is 10 March. The old tablet is emptied in the same hour.
- Without a tablet, a ward works with a printed list. The list is old after some hours, and wrong entries have happened.
- If a nurse opens the empty start page before the tablet is locked, no list can be read. Each ward has a cupboard with a lock.
- The team of Maha Idris, the IT operations manager, exchanges the tablets. The director of nursing answers for the work on the wards and for the patient lists.

A colleague writes: "Please give us an exception for the 40 tablets until the end of the summer."

Your tasks:

1. When is the fix due by the draft rule? For how many tablets do you need an exception on this day?
2. Which end date do you propose? Show how you counted.
3. Who is the owner, and who approves?
4. Write the lines "Protection" and "Still open". Nobody can use a firewall here.
5. Write two things that end the exception earlier.

### Model answers

1. The fix is due on 15 March. 28 tablets have it since 4 March, so nothing has to be accepted for them. On Wednesday 10 March, three old tablets are exchanged. On 15 March, **nine** old tablets are left, and the exception is for these nine. An exception for 40 would hide that most of the work is already done.
2. Three tablets go on each Wednesday: 10, 17, 24 and 31 March. That is 4 × 3 = 12. So the exception runs from 15 March to **Wednesday 31 March 2027**. The last three old tablets are emptied on this day, and a colleague counts them. No extra day is needed, because the count is part of the exchange. "The end of the summer" has no fact behind it.
3. The owner is Maha Idris, because her team does the exchange. She should not approve it, because she would approve her own delay. The director of nursing approves: she answers for the patient lists, and she can compare the risk with the work on paper.
4. **Protection:** "Before a nurse puts an old tablet down, she opens the empty start page. An old tablet that nobody uses is in the locked cupboard. At each change of shift, the head nurse counts the old tablets and looks at the screen of each one. First count on 4 March." **Still open:** "In a busy hour, somebody forgets the step, and a visitor reads the names on a tablet that lies on a bed. No record would show it." This protection depends on people. So the count is its test, and the short time matters.
5. For example: an old tablet is missing at a count; a count finds a list on a locked screen for the second time; more wards can give time, and the exchange is finished earlier. A missing tablet is not only the end of an exception. It is a case for the people who handle incidents.

You can also say: "We take the last nine tablets away on 15 March and work on paper." Then you need no exception. Write down the price, and let the director of nursing decide.

## Knowledge check

1. An exception says: "Valid until the vendor delivers the new version." What is wrong, and how do you repair it?

Answer: This is a condition and not a day. If the vendor never delivers, it never ends. Ask the vendor for a date, add the time for the check, and write this day. If the vendor is late, the owner must ask again before the day comes.

2. At the bank, a P2 finding is seen on 5 April. On which day is it due, and what is the last possible day of an exception?

Answer: It is due 14 days later, on 19 April. The longest exception for P2 is 30 days, so the last possible day is 19 May. The right end date is the day on which the work is done and checked, if that is earlier.

3. Why does a good exception describe what is still open?

Answer: Because the person who signs accepts exactly this rest. Without the line, the person does not know what the signature means. It also tells the team what to watch.

## Key terms

- **Approver** — The person who accepts the risk of an exception and signs it.
- **CISO** — Chief information security officer: the most senior person responsible for security in an organisation.
- **Exception** — A written permission not to follow a rule in one named case, with a reason, a name and an end date.
- **Residual risk** — The part of a risk that is left after your protection.
- **Service owner** — The bank's name for the application owner: the person or department that answers for a service, agrees its downtime and usually owns its risk.

## Summary

- An exception is a decision in the open. It needs a case, a reason, a protection, an owner and a day.
- The end date is a day. It comes from the work and includes the check.
- Write what is still open. The approver signs for this part.
- The owner does the work, the approver accepts the risk, and a vendor is neither.
- **At work this week:** take one old exception. Is there an end date, and has the day already passed? Bring it to the person who signed it.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
