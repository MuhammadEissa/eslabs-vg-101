# S04-L02 — Proof without an attack

## Overview

You have read what the scanner saw. Now you must decide if it is true. This lesson shows how to confirm or reject a finding from evidence alone, which evidence is strong enough, and what to write when the evidence is not enough. You never need to use the flaw to know that it is there.

## Learning objectives

- **VG101-S04-O2** Confirm or reject a finding without exploiting it
- **VG101-S04-O1** Read a finding critically: plugin output, version logic, evidence

## 1. "Give me five minutes, then we know"

It is Thursday, 15:20. A finding says that a program on GMB-SQL03, a database server of the bank, has a serious flaw. The version in the report is doubtful. A colleague leans over: "There is a tool on the internet for this one. I run it against the server. If it works, the flaw is real. Five minutes, and we know."

You are responsible for the answer. Do you let him?

Think about what can happen, and count.

- **The tool works.** The server now runs somebody else's code. Is the database still correct? Nobody knows. You must now treat your own server as attacked.
- **The tool stops the service.** Many flaws are errors in memory, and touching them makes the program stop. 200 people cannot work, on a Thursday afternoon, because of a test.
- **The tool fails.** This feels like good news, and it proves nothing. Perhaps the tool was made for another version. Perhaps a protection stopped this one attempt and not the next.

Two of the three results are bad, and the third gives no answer. There is also a fourth problem: a tool from the internet does what its author wants, and you have not read it.

So the bank's rule is short: **a finding is confirmed from evidence, never by using the flaw.** To use a flaw is called **exploiting** it. There are people who do this as their work. They have a written contract, a fixed time and a plan for the damage. That is another job, and it answers another question.

The better way often takes five minutes too. You read what is on the server.

## 2. Four questions that make a proof

For nearly every finding, the proof has the same four parts.

1. **Is this the right host?** The scan may know only an address. Which host had this address on that day? Several hosts can share one address on the outside.
2. **Is the flawed version there?** Read the exact version on the host itself: a file, a package or a build number.
3. **Is it the one that runs?** A new version on the disk does not help while the old one is still working in the memory.
4. **Is the flawed part there, and is it on?** Many flaws sit in one part of a large program. If this part was never installed, the flaw is not on this host.

For the fourth question, read the notice of the maker. If it names an optional part or a setting, look for it on the host. If it names none, the flaw is in a part that is always there, and the answer is "yes".

To confirm a finding, you need a "yes" to all four. To reject it, one clear "no" is enough. This sounds as if rejecting were the easy way. It is not, because the "no" must be a fact that you can show.

Look at this example with an invented mail program. The flaw is in its calendar part and is repaired from version 6.3.

| Question | What was read on the host today | Answer |
|---|---|---|
| Right host? | Name and address fit the finding | Yes |
| Flawed version there? | Program file, version 6.1 | Yes |
| Does it run? | Started on 3 December, version 6.1 | Yes |
| Flawed part there? | The list of installed parts: mail, address book | **No calendar** |

The version is old, and the finding is still not true for this host. The person who looks only at line 2 sends a ticket for nothing. The person who writes only "calendar not used" has not proved anything: "not used" is an opinion, and "not in the list of installed parts" is a fact.

What happens if somebody installs the calendar next month? Then the finding becomes true at once. So write this condition beside your result. And mention the old version to the team anyway: it will probably need the update for other reasons.

## 3. Where the evidence lives

You do not need to be an administrator of every system. You need to know which question to ask, and what a good answer looks like.

| System | The version that is there | What is running |
|---|---|---|
| Windows | The full build number, from `winver` or from Settings, System, About | The same build number, together with the last start, from `systeminfo` |
| Linux: packages | The package list, from `dpkg -l` on Ubuntu and Debian or `rpm -q` on Red Hat | The start time of the service, and whether it still uses old files |
| Linux: the kernel | The list of installed kernel packages | Red Hat: `uname -r`. Ubuntu: the file `/proc/version_signature` |
| A program on a workstation | The version inside the program file | The time when the program was last started |
| A device such as a firewall | The version on its own status page, marked as active | The same page |

The **kernel** is the central part of an operating system. A **build number** is the exact number of one state of Windows, such as 26100.4652. The part after the point goes up with every update.

### Does the command show the whole number?

Some commands print a number that looks complete and is not. Two of them are used every day.

| Command | What it prints | What is missing | What shows all of it |
|---|---|---|---|
| `systeminfo` on Windows | `10.0.26100 N/A Build 26100` | The part after the point, which goes up with every update | `winver`: OS Build 26100.4652 |
| `uname -r` on Ubuntu | `5.15.0-91-generic` | The last part of the package release | `/proc/version_signature`: begins with Ubuntu 5.15.0-91.101-generic |

