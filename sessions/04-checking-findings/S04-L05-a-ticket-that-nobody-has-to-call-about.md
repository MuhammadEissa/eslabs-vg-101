# S04-L05 — A ticket that nobody has to call about

## Overview

All the work of this session ends in a ticket. If the ticket is good, a person whom you have never met reads it once and does the right thing at night. If it is not, that person calls you, or guesses. This lesson shows what a good ticket holds, how to write the hard lines, and what to do when the ticket comes back.

## Learning objectives

- **VG101-S04-O5** Write a ticket an administrator can act on

## 1. The ticket that came back five times

On a Monday, the Server team of the bank receives this ticket. It is invented, and you will see many like it.

> **Title:** URGENT - critical vulnerabilities
> **Text:** The scan found 14 critical vulnerabilities on the file servers. Please patch as soon as possible. The scan report is attached (212 pages).

Be the administrator for a moment. It is 16:30, and you want to do this properly. What do you have to ask before you can begin? Write down your questions, and count them.

Most people find at least these:

1. Which file servers? The bank has more than 40.
2. Which program or update? "14 vulnerabilities" can be one update or fourteen.
3. Which version do you want in the end?
4. May I stop the servers? When, and who has agreed?
5. When am I finished? What will you look at?

Five questions, and each one costs a message and an answer. If each takes half a day, more than two days have gone before anything is repaired. The writer saved ten minutes and lost two days.

There is a second problem, and it is less visible. An administrator who does *not* ask will guess. He will update the servers that he thinks are meant, to the version that he thinks is right. Then the ticket is closed, and the flaw is perhaps still there.

A ticket is **actionable** when the person who does the work can start and finish it without asking the writer anything. This is the only test that counts.

## 2. What the reader needs

The bank uses a form with twelve lines. You will use it in the lab. The lines answer five questions.

| Question of the reader | Lines | A short example |
|---|---|---|
| **What** must I do, and where? | 1 work, 2 team and owner, 3 hosts, 4 findings | "Update the scan-to-mail program on three print servers" |
| **Why** is it needed? | 5 what we saw, 6 cause | "Version 2.0 was read on 11 January. No tool looks after this program" |
| **What exactly** is the target? | 7 target, 8 order and care | "2.3.1 or later. GMB-PRN02 first; if it prints for one hour, the others" |
| **When**, and how do I get back? | 9 window and approval, 10 backup and way back | "Wed 20 January, 01:05 to 04:05 GST. Way back: uninstall" |
| **When am I done?** | 11 done when, 12 who checks | "On each server, the program file shows 2.3.1 or later, and the service was started after the installation" |

Below the twelve lines there is the due date. At the bank, the vulnerability management lead adds it when all findings are in order. Session 05 is about that order.

A few lines need some thought.

**Hosts (line 3).** Write the full names, one after the other. "All print servers" changes its meaning when somebody buys a new one. "See attachment" is a second document that the reader must open at night. If there are more than about 20 hosts, attach a list, and write the *number* into the ticket. Then a missing line is noticed.

**Findings (line 4).** The administrator does not need these numbers. You do. Without them, nobody can find out later which findings this work has closed.

**What we saw (line 5).** One or two facts with a date, and not the whole report. This line builds trust. It shows that somebody looked at the host, and it gives the administrator a chance to say, "Wait, that was yesterday, I have changed it since."

**The cause (line 6).** Without it, the reader repeats what failed before. "The last two installations stopped because the program was in use" saves a whole night.

**Order and care (line 8).** Which host first? What must not happen at the same time? If two servers do the same work for each other, write that one of them must always run.

## 3. The target and the proof

Two lines decide if the ticket works: the target and "done when". Both must be so exact that two people understand the same.

| Weak | Why it fails | Strong |
|---|---|---|
| "Patch the server" | With what? Until when is it enough? | "Install version 2.3.1 or later" |
| "Update to the latest version" | Tomorrow another version is the latest | "2.3.1 or later. Repaired from 2.3.1" |
| "Install the update of January" | On this system there are three of them | "The update that brings the build to 9.1.880 or higher" |
| "Upgrade the library to 3.4", for a Linux server | 3.4 is the upstream number. It may not exist for this system | "Package release 3.1-7+deb12u6 or later, from the normal archive" |
| "Fix the setting" | Which one, and to what? | "In the mail settings, set *old encryption* to *off*, and restart the mail service" |

The versions in this table are invented. Always write **"or later"**. If a newer version appears between the ticket and the night of the work, the administrator should take the newer one. Without these two words, a careful person installs exactly the old one.

