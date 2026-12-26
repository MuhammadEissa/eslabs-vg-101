# S09-L02 — The first 72 hours

## Overview

An emergency has begun. Now four jobs run at the same time: find every affected host, contain the danger, install the fix when there is one, and check whether an attacker was already there. The last job is the one that people forget. This lesson gives you an order for the first three days, and it shows how the four jobs can disturb each other.

## Learning objectives

- **VG101-S09-O2** Run the first 72 hours: find, contain, patch, look for compromise

## 1. "I will restart it quickly"

It is 10:00 at a ferry company. A flaw in the ticket server is used in attacks, and the company has declared an emergency. An experienced administrator says: "I install the new version now and restart the server. In ten minutes we are safe."

Is this a good idea? Take a moment before you read on.

It would close the door. That is good. But look at what happens to the traces of a person who came through this door last week. Some traces are only in the memory of the server: running programs, open connections, commands that are never written to a file. A restart empties the memory. The installation may also overwrite log files. In ten minutes the server has the fix, and nobody can say any more whether a stranger has been in it.

The opposite is also wrong. If you spend two days collecting evidence while the door is open, the next stranger walks in.

A good answer at 10:00 has three parts, in this order:

1. **Stop new visitors from outside, without touching the server.** For example, close the path in front of it. The memory stays as it is.
2. **Copy what a change would destroy:** the memory and the logs.
3. **Then change the server.**

If somebody is attacking at this moment and doing damage, stop the damage first. A copy of the memory is worth less than the data of your customers. Write down that you decided this, and why.

## 2. Four jobs at the same time

Here is the plan for three days as one table. The hours are a guide and not a law.

| Job | The question | Hours 0 to 4 | Hours 4 to 24 | Hours 24 to 72 |
|---|---|---|---|---|
| **Find** | Where do we have it? | Quick answer from the lists that exist | Second and third source; ask the owners and the vendors | Hosts that no source can see |
| **Contain** | How do we stop it from spreading? | Close the most dangerous path | Protect the other hosts, and test it | Keep the protection until the fix is proved |
| **Patch** | When does the flaw disappear? | Is there a fix? | Test it on one host | Install in small groups, check each group |
| **Look for compromise** | Was somebody already here? | Save evidence | First look at the exposed hosts | Look at all the others, and decide |

A **compromise** means that an attacker has already had control of a system, or has already read or changed something in it. A vulnerable host is a house with an open window. A compromised host is a house in which somebody has been.

To **contain** a danger means to stop it from growing while it still exists. NIST, the standards agency of the United States, says it in one sentence: "Containment refers to preventing the expansion of an incident." The sentence comes from its current guide to incident response, SP 800-61 Revision 3, of April 2025.

An **incident** is an event that has harmed your systems or your information, or that probably will. Not each emergency is an incident. If the flaw is dangerous but nobody has used it against you, it is an emergency for the vulnerability team. If you find signs of a compromise, it becomes an incident, and other people lead it.

### Who does what?

The four jobs need different people, or they will block each other. One person **leads** and does nothing else: this person decides, watches the time and speaks with the managers. Each job has one name. And one person writes the **log**.

The log is a simple list: time, what happened, who decided, and on which facts. It has two uses. The next shift can continue at 20:00 without 40 questions. And in two weeks you can learn something, because you see what you knew at 09:10 and not only what you know now.

## 3. Find: two lists, not one

Start with a table that has one line for each host, and one column for each source. After two hours it may look like this. The example is invented.

| Host | Product list | Scan with login | Owner says | State |
|---|---|---|---|---|
| Ticket server 1 | yes | version 5.1 | yes | affected |
| Ticket server 2 | yes | login refused | "I think it is 5.1" | probably affected |
| Test server | no | version 4.9 | "Forgot about it" | affected |
| Harbour display | no | not scanned; the vendor runs it | no answer yet | **not known** |

Three lines have an answer. The fourth has a question, a person and a time. "Not known" is a result, and it must stay visible. If you leave the line out, your manager reads "three hosts" and thinks that the search is finished.

Then make a second list: **the hosts that you looked at and removed**, with the reason. At 02:00 somebody will ask: "What about the archive server? It uses the same port." If the second list says "checked at 11:20, another program", nobody has to check it again.

## 4. Contain: small, fast, and with a way back

Choose the smallest action that closes the dangerous path now. A small action needs fewer approvals, disturbs fewer people and can be undone.

Ask four questions about each possible action:

- **How fast** does it work?
- **What does it stop** for the people who work with the system?
- **What does it destroy?** For example, memory or logs.
- **How do we undo it**, and in how many minutes?

At the ferry company, the choice was between closing the path from the internet (5 minutes of work; online tickets stop; nothing is lost; undone in 2 minutes) and switching the server off (1 minute; online tickets *and* the ticket offices stop; the memory is lost; undone in 20 minutes). The first one is slower by four minutes and better in every other column.

Two warnings.

