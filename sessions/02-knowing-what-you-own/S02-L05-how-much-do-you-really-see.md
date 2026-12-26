# S02-L05 — How much do you really see?

## Overview

"The agent is on 100 per cent of our servers." Is this true, and how would you know? A coverage figure is a division, and most wrong figures come from the lower number. This lesson shows how to choose it, how to calculate coverage by hand, and what no percentage can tell you.

## Learning objectives

- **VG101-S02-O5** Measure inventory coverage

## 1. One console, two percentages

All numbers in this lesson are invented for practice. They do not describe the bank's real position.

At Gulf Meridian Bank, the Endpoint team reports to the CISO, the most senior person responsible for security: "The agent runs on 100 per cent of the servers in room 2." The console shows ten servers, and all ten are green. It looks like perfect work.

Mariam Qasim counts the servers in this room on her reconciled list. There are 16.

| Who reports | Calculation | Result |
|---|---|---|
| The Endpoint team | 10 green servers ÷ 10 servers in the console | 100 per cent |
| Mariam | 10 servers with a working agent ÷ 16 servers on the list | 62.5 per cent |

Nobody has lied. Both divisions are correct. The team divided by the servers that the console *knows*. The console cannot know a server on which the agent was never installed. So it compares itself with itself, and the result is always close to 100.

The CISO must decide whether to pay for a week of installation work. With the first number she says no. With the second she says yes. Which number is the right one for her decision? The second, because her question is about the servers of the bank, and not about the servers in the console.

This is the most important sentence of the lesson: **a source must not provide its own lower number.**

## 2. The division

**Coverage** is the share of the hosts that a scan or a list should include that it really does include. The bank writes it in this way:

> Coverage of a source: the hosts on the reconciled list that the source also shows, divided by all hosts on the reconciled list that the source should show.

The number above the line is called the **numerator**, and the number below the line the **denominator**. Both have a condition that people forget.

- **Above the line: hosts on the list.** An entry for a machine that no longer exists does not count, even if the source shows it. Otherwise dead entries improve your figure.
- **Below the line: hosts that the source *should* show.** A Linux server that nobody can join to the domain is not a gap of the directory.

Now an example with small numbers. After the reconciliation, a department has 25 hosts: 12 Windows servers in the domain, 8 Linux servers and 5 network devices. The console of the endpoint agent has 13 rows. The agent is planned for all Windows servers, and for nothing else.

Mariam looks at the 13 rows one by one:

| Rows | What they are |
|---|---|
| 9 | Windows servers on the list, with contact this month |
| 1 | A Windows server on the list, last contact four months ago |
| 1 | A second row for a server that was installed again |
| 2 | Servers that were retired last year |

What is the coverage? Try it before you read on.

- *13 ÷ 12 = 108.3 per cent* counts rows. A result above 100 is a clear sign that something is counted twice, or is dead.
- *10 ÷ 12 = 83.3 per cent* counts a server that has been silent for four months. An agent that does not talk protects nobody.
- *9 ÷ 12 = 75.0 per cent* is right. Nine hosts on the list are really shown, of twelve that should be.

Three servers are missing: the silent one, and two that have no row at all. Now the figure leads to work: three names for the Server team.

### Rows are not hosts

The first wrong answer above is very common, because a console shows its number of rows in large letters. One host can have several rows: after a new installation, with two addresses, or in two scans. And one row can belong to no living host. Before you divide, change rows into hosts. You did exactly this in the second lesson.

## 3. Choose the lower number on purpose

What should the denominator be? There is more than one honest answer, because there is more than one question.

| Question | Denominator | Result in our example |
|---|---|---|
| Does the agent work where we planned it? | The 12 Windows servers | 9 ÷ 12 = 75.0 per cent |
| How much of the department can we watch with the agent? | All 25 hosts | 9 ÷ 25 = 36.0 per cent |

The first figure measures the work of a team. The second one shows how much the bank sees with this tool. If you report only the first one, a reader may believe that 75 per cent of all hosts are watched. If you report only the second one, the team looks bad for hosts on which the agent cannot run. So give the figure with its denominator **in words**: "9 of the 12 Windows servers". Never give a percentage alone.

### Hosts that you leave out

Somebody will ask you to take hosts out of the denominator. "This one belongs to a supplier." "That one is only a test." Some of these requests are right. Each one makes the figure better, so each one needs a rule:

