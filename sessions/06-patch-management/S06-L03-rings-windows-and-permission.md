# S06-L03 — Rings, windows and permission

## Overview

A good patch can still arrive at the wrong time, on too many computers, without anybody's permission. This lesson shows how the bank moves an update through its hosts in groups, in fixed hours, past the days on which nothing may change. You learn to turn rules into dates.

## Learning objectives

- **VG101-S06-O3** Plan rings, maintenance windows and change approval

## 1. Forty-six computers that must not restart

It is Friday 15 January 2027. The January update for Windows 11 is on its way. A pilot of 40 computers has finished without a problem. The second group, 185 computers, has its last day today and is checked on Monday. The next group is 625 computers in the main offices. Their last day is Tuesday 19 January: whoever has not restarted by then is restarted after 17:00.

At 11:00 the head of Finance telephones Dina Khoury, the change manager. "We close the year from Monday to Friday. Forty-six of our computers are in your group. If one of them restarts in the middle of a posting, we start again. Stop the update."

Dina has three choices:

1. Stop the update for all 625 computers until Finance has finished.
2. Go on with all 625. The update is important.
3. Go on with some, and let the others wait.

The due date for this update is Thursday 11 February. The head of Finance is not wrong, and neither is the team that wants to patch. What would you decide, and on which date would the forty-six computers get their update?

By the end of section 4 you can answer with a rule and a date. To do it, you need three things: groups, hours and quiet days.

## 2. Rings: small first, large later

A **ring** is a group of hosts that get the same update at the same time. Rings follow each other, from small to large. Microsoft uses the same word: each ring is a group "that receive a particular update concurrently".

Why not all at once? Suppose that an update breaks one server in ten. If all 306 bank-managed Windows servers get it in one night, about 31 are broken in the morning. If ten test servers get it first, about one is broken, and no customer notices.

These are the bank's rings:

| Hosts | Rings | Size |
|---|---|---|
| Windows servers | R0, R1, R2, R3 | 10, 60, 140, 96 |
| Workstations | W0, W1, W2, W3 | 40, 185, 625, 1,000 |
| Internet banking web servers | L1, L2, L3 | 4, 8, 12 |

The workstation rings hold 1,850 computers. Sixty of them have the edition Pro, which gets no more updates, so a Windows 11 update goes to 1,790. The examples in this session count the whole rings, to keep the numbers simple.

There is no correct number of rings. Microsoft says so: "There are no definite rules for exactly how many rings to have". The bank chose by three questions:

- **Who can lose an hour?** They go early: test servers, the IT staff, volunteers.
- **Who shows problems quickly?** Also early: people who use many programs every day.
- **What must never stop?** Late, but not too late: payments, domain controllers, databases.

"Late" is a word with a price. The most important servers are in the last ring, so they keep the flaw for the longest time. For an ordinary update, the bank accepts this. For a P2 update, the same rings follow each other much faster.

Small groups that do the same job are not always a ring. The bank has two file exchange servers and four DNS servers. It changes **one half first and the other half later**, so that the service never stops.

### The gate between two rings

A ring is only useful if somebody looks at the result before the next one starts. The bank calls this check the **gate**. A ring passes when:

- at least 95 per cent of its hosts have the update installed **and** in use, **and**
- no major incident caused by the update is open.

An incident is **major** when it stops a service for customers or for a whole department.

Both parts must be true. The first part asks: did the work happen? The second asks: did the work do harm? Take ring W1 with its 185 workstations. Ninety-five per cent of 185 is 175.75, so 176 must be ready. If 180 are ready and three branches cannot print new bank cards because of the update, the ring does **not** pass.

A host that fails does not hold back the ring if the gate passes. It is repaired in the next window. But its finding stays open, and its due date does not move.

What if the ring misses the gate? People then like to change the count: "without the broken hosts, we have 98 per cent". The bank does not allow this:

