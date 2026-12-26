# S04-L04 — Many findings, few jobs

## Overview

A team cannot work with a list of findings. It works with jobs. This lesson shows how to turn confirmed findings into groups, so that each group is one job for one team. The key is a question that scanners do not ask: why is the repair not there?

## Learning objectives

- **VG101-S04-O4** Group findings by root cause and fix

## 1. Twelve lines before lunch

It is 11:00. These twelve confirmed findings are on your screen, and at 11:30 you talk to the team leads. All programs and flaws are invented.

| No. | Host | Finding | What the evidence says |
|---|---|---|---|
| 1 | GMB-SRV011 | Report tool: flaw A | Version 3.1; the tool was never told to update this server |
| 2 | GMB-SRV011 | Report tool: flaw B | The same |
| 3 | GMB-SRV012 | Report tool: flaw A | Version 3.1; the same reason |
| 4 | GMB-SRV012 | Report tool: flaw B | The same |
| 5 | GMB-SRV013 | Report tool: flaw A | Version 3.4 is on the disk; the service runs since October and still works with 3.1 |
| 6 | GMB-SRV013 | Report tool: flaw B | The same |
| 7 | GMB-WKS-B03-011 | Drawing program: flaw C | Old version; the user has been abroad since November |
| 8 | GMB-WKS-B03-012 | Drawing program: flaw C | The same |
| 9 | GMB-SRV020 | Old encryption allowed | A setting from 2019 |
| 10 | GMB-SRV021 | Old encryption allowed | The same setting |
| 11 | GMB-SRV022 | Old encryption allowed | The same setting |
| 12 | GMB-SRV020 | Old encryption allowed, second service | The same setting, which counts for both services |

How many jobs are these? Think for a moment and write down a number.

If you count findings, you say 12. If you count flaws, you say 4. If you count hosts, you say 8. None of these numbers helps a team lead. He wants to know what his people must do.

The answer is **four jobs**:

| Job | Findings | Work |
|---|---|---|
| Report tool, no update | 1 to 4 | Install 3.4 on two servers |
| Report tool, not restarted | 5 and 6 | Restart one service |
| Drawing program | 7 and 8 | Reach two laptops that are away |
| Old encryption | 9 to 12 | Change one setting on three servers |

Look at findings 1 and 5. They have the same title, the same flaw and the same colour in the report. Still, they are not in the same job. One needs an installation, and the other needs one restart that takes two minutes. If you put both into "update the report tool", somebody will install 3.4 on GMB-SRV013 again, where it already is. The finding will still be there the next day, because the service was not restarted.

## 2. Three words: symptom, cause, fix

When a doctor sees a rash, the rash is a sign of something. The doctor asks what is behind it. A finding is also a sign.

- The **symptom** is what the scanner reports: an old version, a wrong setting.
- The **root cause** is the reason why this state exists here. "The service was not restarted." "The update tool does not know this server." In the lab and in tickets we often say only "cause".
- The **fix** is the piece of work that closes the finding.

**Grouping** means putting all the findings together that one fix closes. At the bank there is one more condition. Findings belong into one group if **the same team closes them with the same work, for the same cause**.

Why the cause, if the work is what counts? Because the cause decides which work really helps. Take three servers with the same old version:

| Server | Cause | The work that helps | The work that does not help |
|---|---|---|---|
| X | The update was never offered | Add the server to the tool, and install | Press "install again" |
| Y | The installation stopped with an error | Find and remove the error, then install | Add the server to the tool |
| Z | The new version is on the disk, but the service still starts from the old folder | Change the start folder, and restart | Install |

The scanner prints three identical lines. If you send "please update X, Y and Z", the team does the same thing three times. One server is fixed, and two come back to you next week. And the team begins to believe that the scanner is wrong.

## 3. How to find the cause

You ask "why" until the answer is something that a person can change. In practice you need two or three steps, and the evidence usually gives them.

> GMB-SRV013 has the flaw. **Why?** The old version is running. **Why?** The service started before the update came. **Why was it not restarted?** The tool installs, and nobody was told to restart.

You can stop here. The first "why" leads to the fix for today: restart. The last one leads to something larger: who tells somebody to restart? You need the first for the ticket. The last is for a talk with the team lead, and it can prevent the next ten findings.

When the repair is not on a host, the reason is nearly always one of these:

| Cause | How you recognise it | Who can change it |
|---|---|---|
| No tool looks after this program or host | The host is missing in the tool, or no package was ever made | The team that runs the tool |
| The installation failed | An error in the history, always on the same date | The patching team |
| Installed, but not running | The start time is before the installation | The patching team, with the service owner |
| Somebody stopped it on purpose | A note that updates are on hold, with a date | The person who did it, or the owner |
| The tool cannot reach the host | The last contact is weeks ago | The team that looks after the host |
| It is nobody's job | No owner in the inventory | The head of the department |
| There is no repair | The maker says so, or support has ended | The owner, by replacing or protecting it |