So a server that was never updated and a server that was updated yesterday print the same build in `systeminfo`. If somebody sends you "Build 26100" as a proof, ask again. On Red Hat, `uname -r` prints the whole release of the kernel.

On Windows, one number answers two questions, because the running system reports its own build. If the update is installed but the server was not restarted, the running system still reports the old number. On Linux, you must ask twice, because the package list talks about the disk and not about the memory.

### Put the times in order

Often you have two times and must draw one conclusion from them. Here are three servers with the same invented update, version 3.5 of a service. All three have 3.5 on the disk.

| Server | Update installed | Service last started | Which version is running? |
|---|---|---|---|
| A | Tuesday 23:10 | Tuesday 23:15 | 3.5. It started after the installation |
| B | Tuesday 23:10 | 4 November | The old one. It started before the new files came, and it has not looked at them since |
| C | Tuesday 23:10 | not known | Cannot tell yet. Ask for the start time |

A program reads its files when it starts, and then it works from the memory. So the question is always the same: **which came first, the installation or the start?** If the start is earlier, the old version is still at work, whatever the disk says. Server B has a flaw that is open today, and the package list looks perfect.

Notice server C. You have good evidence for the disk and none for the memory. Half of a proof is not a proof. It is a good question, and you already know which one.

### What is not a proof

Some things look like evidence and are only promises:

- *The tool says "installed".* It says that an installation program finished. It often does not know if the host was restarted.
- *The ticket is closed.* Somebody clicked a button.
- *"We always update on Tuesday."* That is a plan.
- *The vendor wrote a letter.* A letter that names no version says that the vendor feels good.

None of them is a lie. But none of them was read on the host. Good evidence has four marks: it comes **from the host itself**, it shows **the exact value**, it has **a date**, and **another person can read it again**.

## 4. Four results, and what a mistake costs

At the bank, a checked finding gets one of four results. The words are the bank's choice, and other companies use other words.

- **Confirmed.** All four questions have the answer "yes". Write the fact.
- **False positive.** One question has a proven "no". Write the fact, and what would make the finding true again.
- **Cannot tell yet.** The evidence does not decide. Write what is missing and whom you ask.
- **Repeat of another finding.** The same flaw on the same host is already in the list. Write the number of the first one, and count it once.

You can be wrong in two directions, and the prices are different.

| Mistake | What happens | Who notices |
|---|---|---|
| You confirm something that is not true | A team does work that was not needed, and trusts you a little less | The team, within days |
| You reject something that is true | The flaw stays open, and no list shows it any more | Perhaps an attacker. Perhaps nobody |

The second mistake is worse because it is silent. So the bank asks for more before a finding may disappear. A doubt is enough for "cannot tell yet". It is never enough for "false positive".

Here is a small calculation. Suppose that you check 50 findings a week, and one in 50 of your results is wrong. If the wrong one is a confirmation, a team loses perhaps an hour, tells you, and you correct it. If the wrong one is a rejection, one open flaw a week disappears from every report. After a year there are about 50 of them, and the reports say that everything is fine. The number of mistakes is the same. The damage is not.

This does not mean that you confirm everything to be safe. If you do this, you have moved the checking to the teams and given them back the problem that they had before.

## 5. How to write "cannot tell yet"

Many people do not like this result. It feels like failure. In truth it is often the best sentence in the report, if it is complete. Compare:

> *"Needs more information."*

> *"Cannot tell yet. The scan saw only 'version 9'. The repair is in 9.4.2. Missing: the full version from the program file. Asked: the lead of the Server team, on 7 January. If it is 9.4.2 or higher, the finding is rejected; if it is lower, it is confirmed."*

The second one has four parts: **what is missing, whom you ask, since when, and what each answer will mean.** The last part is the most useful. It shows that you have thought it through, and when the answer comes, anybody in the team can finish the work.

Until the answer comes, the finding is **open**. Treat it as if it could be true. It stays in the list, it has an owner, and somebody looks at it again on a fixed day. "Cannot tell yet" without a day is a quiet way of saying "never".

Three situations bring this result again and again:

- **Nobody may sign in.** The server belongs to a vendor, and the contract gives the bank no login. Then the vendor must supply the fact: the exact version or build, read on the host, with a date.
- **Nobody knows the owner.** Then the first question is not about the flaw. Somebody must first find out who answers for this host.
- **The maker is still checking.** Some makers publish for each flaw if their product is affected. There is a common form for such messages, called **VEX** (Vulnerability Exploitability eXchange). It has four statuses: *affected*, *not affected*, *fixed* and *under investigation*. The last one is the maker's own "cannot tell yet". The status *not affected* is only complete with a reason, just like your false positive.

One more habit makes this result useful. At the end of each week, read all open findings again and ask of each: has the answer come, and did we ask the right person? If the same kind of question is open ten times, the problem is not the ten findings. Perhaps a scan cannot sign in to a group of servers. Perhaps a contract says nothing about versions. Then one conversation with the right person answers all ten, and it also answers the ones of next month.