- The gate is written for the whole ring, and the count never leaves a host out.
- If a ring misses the gate, the next ring does not start. Part of the next ring may still go only by a written decision of the change manager with the service owner, for hosts that do not have the role that caused the fault, after the incidents are closed. The missed gate stays on record with its figure.
- An incident closes when the service works again and its users have confirmed it. The search for the cause may go on after that.

So there is a way forward, but two people sign it, and everybody can see later what the figure was.

The bank's pairs and small groups, such as the DNS servers, have halves and not rings. There, the second half starts when the first half has been checked and no major incident caused by the update is open.

Some companies let the rings run on and only stop them when somebody presses a "red button". Others wait at each ring until somebody presses a "green button". Microsoft describes both. The bank has a green button for servers, and it knows the price: each ring costs days.

## 3. Windows: the hours in which you may restart

A **maintenance window** is a planned time in which changes to a system may be made. Outside the window, the system belongs to its users. The bank has a small number of fixed windows. These are the ones that you need most often:

| Hosts | When (GST) | Limit |
|---|---|---|
| Windows servers | Wednesday 01:05 to 04:05, called "Tuesday night" | At most 240 servers |
| Web, file exchange and DNS servers | Friday 02:00 to 04:00, called "Thursday night" | At most half of a group at once |
| Any group in a fast run | Tuesday night and Friday night (Saturday 01:05 to 04:05) | At most 240 servers |
| Payments, core banking, cards | Once a month, on the first Saturday night after ring R3: Sunday 00:00 to 04:00. If R3 moves, this window moves with it | The service owner is on call |

The third column is not decoration. A limit can come from the number of people, from the network, from the service or from a contract. When you plan a ring, compare its size with the limit of its window. A plan with 300 servers in a window for 240 is wrong before it starts.

### One night has two dates

"Tuesday night" is a comfortable name and a dangerous one. The work happens on Wednesday morning. Tools often show a third version, because they write UTC, and the Gulf is four hours ahead. So one moment has several names:

- people say: Friday night, 19 February;
- the clock on the wall says: Saturday 20 February, 01:05;
- the tool writes: 2027-02-19 21:05 UTC.

In February the bank has a freeze that starts on Saturday 20 February at 00:00. Somebody who looks only at the name "Friday 19 February" sees a free evening. The work would fall into the freeze. **Write the real date and time of every window into your plan, and compare the real date.** This one habit prevents a whole class of mistakes.

### From rule to date

A date in a patch plan is not chosen. It is calculated. You start from day 0 and apply the rule of each ring. For the January update, day 0 was Tuesday 12 January:

| Ring | Rule | Date |
|---|---|---|
| R0 | The next working day | Wednesday 13 January, in office hours |
| R1 | The first Tuesday night after R0's first night | Tuesday night, 19 January |
| R2 | One week after R1 | Tuesday night, 26 January |
| R3 | One week after R2 | Tuesday night, 2 February |

Each ring is checked on the first working day that begins after the window ends. If the window ends before 08:00 on a working day, this is the same day: for a Tuesday night, Wednesday. For a Friday or Saturday night it is Monday. Then compare the *check* with the due date, and not the installation. January's R3 was checked on Wednesday 3 February, which is day 22. The limit is 30 days, so there were eight days left. Those eight days are your reserve for one bad ring. **A plan that ends exactly on the due date has no room for a problem.**

The bank also counts the hours of its people. One ring in one night costs its team 6 hours: preparing, watching, checking. Two groups in the same night are two times 6 hours, because two sets of owners must be informed and two results must be checked.

When you have all dates, write them into one calendar, in the order of the days and not in the order of the rings. Then read it like a person who works in the bank. On which nights does the same team work twice? In which week does one department lose two services? Which ring is checked on a day when nobody is there? Three rings that look good alone can make one impossible week together.

## 4. Freezes: the days on which nothing moves

A **change freeze** is a period in which changes to certain systems are not allowed because the business needs calm. At the bank, one freeze returns every month: the last two working days, when salaries are paid. Others come from a project or from the end of the year.