There is one exception. If a new update will appear just before the window, "or later" could mean an update that nobody has tested. The bank puts no update on a server on the day it appears. Then name the update that you want, and add one line: "Do not take the update of next Tuesday." A calendar tells you: Microsoft publishes its monthly updates on the second Tuesday.

### Done when

This line is the contract between you and the team. It names **what is read from each host after the work**. At the bank, the proof has two halves: the repaired version is there, and it is the one that runs.

- Weak: *"Done when patched."*
- Weak: *"Done when the tool shows green."* The tool knows that the installation program finished. It does not know what is running.
- Better: *"Done when the new version is installed on all servers."* The second half is missing.
- Good: *"Done when, on each of the three servers, the program file shows 2.3.1 or later, and the service has a start time after the installation."*

If the job is only a restart, do not write "install" anywhere. Then "done when" is the start time together with the version that is running.

Name the command if a wrong one is easy to take. For a Windows build, write "`winver` shows", because `systeminfo` leaves out the last part.

Also say who looks, and by when: "The vulnerability management team checks on Wednesday, before 17:00." The person who did the work is tired and proud, and should not be the only one who checks it.

### Repair this one

Here are three lines from a ticket about an invented chat program. Rewrite each one before you read on. The facts that you may use: the flaw is repaired from version 5.8; the program runs as a service with the name *chatd*; the servers are GMB-SRV061 and GMB-SRV062.

> Hosts: the chat servers
> Target: newest version of the chat program
> Done when: installed

One good answer looks like this:

> Hosts: GMB-SRV061 and GMB-SRV062 (2 hosts)
> Target: version 5.8 or later
> Done when: on each of the two servers, the program file shows 5.8 or later, and *chatd* was started after the installation

Did you write "5.8" without "or later"? Then a team that finds 5.9 has to ask you. Did you write "both servers show 5.8" and forget the service? Then an old *chatd* can go on running, and your ticket would still be closed.

The third line is longer than before. This is the one place where more words save time. The person at night reads it when the work is finished and can compare the screen with the sentence. If the two fit, the person can go home without a doubt.

## 4. The window and the way back

You will learn to plan changes in Session 06. For a ticket you need four facts, and you do not invent them. You look them up in the rules of the company.

1. **The window.** A **maintenance window** is an agreed time in which a team may change or restart hosts. Write the date and both times, with the time zone. For a window after midnight, write the date of the morning: "Wednesday 20 January, 01:05 to 04:05 GST", and not "Tuesday night".
2. **The limit.** Some groups of hosts may never be changed all at once, because the others must carry the work.
3. **The approval.** Who must agree, and how many days before? Count the days on a calendar. If the rule says "3 working days" and today is Thursday, then Friday, Monday and Tuesday are the three days, and the work can start on Tuesday night at the earliest.
4. **The way back.** What does the team do if the service does not work after the change? There must be a good backup *before* the work, and one sentence about the way back. For a server this is often the removal of the update, or the return to a **snapshot**, a saved state of the whole server from just before the change.

If you do not know one of these facts, do not leave the line empty. Write: "Window: to be agreed with the owner of the service, IT Service Desk, by Friday." An empty line looks like "none", and this is dangerous.

Sometimes the next normal window is far away, and the hosts can be reached from the internet. It is not the job of the ticket to decide this alone. Write the normal window, and tell the person who leads the work today, so that she can request an **emergency change**, a change on any night with a faster approval. At the bank, the change manager and the CISO approve it, by phone, and only for the most urgent class of findings. The CISO is the head of information security. If they agree, the host gets its own ticket with its own night.

## 5. How it sounds

Read these two sentences. Both ask for the same thing.

> *"You have failed to update three print servers. This must be fixed immediately."*

> *"Three print servers have version 2.0 of the scan-to-mail program. No tool looks after this program, so nobody could know. The target is 2.3.1."*

The first one starts a discussion about guilt. The second one starts the work. A ticket is read by a person who has other tickets, and who will read the next one from you with the feeling that this one left behind. Three simple habits help:

- **Facts first, no adjectives.** "Urgent", "critical" and "dangerous" are in every ticket, and so they say nothing. A date says more.
- **No fear and no jokes.** You are asking a colleague for work at two o'clock at night.
- **One ticket, one group.** If the ticket has two different jobs, one of them will be done and the other forgotten, and the ticket will be closed.

There is one more habit that costs nothing: thank people for the hard part, and name it. "The two servers must be done one after the other, and this makes the night longer for you" shows that you know what you ask for.

Keep it short. All twelve lines fit on one page. A second page is not read at night.

### When it comes back

Sending the ticket is not the end. Three answers are common.

**"This is not true for my server."** Good. Do not defend yourself. Ask for the fact, look at it, and change your result if the fact is right. Administrators often know something that no scan can see.