Do not guess the cause from the title. Read the history of the host. An error message is worth more than ten opinions, because it often names the problem in plain words.

If you cannot find the cause, write "cause not known". Do not invent one. Then the first line of the ticket is "find out why", and this is honest work too.

## 4. Four rules for good groups

**Rule 1: one team.** If two teams must act, make two groups, even if the flaw is the same. The Endpoint team cannot restart a server.

**Rule 2: one kind of work.** Ask: could one person do all of these with the same steps, one after the other? If yes, it is one group. If some hosts need an additional step, for example an error that must be removed first, make a second group.

**Rule 3: many flaws are no problem.** A new version closes all flaws that were repaired up to that day. Fifteen different CVE IDs on one server can be one job. Look at the highest version that is needed. If flaw A is repaired from 3.2 and flaw B from 3.4, the job is "3.4 or later", and never "3.2 for A".

**Rule 4: the number of findings says little.** A group with 40 lines can be one click. A group with a single line can be the replacement of a server. Write down for each group the number of **hosts** and the kind of work. The number of lines may stand beside it, but it says nothing about the effort and nothing about the danger.

### When to split a group again

Sometimes a group is right and still too large for one ticket. Split it if

- there are many hosts and many service owners, and waiting for one of them would stop all the others;
- the hosts can only be changed in different time windows;
- one host must go earlier than the others, for example because strangers can reach it and somebody has approved a night for it alone.

Do not split only because the owners differ. Four hosts with two owners and one common window fit into one ticket. Name both owners in it.

Give the parts the same group name with a number: "report tool 1 of 2". Then everybody can see that they belong together, and one part does not get lost.

### When not to merge

People like short lists, so there is a pressure to make groups larger than they are. "All Windows things" is not a group. "Everything on GMB-SRV013" is not a group either, if one part is a restart and another part is a decision about an old program. The test is always rule 2: the same steps, by the same people. If the description of the group needs the word "or" in the middle of the work, it is probably two.

## 5. One cause can be larger than the list

A cause does not know which hosts you scanned. Suppose that three servers could not install an update because a certificate of the update tool had expired. A certificate is a digital proof of identity, and it has an end date. The list shows three servers. But the certificate is the same everywhere. How many other servers are waiting for their next update, with the same problem?

So ask one more question for each group: **who else has this cause, and does not have a finding yet?** Then there are two pieces of work:

- close the findings of today, on the hosts in the list;
- remove the cause, so that it does not make new findings next month.

The first one goes to the team as a ticket. The second one often has another owner and needs more time. Write it down separately. If you hide it in the ticket for the three servers, the ticket will stay open for months, or somebody will close it when the three servers are done, and nobody will ever look at the certificate.

There is also a small calculation that convinces managers. Suppose the certificate stops the updates on 60 servers, and each month brings 2 new findings on each of them. That is 120 new lines a month. One hour of work on the certificate prevents them all. Nobody sees this in a list that is ordered by findings. In a list that is ordered by causes, it is the first line.

## Worked example

The programs and the versions are invented.

### Finding

On Friday 15 January 2027 the analyst has 9 confirmed findings for the Server team. All of them are about the program "Meridian File Sync", older than 7.2. They are on six servers: GMB-SRV041 to GMB-SRV046. Three servers show two flaws each. The other three show one flaw each.

### Evidence

- **SRV041, 042, 043:** version 6.9. The history of the update tool shows no attempt. These servers were built in December and are not in the tool's list.
- **SRV044, 045:** version 6.9. The history shows "stopped: the program is in use" on 5 January and again on 12 January.
- **SRV046:** version 7.2 is on the disk. The service has been running since 2 December. The installation was on 12 January.
- One flaw is repaired from 7.0 and the other from 7.2.

### Decision

Three groups, although all nine findings have the same program and the same team.

| Group | Servers | Cause | Fix |
|---|---|---|---|
| Sync 1 | 041, 042, 043 | Not in the list of the tool | Add them to the tool, install 7.2 or later |
| Sync 2 | 044, 045 | The program was in use at the time of the installation | Stop the service first, install 7.2 or later, start it |
| Sync 3 | 046 | Installed, not restarted | Restart the service |

The target is 7.2 for all, because it closes both flaws. 7.0 would leave one open.

### Action

She sends three short tickets to the same team lead. For Sync 1 she writes a second note to the person who builds new servers: "New servers do not come into the list of the update tool. Which others were built since December?"

### Check

The answer comes on Monday: five servers were built, and not three. The other two have no finding yet, because the program is not on them. They would have missed the next Windows update. The cause was larger than the list, and the list would not have shown it.

## Case