A freeze has three parts, and people often read only the first:

1. **Days:** from which day to which day, in the local date.
2. **Scope:** which hosts. All others may be changed.
3. **What happens to the hosts that must wait.**

If the third part is missing, a freeze becomes an excuse. Hosts drop out of the plan, and nobody brings them back. The bank therefore wrote this rule:

> **If a freeze blocks a ring:**
> 1. Only the hosts in the scope wait. The rest of the ring goes ahead.
> 2. The waiting hosts go in the first window of the same kind after the freeze. For workstations, this is a deadline on the first working day after it.
> 3. If that would miss the limit of the class, they go in the first fast night after the freeze.
> 4. A fast run does not wait. The change manager, the service owner and the CISO sign a permission together.

### Dina's answer

Now you can answer the head of Finance. The freeze for the end of the year is from Monday 18 to Friday 22 January. Its scope is the 60 finance workstations and two application servers. Fourteen of the 60 are in the second group, whose last day is today, before the freeze. The other 46 are in the group of 625.

- By line 1, the other 579 computers go ahead on Tuesday 19 January, if the second group passes its gate on Monday.
- By line 2, the 46 wait. The first working day after the freeze is **Monday 25 January**. This is their new deadline.
- By line 3, we check the limit. The deadline on Monday 25 January is day 13, and the check on Tuesday is day 14. The limit is 30 days. So nothing more is needed.

Choice 1 would have left 579 computers open for no reason. Choice 2 would have broken the bank's own rule. And the head of Finance gets more than a "yes": she gets a date.

Finance also learns the price. For six more days, these computers have a known flaw. For a Medium flaw, this is acceptable. For a flaw that attackers use today, line 4 or an emergency would apply.

## 5. Permission: who may say yes

A **change approval** is the recorded decision of a named person that a change may be made at a certain time. The person who does the work does not approve it alone. You met this principle in Session 01, as separation of duties.

If every small change needs a meeting, nobody patches. If no change needs a question, somebody restarts the payment system at noon. The bank has four types:

| Type | Used for | Approved by | Latest approval |
|---|---|---|---|
| Standard | An ordinary run in its own windows | The change manager, once a year for all of them | Nothing more to approve; owners get the dates |
| Fast | A P2 update | Change manager and service owner | By the end of the working day before the first fast night |
| Normal | Anything else | Change manager and service owner | 3 working days before |
| Emergency | A P1 update | Change manager and CISO, by phone | At once; written down within one working day |

A **standard change** is one that is well known, has the same steps every time and was approved in advance. The monthly update is the best example. Nobody asks "may we patch in February?" The answer was given in the policy. What remains is to tell people the date.

Count working days carefully. "3 working days before" a change on Wednesday morning means that Friday, Monday and Tuesday must lie between. The approval must be there on Thursday.

For a fast run, the rule is shorter: by the end of the working day before the first fast night. If the first fast night is a Friday night, the approval must be there on Thursday. The evening gives the night its name, also here. And the night of day 0 itself does not count, because no server gets an update on day 0.

### Permission for the way back

What if the update does harm and must be removed at 11:00 in the morning? Nobody has three working days then. The bank's rule is: **The way back is part of the approved change: the change manager and the service owner may start it at any hour while a major incident is open.** So the request must describe the way back before anybody approves it.

### What a change request says

A **change request** asks for permission. The approver was not in your meetings, and may read it on a telephone. It must answer eight questions:

| Question | Weak answer | Useful answer |
|---|---|---|
| What? | "Security patches" | The update id, and the product |
| Where? | "Some servers" | The names or the ring, and the number |
| When? | "Tuesday" | Both real times, start and end |
| Why now? | "It is critical" | Class, day 0 and due date |
| What do users notice? | "Minimal impact" | What stops, and for how many minutes |
| How was it tested? | "Tested OK" | Level, result, name, date |
| What if it fails? | "Rollback" | The method, its time, and who decides |
| How do we know that it worked? | "Monitoring" | Which check, on which day, by whom |