**"I cannot do it on this date."** Ask for the first date on which it is possible, and write it down with the reason. If it is later than the due date, it is no longer a matter between the two of you. The owner of the service must know it.

**"Done."** Thank the team, and check. The ticket is closed when the proof of line 11 is there, and not when the message arrives. If the proof is missing on one of three servers, two are done and one is open. Do not close the ticket and open a new one for the third. The clock for this server never stopped.

### Look at your tickets once a month

Your tickets are also evidence about you. Take the last ten and read what happened after you sent them. How many came back with a question? Which line was it about? If it was line 9 four times, you do not know the windows well enough, and one talk with the change manager will help more than ten apologies. If the teams ask about the target, you probably write upstream numbers for Linux servers.

Keep one good ticket as a model for each kind of work: one for an installation, one for a restart, one for a device that has a twin. The next time, you change the names and the numbers, and you read each line again with care. The danger of a model is the line that you forgot to change. An old date in line 9 is the most frequent mistake, so check it last.

## Worked example

The program, the flaw and the versions are invented.

### Finding

On Monday 11 January 2027 the analyst has one group ready: "Scan-to-mail program older than 2.3.1 on the two print servers GMB-PRN01 and GMB-PRN02". There are four confirmed findings, two on each server. They have the numbers F-20011 to F-20014.

### Evidence

- Version 2.0 was read from the program file on both servers on 11 January.
- The program is not in any update tool. Somebody installed it by hand in 2023.
- The owner of the service is the IT Service Desk. The Server team makes the changes.
- If one print server is down, the other one takes over its printers.
- Rules: Windows servers can be changed on Wednesdays from 01:05 to 04:05 GST. The approval needs 3 working days.

### Decision

One team, one kind of work, one cause: one ticket. The three working days are Tuesday, Wednesday and Thursday. The first window after them is Wednesday 20 January.

### Action

She fills in the form.

```text
 1. Work: update the scan-to-mail program on 2 print servers, by hand
 2. Team: Server. Must agree: IT Service Desk (owner)
 3. Hosts: GMB-PRN01, GMB-PRN02
 4. Findings: F-20011, F-20012, F-20013, F-20014
 5. Seen: program file version 2.0 on both, read on 11 January 2027
 6. Cause: installed by hand in 2023; no tool looks after this program
 7. Target: version 2.3.1 or later, from the maker's own page
 8. Order: GMB-PRN02 first. Send one test page by mail. Only then PRN01.
    One of the two must always run
 9. Window: Wed 20 January 2027, 01:05 to 04:05 GST. Approval: change
    manager and IT Service Desk, asked on 11 January
10. Before: backup of the evening is good; snapshot at the start.
    Way back: return to the snapshot
11. Done when, on EACH server: the program file shows 2.3.1 or later, and
    the service was started after the installation
12. Check: vulnerability management team, Wed 20 January, before 17:00
```

### Check

She gives the ticket to a colleague from another team and asks: "Could you do this tonight?" He finds one gap: which mail address should the test page go to? She adds it. The reading took him two minutes, and it saved a call at 02:00.

On 20 January both servers show 2.3.1, with start times of 01:50 and 02:35. The four findings are closed with these facts. The cause is still there: no tool looks after the program. This is a second note, for the lead of the Server team.

## Knowledge check

1. A ticket says: "Done when the update tool reports success on all hosts." What is wrong, and how do you write it better?

Answer: The report of the tool is not a proof. It does not show what is running. Better: on each host, read the repaired version or a later one, and a start time after the installation.

2. Why does a ticket name the cause, if the administrator only has to install something?

Answer: The cause often decides how to install it. If the last attempt failed because a password had expired or the program was in use, the same installation will fail again.

3. A rule asks for 3 working days. You send the ticket on Wednesday 13 January 2027. The window is every Tuesday night, which means Wednesday from 01:05. What is the first possible date?

Answer: The three working days are Thursday 14, Friday 15 and Monday 18 January. The next window is Wednesday 20 January, from 01:05.

## Key terms

- **Actionable** — Of a ticket: the person who does the work can start and finish it without asking the writer anything.
- **Emergency change** — A change that uses a faster approval and any night, because waiting for the normal window is too dangerous.
- **Maintenance window** — A planned time in which changes to a system may be made.
- **Snapshot** — A saved state of a whole server, to which it can return if a change goes wrong.

## Summary

- A ticket is good if nobody has to call about it. Test it with a colleague before you send it.
- Write full host names, one exact target with "or later", and the cause.
- "Done when" names what is read from each host: the repaired version, and that it is running.
- Look up the window, its limit, the approval and the way back. Never leave these lines empty.
- **At work this week:** take the last ticket that you wrote or received. Count the questions that somebody had to ask about it.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