1. The reason is written down, and it is a reason about the *source*, for example "the contract does not allow an agent".
2. The hosts are named, and their number is reported beside the figure.
3. Somebody looks at them again on a date.

"9 of 12, and 13 hosts on which the agent cannot run" is honest. "75 per cent" with the 13 hosts in a footnote that nobody reads is less so. "It never answers, so we removed it" is not a reason. It is the gap itself.

### Two figures do not add up

The same department has a second figure. The scanner reaches 10 of the 12 Windows servers, which is 83.3 per cent. The agent shows 9 of the 12. How many of the 12 does *at least one* of the two show?

You cannot know this from the two percentages. Perhaps the scanner misses two servers that the agent shows. Perhaps the same servers are missing in both. You must compare the names:

| | Scanner shows it | Scanner misses it |
|---|---|---|
| **Agent shows it** | 8 | 1 |
| **Agent misses it** | 2 | 1 |

Add the cells. The agent shows 8 + 1 = 9, and the scanner shows 8 + 2 = 10. At least one of them shows 11 of the 12. One server is seen by neither. It is on the list only because the directory saw it this month.

This last cell is the most interesting one in the table. A server without an agent and without a scan can have any flaw, and nobody would know. The two single figures, 75.0 and 83.3 per cent, do not show that it exists. So when you have two sources, always ask for the names that are missing in **both**.

### What a small number does to a percentage

If a group has 4 hosts, one host is 25 per cent. The figure jumps from 75 to 100 when one laptop comes back from holiday. For small groups, give the count and the names, and leave out the percentage.

## 4. From the figure to the gap

A coverage of 75 per cent is not a result. It is the beginning of a list. For each missing host, ask *why* the source does not show it. The reasons lead to different work.

| Reason | What you see | Who must act |
|---|---|---|
| It was never there | No row at all | The team that installs or plans the source |
| It stopped | A row with an old date | The administrators of the host: the program, the network or the host may have a problem |
| It was not possible to look | A row that says that the login failed, or a network that no scan covers | The team that runs the scanner |
| It is new | Bought last week | Nobody yet. Set a time by which new hosts must appear |
| The list is wrong | The host was retired yesterday | You |

The first two look the same in the figure, and they need different people. This is why the date of the last contact is so useful. "No row" means that the work never happened. "An old row" means that it once worked, and something changed.

### Gaps are not spread evenly

Look also at *where* the gaps are. Suppose that two departments each have 100 hosts, and in each the scanner misses 5. The first one misses five laptops of people on holiday. The second one misses all five servers of its payment service, because a firewall blocks the scanner. Both have 95.0 per cent. Only one of them has a serious problem.

So never report one total alone. Divide it into groups that mean something, such as servers, workstations and network devices, or Critical hosts and all others. The bank asks one question first: *is any Critical or internet-facing host among the missing ones?*

## 5. What coverage cannot tell you

Even a careful figure has limits. Name them before somebody else does.

**It cannot show a host that no source has seen.** The denominator is your reconciled list. A host that is on none of your sources is not on the list. It is missing above *and* below the line, and the percentage does not change. Remember the test laptop in the small office of the first lesson: four lists, and it was on none. If all your figures are 100 per cent, you still do not know whether you have found everything.

You can make this blind spot smaller. Add a source that works in another way: the log of the service that gives out addresses, the platform for virtual machines, a walk through the building. If the new source shows ten hosts and all ten are already on your list, your trust grows. If three of the ten are new, your list was much less complete than your percentages said.

**It does not say that the source is right.** A scanner can show a host and read the wrong system. Coverage asks "Did it see the host?" It does not ask "Is what it says true?"

**It does not say that anything is protected.** An agent can report every day, and its alarms go to a mailbox that nobody reads. Coverage is a condition for the rest of the work. It does not replace the work.

**It is true on one day.** Hosts come and go. A figure without a date is not finished.

### Which target?

People will ask you for a target, for example "95 per cent". There is no number that is right for everybody. Choose one for each source and each group, and choose it from the harm. For internet-facing servers, a single missing host can be too much, so the target is "all, and every exception has a name". For laptops, 95 per cent may be a good result, because some are always away. More useful than the target is the direction, with the same denominator every month. If you change the denominator, say so, and calculate the old month again.

The denominator can also change by itself. Suppose that the department receives two new Windows servers in January, and that nobody has installed the agent on them yet. The figure falls from 9 ÷ 12 = 75.0 per cent to 9 ÷ 14 = 64.3 per cent. The team did nothing worse than before. A reader who sees only the percentages will ask what went wrong. A reader who sees both divisions understands at once: nine servers as before, and two new ones that need the agent.