And do not wait in silence. If a fact is missing for a server that strangers can reach, tell the person who leads the work, today. She may decide to protect the server first and to learn the truth later. That is her decision, and she can take it only if she knows that the question is open.

## 6. The same flaw, reported twice

A company scans from several places. The scan from the inside signs in and knows the name of the server. The scan from the internet sees only an address. If both report the same flaw, you have two lines and one problem.

To find such pairs, first turn every address into a host name, with the list of the hosts. Then compare the host **and** the flaw. Both must be the same.

| Line | Reported for | Flaw | Is it a repeat? |
|---|---|---|---|
| 1 | GMB-APP09 | Flaw X | The first line |
| 2 | 10.10.2.49, which is GMB-APP09 | Flaw X | Yes, of line 1 |
| 3 | GMB-APP09 | Flaw Y | No. Another flaw needs its own check |
| 4 | GMB-APP10 | Flaw X | No. Another host can be in another state |

The flaws in this table are invented. Line 3 catches people who work fast: the same host, the same program, perhaps the same version, and still another flaw. One of the two may be repaired already, and the other may not.

Do not simply delete the second line. It tells you something: this flaw can be seen from the internet. Write it into the first one.

## Worked example

The program, the flaw and the versions are invented.

### Finding

On Wednesday 13 January 2027 a scan reports GMB-SQL03: "Monitoring agent older than 4.8.1. A stranger on the network can read files." The scan signed in and read the list of installed programs: version 4.7.0. In the night before, the Server team installed the new version on all database servers.

### Evidence

- **Right host:** the name and the address fit the host list.
- **Version there:** the program file has version 4.8.1, dated Wednesday 13 January, 01:40.
- **Running:** the service "monitoring agent" was started on Wednesday at 01:41 and reports version 4.8.1.
- **Second copy:** a search of the disk finds no other copy of the program.
- **The scanner's fact:** the list of installed programs still shows 4.7.0. The installation program did not correct its own entry in the list.

### Decision

False positive. The version that is on the disk and running has the repair. The scanner read a label that nobody had changed, and the label was wrong. The analyst does not need to attack the agent to know this. The fact that would make the finding true again: an older program file comes back, for example when the server is restored from an old backup.

### Action

She writes the result with the file version, the start time and the date of reading. She asks the Server team to correct the entry in the list, because the next scan will read the same label and report the same finding.

### Check

She looks at the other database servers as well. All of them have the wrong label, and on GMB-SQL05 the program file itself is still 4.7.0: the installation did not work there. If she had rejected the finding for all servers at once, this one would have been lost. One reason is not automatically true for every host.

## Knowledge check

1. A colleague tried to use a flaw on a test server and it did not work. He wants to close the finding on all servers. What do you say?

Answer: A failed attempt proves nothing. The tool may be made for another version, and the test server may differ from the others. Read the version, what is running and the installed parts on each host. The bank also does not allow confirmation by using a flaw.

2. A finding is about a flaw in the fax part of a program. The administrator writes: "Nobody uses fax here." Is this a false positive?

Answer: Not yet. "Nobody uses it" is an opinion. Ask for the list of installed parts, with a date. If fax is not in it, the finding is a false positive, with the condition that it becomes true when somebody installs this part.

3. What is wrong with the note "Cannot tell yet, waiting for vendor"?

Answer: It does not say which fact is missing, since when the vendor has the question, what each answer would mean, and on which day somebody looks again.

## Key terms

- **Build number** — The exact number of one state of Windows; the last part goes up with every update.
- **Exploiting** — Using a vulnerability to make a system do something its owner did not intend.
- **Kernel** — The central part of an operating system, which controls the hardware and all other programs.
- **Repeat** — A second report of the same flaw on the same host.
- **VEX** — Vulnerability Exploitability eXchange: a common form in which a maker says if its product is affected by a known vulnerability.

## Summary

- Never use a flaw to prove it. Two of three results are bad, and the third proves nothing.
- Ask four questions: the right host, the flawed version, is it running, is the flawed part there.
- A false positive needs a proven fact and the condition that would make the finding true again.
- "Cannot tell yet" is a good result if it names the missing fact, the person, the day and the meaning of each answer.
- **At work this week:** look at three findings that were closed as false positives. Is there a fact, a date and a condition beside each of them?

## References

- *Technical Guide to Information Security Testing and Assessment*, NIST SP 800-115 (September 2008), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/115/final
- *Software Bill of Materials* (with an explanation of VEX), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/topics/information-communications-technology-supply-chain-security/sbom
- *OpenVEX Specification*, OpenVEX project: https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md
- *What version of Windows am I running?*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/client-management/client-tools/windows-version-search
- *uname*, Linux manual page: https://man7.org/linux/man-pages/man1/uname.1.html