Look at the left column again. Each weak answer is polite, short and useless. The approver cannot say no to it, because it contains nothing to disagree with.

The last two lines are the subjects of the next two lessons. The question of *which tool* installs the update is not here. Session 07 answers it.

## Worked example

### Finding

A flaw in the program that answers DNS questions, rated High. DNS connects names with addresses, so the four servers dns-01 to dns-04 are rated Critical. The flaw is invented. Its notice was published on Wednesday 3 March 2027.

### Evidence

- High on an internal, Critical host with no control on the path: P2, a fast run. Day 0 is 3 March, and the limit is 14 days: Wednesday 17 March.
- The rule for DNS servers in a fast run: half in the first fast night after day 0, half in the next.
- No freeze has these servers in its scope. Public holidays are not modelled in this example.
- **Not confirmed:** whether two servers can answer all questions of the bank on a working morning. In a normal week, all four work. **Next evidence:** the number of questions per second from last Monday, compared with the limit of one server.

### Decision

| Servers | Real time (GST) | Checked on |
|---|---|---|
| dns-01, dns-02 | Saturday 6 March, 01:05 to 04:05 | Monday 8 March |
| dns-03, dns-04 | Wednesday 10 March, 01:05 to 04:05 | Wednesday 10 March |

The last check is on day 7. Seven days remain.

### Action

One change request, type Fast, covers both nights. The change manager and the Network Team, which owns the service, approve it by Thursday 4 March. That is the working day before the first fast night, Friday 5 March. The Linux team plans 12 hours: two groups, 6 hours each.

### Check

Before the second night, the first two servers must be checked and no major incident may be open. The request says so. If the first half fails, the second half does not start.

## Knowledge check

1. A ring has 40 hosts. After its night, 38 are ready, and two did not install the update. No incident is open. May the next ring start? What happens to the two?

Answer: Yes. 38 of 40 is exactly 95 per cent, and no major incident is open. The two are repaired in the next window. Their finding stays open, and their due date does not move.

2. A freeze covers "all database servers" on 20 and 21 February. A ring has 90 servers, and 7 of them are database servers. The project manager wants to move the whole ring by a week. What do you answer?

Answer: Only the hosts in the scope wait. The 83 others go on the planned date. For the 7, find the first window of the same kind after the freeze and compare its check with the due date.

3. Why does the change manager approve the monthly update only once a year?

Answer: It is a standard change: well known, with the same steps every time, in fixed windows. One approval for the year keeps the control and saves the meeting. A change outside this pattern needs its own request.

## Key terms

- **Change approval** — The recorded decision of a named person that a change may be made at a certain time.
- **Change freeze** — A period in which changes to certain systems are not allowed because the business needs calm.
- **Change request** — The text that asks for permission to make a change, with everything the approver needs to decide.
- **Gate** — The check that a ring must pass before the next ring may start.
- **Maintenance window** — A planned time in which changes to a system may be made.
- **Major incident** — At the bank, an incident that stops a service for customers or for a whole department.
- **Ring** — A group of hosts that get the same update at the same time; rings follow each other, usually from small to large.
- **Standard change** — A well-known change with the same steps every time, approved in advance.

## Summary

- Rings limit the harm of a bad update. A gate makes them useful: look at the result before you go on.
- Dates are calculated from day 0. Compare the day of the check, and not the installation, with the due date.
- Give every night its real date and time before you compare it with a freeze.
- A ring that misses the gate stays on record. Part of the next ring goes only with a signed decision.
- In a freeze, only the hosts in the scope wait, and they get a new date at once.
- **At work this week:** take the last change request that you saw and look for the eight answers. Which one is missing?

## References

- *Create a deployment plan*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan
- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4, section 3.5: https://csrc.nist.gov/pubs/sp/800/40/r4/final