## 6. Report it in five lines

A coverage report does not need a dashboard with twenty circles. It needs five lines. Here is one for the department in this lesson:

```text
Source:     Endpoint agent, export of 8 January 2027
Coverage:   9 of the 12 Windows servers = 75.0 per cent
Not planned: 13 hosts (8 Linux servers, 5 network devices)
Missing:    1 silent since September (administrators check it),
            2 never installed (Server team, by 22 January)
Limit:      counts only hosts on the reconciled list of 31 December
```

Look at what the reader can do with it. They can repeat the division. They know which day it was. They see who works on the gap, and until when. And the last line tells them what the figure does not promise.

Compare this with the sentence from the beginning: "The agent runs on 100 per cent of the servers." It is shorter and sounds better, and nobody can do anything with it.

## Worked example

### Finding

On Friday 8 January 2027 the scanning engineer reports for one network of the bank: "The scan covers 100 per cent: 52 of 52 addresses answered." Dina Khoury, the change manager, wants to use this sentence in a report. She asks Mariam whether it is true.

### Evidence

- The scan was given a list of 52 addresses. All 52 answered.
- The reconciled list has 50 hosts in this network.
- Three of the 52 addresses belong to one server that has three addresses. So the scan reached 50 different hosts.
- Comparing the names shows that 47 of these 50 are on the list. The other three are unknown.
- So three hosts of the list were not reached. All are GMB-SRV servers that got new addresses in December. The address list of the scan is from October.
- **Not confirmed:** what the three unknown hosts are.

### Decision

"100 per cent" is wrong, although every number in the sentence is right. The engineer divided by the addresses that the scan was *given*. The question is about the hosts of the bank. For the 50 hosts on the list, the coverage is 47 ÷ 50 = 94.0 per cent. Also, the list itself may be too short: three hosts answered that nobody knows. If all three belong to the bank, the list has 53 hosts, and the coverage is 50 ÷ 53 = 94.3 per cent.

### Action

Mariam gives Dina this sentence: "On 8 January the scan reached 47 of the 50 known hosts in this network, and 3 hosts that we do not know yet." The engineer scans the three new addresses, and takes the address list from the reconciled list from now on. Two questions go to the network team: which devices are the three unknown hosts, and who connected them?

### Check

The next scan reaches the three servers. The three unknown hosts are either on the list with an owner, or disconnected. The number of 52 addresses is not used as a denominator again. If the engineer reports "100 per cent" next month, Mariam asks one question: "Of what?"

## Knowledge check

1. A console shows 55 rows. The list has 50 hosts that should run the agent. Somebody reports a coverage of 110 per cent. What happened, and what do you do first?

Answer: Rows were counted in place of hosts. Some rows are second entries, or belong to machines that no longer exist. First match the rows to the hosts on the list. Then count the hosts that made contact in the agreed period.

2. A team removes six servers from the denominator, "because the scanner can never log in there". The coverage rises from 88 to 100 per cent. Is this correct?

Answer: No. The failed login is the gap that the figure should show. A host may be left out if the source is not meant for it, with a written reason and a named list, and not because the source fails there.

3. All your sources have a coverage of 100 per cent. A visitor asks: "So you know every device in the building?" What is your answer?

Answer: No. The figures count only hosts on our list, and a host that no source has seen is not on it. To test this, we need a source that works in another way, such as a walk through the building or the log of the service that gives out addresses.

## Key terms

- **Coverage** — The share of the hosts that a scan or a list should include that it really does include.
- **Denominator** — The number under the line of a division; it says what the 100 per cent are.
- **Numerator** — The number above the line in a division: here, the hosts on the list that the source really shows.

## Summary

- Coverage is hosts on the list that a source shows, divided by hosts on the list that it should show.
- Count hosts, and not rows. Old dates and retired machines do not count.
- A source must not provide its own denominator. Always say in words what you divide by.
- Look at each missing host: never there, stopped, blocked, new, or an error in the list.
- **At work this week:** take one percentage from a report, and find out what the number below the line is.

## References

- *SP 800-40r4: Guide to Enterprise Patch Management Planning*, section 3.2, NIST: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *CIS Critical Security Control 1: Inventory and Control of Enterprise Assets*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls1/