**A closed path is closed for one direction and one way.** If you block visitors from the internet, a computer inside your network may still reach the server. If you stop connections *to* the server, connections *from* the server may still go out. An attacker who is already inside may use exactly these. Lesson S09-L03 shows how to test this.

**Containment can warn the attacker.** If somebody is in your network, a sudden change shows that you have noticed. This is one reason why the people who look for signs must know about each step before it happens. Talk to them over a channel that does not run on the systems that may be affected. If the mail server is the problem, do not discuss it by e-mail.

## 5. Look for compromise

This job belongs to the SOC, the security operations centre: the team that watches for attacks and responds to them. Your part is to tell it what to look for, where and since when.

### Look back before the notice

When did the danger begin? Not at the moment when you read the message. Attackers used the flaw before the maker knew about it. That is how the maker learned of it.

Example: the maker writes on 23 February. The first attack that it knows about was on 14 February. Then your search must start on 14 February at the latest, and better some days earlier, because this is only the first attack that *somebody noticed*.

Now compare this with the records that you have.

| | First day |
|---|---|
| First known attack | 14 February |
| Your log on the server begins | 16 February |
| **Days that you cannot see** | **14 and 15 February** |

Is there another place that holds these two days: a central log server, the firewall, a backup? If not, two days are missing, and you say so.

### Three answers, not two

People want "yes" or "no". There is a third answer, and it is very common.

| Answer | It means |
|---|---|
| **Signs found** | There are entries that no normal work and no approved change explains |
| **Nothing found, and the records are complete** | We looked at the whole time, and at all the kinds of record that we needed |
| **Cannot say** | Records are missing, for a time or for a kind of event |

"We found nothing" is worth something only together with "and this is where we looked". Nothing found in seven days of a nine-day period is the third answer, not the second.

### Strange is not yet bad

Logs are full of strange entries. A new account at 22:15 can be an attacker. It can also be a colleague who works late. So compare each strange entry with a second source: the change records, the plan of work, the person whose name is on it. Three steps help:

1. **Collect** the entries that are not part of the daily pattern.
2. **Explain** each one, with a record. "Somebody probably did an update" is not a record.
3. **Keep** those without an explanation. They are signs, and they need a person from the SOC.

Watch the clock. One system writes the time in UTC, the world's common reference time, and another one in local time. The UAE uses GST, which is UTC plus 4 hours. An entry at 21:00 UTC on Monday happened at 01:00 GST on *Tuesday*. If you forget this, you look for the wrong night shift.

### If you find signs

- **Do not repair it quietly.** Do not delete the account, and do not "clean" the server. You see one sign. You do not know the others.
- **Isolate the host, and keep it running if you can.** To isolate means to allow only the few connections that a host needs for its job, and to block all others. Here, only the people who examine it may reach it. Its memory stays.
- **Hand it over.** From now on the person who leads the incident decides about this host, also about the fix.
- **Write down who collected what, and when.** Four things for each piece of evidence: what it is, from which system, date and time, and the name of the collector.
- **Think about passwords.** If people signed in on this host, an attacker may know their passwords.

An update does not remove an attacker. It closes the window, and the visitor is still in the house. That is why a compromised server is normally built again from a clean source.

## 6. Patch, but not everywhere at once

A fix arrives on the second day. Everybody is tired and wants to install it on every host tonight. NIST warns, in its guide to patching, SP 800-40 Revision 4: "a patch might be flawed and not actually correct a vulnerability, or a patch might inadvertently disrupt the operation of other software or systems." A fix that a maker wrote in two days, under pressure, deserves this warning more than any other.

So keep the small groups, and make them faster. NIST calls the first hosts "canary assets": a small number of hosts that get the patch before the others.

At the bank, an emergency run looks like this. Here day 0 is the day on which the fix is released. For a host that cannot take the fix, day 0 stays the day on which the bank first saw the flaw.

| Time | What happens |
|---|---|
| Day 0 | Decision, change record, call-out of the people |
| Night of day 1 | One host of each group. If it works, up to half of the group |
| Night of day 2 | The rest |
| Day 3 | Every host is checked, also at the weekend |

After the first host, look at more than "the installation finished". Is the new version running? Do users get their work done? Before the installation, write down some facts about the host that matter to you. Read the same facts after it, and compare. The maker's notes tell you what should happen. Your test host tells you what does happen.

## 7. One example from public guidance

In June 2026 CISA published the directive BOD 26-04 for the federal agencies of the United States. For the most dangerous flaws, it asks these agencies to "carry out a forensic triage of the asset to assess whether the system is compromised". A **triage** is a quick first examination that decides what needs more work. **Forensic** means: done in a way that keeps the evidence usable.

The guidance to the directive, in the version of 10 December 2026, describes six steps with recommended times. It says itself that these times are not a requirement. The hours count from the moment when the flaw enters the KEV list.

| Step | Recommended time |
|---|---|
| 1. Decide what to look at | first 2 hours |
| 2. Preserve and collect evidence | hours 2 to 24 |
| 3. Install the critical patch, and make the system stable | hours 2 to 24 |
| 4. Contain and control | hours 6 to 24 |
| 5. Analyse | hours 24 to 48 |
| 6. Decide: is it an incident? | hours 48 to 72 |