Al Noor Health is a fictional hospital group in Abu Dhabi. On Monday 25 January 2027 Maha Idris, the IT operations manager, asks you to bring order into eight confirmed findings. The programs and the flaws are invented.

| No. | Host | Finding | Evidence |
|---|---|---|---|
| 1 | anh-clin-02 | Image viewer older than 5.4 | Version 5.1. Tool: "failed, no permission to write into the program folder" |
| 2 | anh-clin-03 | Image viewer older than 5.4 | Version 5.1. Tool: "failed, no permission to write into the program folder" |
| 3 | anh-clin-10 | Image viewer older than 5.4 | Version 5.4 on the disk since 14 January. Running since 20 December: 5.1 |
| 4 | anh-pha-02 | Image viewer older than 5.4 | Version 5.1. The server belongs to a vendor, and the hospital may not change it |
| 5 | anh-wks-adm-007 | Image viewer older than 5.4 | Version 5.1. Tool: last contact 30 November |
| 6 | anh-wks-adm-009 | PDF tool older than 11 | Version 10.2. Tool: last contact 2 December |
| 7 | anh-clin-02 | Image viewer older than 5.2, another flaw | Version 5.1 |
| 8 | anh-clin-10 | Image viewer older than 5.2, another flaw | Running: 5.1 |

The Server team looks after the servers whose names start with `anh-clin-`. The Endpoint team looks after the workstations, whose names start with `anh-wks-`.

1. Make the groups. For each one, name the team, the cause, the fix and the findings.
2. A colleague suggests one ticket: "Update the image viewer everywhere." Name two hosts where this ticket goes wrong, and say what would happen there.
3. Which group has a cause that is probably larger than these eight lines? What do you ask, and whom?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The groups.** There are four.

| Group | Team | Cause | Fix | Findings |
|---|---|---|---|---|
| A | Server | The tool may not write into the program folder | Correct the permission, install 5.4 or later | 1, 2, 7 |
| B | Server | Installed on 14 January, not restarted | Restart the viewer service | 3, 8 |
| C | The vendor, through the pharmacy manager | The hospital may not change this server | Ask the vendor for the update and for a date | 4 |
| D | Endpoint | The two workstations have had no contact with the tool for weeks | Bring back the contact, then both programs are updated | 5, 6 |

Group D may surprise you: two different programs in one group. The work is the same for both. Somebody finds the two computers and repairs the connection to the tool, and then the tool does the rest. If you made two groups here, because you expected two different installations, your answer is not wrong. But ask yourself which work comes first.

**2. One ticket for everything.** On anh-clin-10, the team would install 5.4 again, and it is already there. The finding stays until somebody restarts the service. On anh-pha-02, the team may not work at all. It either stops, or it changes a pharmacy server against the contract. On anh-clin-02 and 03, the same error would come again, because the ticket does not mention the permission.

**3. The larger cause.** Group A and group D are both good answers. For A, ask the lead of the Server team: "On how many other servers has the tool no permission to write into the program folder?" For D, ask the Endpoint team for a list of all workstations with a last contact more than two weeks ago. For D, the list will probably be long, because computers of the hospital travel, stay in cupboards or are repaired.

## Knowledge check

1. Ten servers have the same old version. On seven, the installation failed with the same error. On three, it was never started, because they are missing in the tool. How many groups are there?

Answer: Two. The program and the team are the same, but the work is different: remove the error and install, or add the servers to the tool and install.

2. One server has 15 findings with 15 different CVE IDs. All are repaired by one new version of the same program. The highest one is repaired from 9.6. What do you write as the target?

Answer: One group, and the target "9.6 or later". One installation closes all 15.

3. A manager says: "Group K has 80 findings and group M has one, so K comes first." What do you answer?

Answer: The number of lines says nothing about the effort or the danger. K can be one automatic update, and M can be an old system that must be replaced. First look at the hosts, the work and how serious the findings are.

## Key terms

- **Fix** — In this course, one piece of work that closes one or more findings, such as one update, one change of a setting or one replacement.
- **Grouping** — Putting all the findings together that one fix closes.
- **Root cause** — The reason why a flaw is still on a host, such as an installation that failed or a restart that did not happen.
- **Symptom** — What the scanner reports, such as an old version or a wrong setting.

## Summary

- A team works with jobs. One group is the same work, by the same team, for the same cause.
- The same finding on two hosts can need two different jobs. Different findings can need only one.
- Ask "why is the repair not there?" and read the answer in the history of the host.
- Ask who else has the same cause. Write this work down separately.
- **At work this week:** take one product with many findings. Count the causes, and compare this number with the number of lines.

## References

- *Technical Guide to Information Security Testing and Assessment* (section 7.3, on finding the causes), NIST SP 800-115 (September 2008), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/115/final
- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