Two sentences are worth remembering. "Do not alter or remediate systems prior to evidence/artifact collection when possible." And: "Premature containment can destroy vital evidence." An artifact is a trace that was left on a system, such as a file or a log entry.

You may notice that containment comes fairly late in this table. The words "when possible" are important. These steps are for one host that you examine. They do not say that you should leave a door open for six hours. Closing the path *in front of* the host changes nothing on the host.

The directive does not bind the bank or a company in the UAE. It is a good template, because it is public and somebody has thought about the order. NIST says about its own guide that organisations should use the model "that suits them best".

## Worked example

The program and its flaw are invented.

### Finding

It is Tuesday 23 February 2027, 13:00, at Al Noor Health, a fictional hospital group in Abu Dhabi. The maker of Rota Desk, the program for duty rosters, reports attacks. A person inside the network can open its web page without a password and run commands on the server. A fix is ready. The program runs on anh-srv-058, and no other host has it. Maha Idris, the IT operations manager, declares an emergency.

### Evidence

- anh-srv-058 can be reached from all office computers, and not from the internet.
- The first attack that the maker knows about was on 14 February.
- The log of the program begins on 16 February, 00:00, because it keeps only the last seven days.
- The backup of 16 February, 02:00, holds the older log, from 9 February.
- Three other kinds of record are kept for 30 days on another server: new accounts, program starts, and connections from and to anh-srv-058.
- One strange entry: on 19 February at 20:40 UTC, a new user "roster-ext2" was created. No change record names it.
- **Not confirmed:** whether "roster-ext2" belongs to the supplier, who has worked on the program before.

### Decision

At 13:20 Maha decides three things, in this order. The internal firewall closes the page for everybody except three computers of the ward planners. The Server team copies the memory and the log. Only after that, it installs the fix. The wards print the roster of this week and work with the paper until the evening.

### Action

The firewall rule works at 13:45. The copies are ready at 15:10. The team calls the supplier and asks about "roster-ext2", with the time in local time: 20 February, 00:40. The supplier confirms by e-mail that its engineer created the user that night, and sends the order that he had. The team restores the log of 9 to 16 February from the backup, and reads it. It also reads the new accounts, the program starts and the connections of the same days. This is necessary, because the flaw lets an attacker run commands on the server, and the log of Rota Desk does not show them.

The fix is installed at 17:30.

### Check

The search now covers 9 to 23 February without a gap, in all four kinds of record. One strange entry was found, and it is explained by a record from outside. The result for anh-srv-058 is "nothing found, and the records are complete". Maha writes one thing more: the supplier created a user without telling the hospital. That was not an attack, and it is still a problem to solve.

If the backup had been missing, the result would have been "cannot say for 14 and 15 February". The hospital would then have to decide whether to build the server again.

## Knowledge check

1. The maker of a program reports the first attacks for 2 June. The log of your server begins on 5 June. From 5 June until today, you find nothing strange. What is your answer to the question "Are we compromised?"

Answer: "We cannot say yet." The records from 5 June show nothing. 2, 3 and 4 June are missing. Look for another source for these days, such as a central log or a backup, and say openly which days nobody can see.

2. On a server with a known flaw you find a new administrator account that nobody can explain. A colleague wants to delete the account and install the fix, and then go on. What do you say?

Answer: No. The account is one sign, and there may be others that you have not seen. Isolate the server, keep it running, save the evidence and hand it over to the person who leads the incident. The server will normally be built again. The fix closes the flaw and does not remove an attacker.

3. An entry in a log says "Sunday, 21:30 UTC". When did it happen in Abu Dhabi, and why does it matter?

Answer: On Monday at 01:30 GST. You compare log entries with change records and work plans. If you use the wrong day, you may explain an entry with work that was done in another night.

## Key terms

- **Compromise** — An attacker has already had control of a system, or has read or changed something in it.
- **Contain** — To stop a danger from growing while it still exists.
- **Emergency log** — The list of times, events, decisions and the facts behind them, written while an emergency runs.
- **Incident** — An event that has harmed your systems or information, or that probably will.
- **Isolate** — To allow only the few connections that a host needs for its job, and to block all others.
- **SOC** — Security operations centre: the team that watches for attacks and responds to them.
- **Triage** — A quick first examination that decides what needs more work.

## Summary

- Four jobs run at the same time: find, contain, patch, look for compromise. Each one has a name behind it.
- Close the path first, then save the evidence, then change the host. If damage is happening now, stop it first.
- Look back to a time before the notice, and compare it with the days that your records cover.
- There are three answers: signs found, nothing found in complete records, and cannot say.
- **At work this week:** choose one important server. Find out how many days its logs go back, and where a second copy is. Write down the number.

## References

- *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, NIST SP 800-61 Rev. 3 (April 2025), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *BOD 26-04 Implementation Guidance* (updated 10 December 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk
