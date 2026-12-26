# S05-L03 — The same flaw on three hosts

## Overview

One flaw is on three servers, and there is time for one of them tonight. The score cannot help, because it is the same three times. This lesson adds the three things that make the hosts different: how important the host is, who can reach it, and what already stands in the way.

## Learning objectives

- **VG101-S05-O3** Add asset criticality, exposure and existing controls

## 1. One flaw, three servers, one evening

Faisal Darwish leads the Server team at Gulf Meridian Bank. On Wednesday afternoon he has one flaw on three servers. The flaw is invented for this lesson. It is in a service that answers other computers on the network. A person who can send something to this service can take over the server, without a password. The score is 9.8 in CVSS v3.1. EPSS is 0.02, and the flaw is not on the KEV list. The three servers run the same version, so all these numbers are the same three times.

One person is free tonight. He can update one server and test it. Which one?

| Server | What it does | Who can reach it |
|---|---|---|
| GMB-SRV100 | Test server | Computers inside the bank |
| GMB-PAY02 | Runs the payments application | Computers inside the bank |
| GMB-RDS01 | Lets staff open a Windows desktop from outside | Anybody on the internet |

Most people answer in five seconds: GMB-RDS01. Few can say which rule they used. "Because it is on the internet" is a good reason. But now remove that server from the table. Which of the other two comes first? "The payments server." Why? This is a different reason. It is about importance.

You already use these reasons. The aim of this lesson is to use them in the same way every time, so that Faisal, Mariam and a new colleague get the same answer.

Three questions make the difference between a flaw and a flaw *here*:

1. **How important is this host to us?** This is asset criticality.
2. **Who can reach the flaw?** This is exposure.
3. **What already stands on the path?** These are the existing controls.

A CVSS base score contains none of the three.

## 2. How important is the host?

Session 02 showed how to rate a host and how to find its exposure. Here is the short form, because now you use both facts to order the work.

**Asset criticality** is a rating of how much harm the organisation suffers if a host stops, tells its secrets or gives wrong results. It belongs to the host. It has nothing to do with flaws: a host with no flaw at all has the same criticality.

The bank uses four ratings: Low, Medium, High and Critical. These words are the same as the severity ratings of CVSS, and this causes real confusion in meetings. Say "a Critical *flaw*" or "a Critical *host*", and never only "a Critical".

The bank's written test has three questions. Take the highest rating whose test is met:

| Question | Example of an answer | Rating by the test |
|---|---|---|
| What stops if this host stops, and after how long? | "Customers cannot pay, after one hour" | Critical |
| What can somebody read on it? | "Personnel files and contracts" | High |
| What can somebody reach **from** it? | "Every server: it checks all sign-ins" | Critical |

The third question is the one that people forget. A domain controller, the server that checks every staff sign-in, stores few documents. But whoever controls it controls the accounts of the whole bank. At the bank, domain controllers are therefore rated Critical, and a file server full of documents is rated High.

Now the two internal servers from section 1. GMB-PAY02, the payments server, is rated Critical. GMB-SRV100, the test server, is rated Medium. In fact the bank gives Medium to all its 213 general servers, and only ten of them are test servers. A rating for a whole group is quick and rough. It is good enough to begin with, and you should know that it is rough.

### A host that nobody has rated

What do you do with a host that has no rating? The easy way is to leave the cell empty and to sort the list. The host then goes to the bottom. This is wrong, for the same reason as with a missing score. "Not rated" means that nobody has looked. A host that nobody knows is often a host that nobody updates.

The bank treats an unrated host like a Critical one until somebody rates it. This has a useful effect. The easiest way for an owner to get rid of the extra pressure is to answer three questions about the host.

## 3. Who can reach it?

**Exposure** is how far a vulnerable thing can be reached by someone who could attack it. The bank keeps it simple, with two values for a host:

- **internet**: a stranger anywhere in the world can send something to this host;
- **internal**: only somebody who is already inside the bank's network can.

The difference is one door. A stranger on the internet can try at any hour, and an attacker inside has already passed a first door: a stolen account, an infected laptop or a dishonest employee. So internal findings are not harmless, but they can wait longer.

### Three mistakes about exposure

**"The vector says network, so it is on the internet."** You met this in the first lesson. `AV:N` says that the attack works over a network. It does not say which network can reach *your* host.

**"It has an internal address, so it is internal."** GMB-RDS01 has an internal address like any other server. A rule on the firewall, the device that decides which connections may pass, sends connections from outside to it. The address does not show this. A scan from outside does.

**"The plan says internal, so it is internal."** A plan shows what somebody intended. Firewall rules are added for a test and are never removed. That is why the bank has its public addresses scanned from outside every month. If the scan and the host list disagree, the scan is right until somebody proves otherwise.

### Reaching the host, and reaching the flaw

Exposure of the host is the first step. For an important case, take a second one: can the attacker reach **the flaw** on that host? A server may show one web page to the internet and have a flaw in a program that only a signed-in user can start. A stranger cannot start that program. The flaw then helps an attacker who has already come in some other way.

So write down two things for each finding: the exposure of the host, and the **path** that an attacker must use to reach this flaw. The bank's own rule, which you meet in the next lesson, uses only the first of the two: the exposure of the host. This is a simplification. It keeps the rule short, and it sometimes puts a finding higher than a careful person would.

The bank's list has a few simple words for paths: a web request, a network service, remote administration, a signed-in user, or a file that a user opens. The path matters most when we come to the third question.

## 4. What already stands in the way?

A **control** is anything that prevents an attack, makes it harder or shows it to you. A firewall is a control. A second factor at sign-in is a control. The question is not "do we have controls?" Every organisation has many. The question is: does one of them stand **on the path to this flaw**?

Picture a house with a strong front door and an open window at the back. The door is real, and it is expensive. For a thief at the window, it does not exist.

Test each claim with three questions:

1. **Path.** Must the attacker pass through this control to reach this flaw? If there is another way, the control does not count.
2. **Effect.** Does it stop this attack, or does it only record it?
3. **Proof.** When did somebody last test that it works, on this host?

Here are three claims that you may hear at the bank, with the answers:

| Claim | Path? | Result |
|---|---|---|
| "The web application firewall protects the internet banking web servers" (it checks web requests before the site sees them) | Yes, for a flaw in how the site reads a web request. No, for a flaw in the remote login service of the same server | Counts for the first flaw only |
| "Administrators must go through the jump servers" (the only way to open a remote session on the payments servers) | Yes, for a flaw in remote administration. No, for a flaw in the service that payment programs use | Counts for the first flaw only |
| "All staff sign in with a second factor" | No, for a flaw that needs no sign-in at all | Does not count |

You see the pattern. The same control counts for one flaw and not for another, **on the same host**. A sentence such as "this server is protected" is therefore never complete. Protected against what?

### What a control may change

Suppose that a control passes the three questions. What may it change?

- It **may lower the urgency**. The door gives you time.
- It **never closes the finding**. The flaw is still there. If somebody switches the control off, or finds a way around it, the flaw is open again on the same day.
- It must be **written down with the finding**: which control, who tested it and when. Otherwise nobody notices when it disappears.

The bank is careful here. A control can stop a finding from moving up in the order. It cannot push a finding below its normal place. The bank also counts only two controls, the web application firewall and the jump servers. The security team can prove the path for these two. For all others somebody would have to argue case by case, and with hundreds of findings nobody has time for that.

This is a second simplification, and the bank knows it. For these two controls its rule asks only the first question, the path. It does not ask for each flaw whether the control really stops the attack. When one finding is important to you, ask all three questions.

## 5. Put the three together

Now we do it by hand. The bank sorts its findings into four classes, by the time that a team has to fix them: **P1** 3 days, **P2** 14 days, **P3** 30 days and **P4** 90 days. To **raise** a finding means to move it up by one class, for example from P3 to P2. The next lesson gives the full rule. Here you need only a part of it.

The five findings below are invented. None is on the KEV list, and all EPSS values are below 0.10.

| Finding | Score | Host rated | Exposure | Path | Control on the path? |
|---|---|---|---|---|---|
| 1 | 9.8 | High | internet | network service | none |
| 2 | 9.8 | Critical | internal | network service | none |
| 3 | 9.8 | Critical | internal | remote administration | jump servers |
| 4 | 9.8 | Medium | internal | network service | none |
| 5 | 5.0 | Medium | internal | network service | none |

Start with a simple question for each row: is the score High or more? Is the host on the internet?

- Finding 1: High and internet. This is class P2.
- Findings 2, 3 and 4: High and internal. They start at P3.
- Finding 5: neither. It starts at P4.

Next, look at the importance of the host. Findings 2 and 3 are on Critical hosts, so there is a reason to raise them from P3 to P2.

Last, look at the path. Finding 3 is reached only through remote administration, and the jump servers stand on that path. The raise is cancelled, and finding 3 stays at P3. Finding 2 has nothing on its path and moves to P2.

| Finding | Start | After importance | After controls |
|---|---|---|---|
| 1 | P2 | P2 | **P2** |
| 2 | P3 | P2 | **P2** |
| 3 | P3 | P2 | **P3** |
| 4 | P3 | P3 | **P3** |
| 5 | P4 | P4 | **P4** |

Four findings had the same score of 9.8. They end in two classes, and you can explain each one in a sentence.

Now go back to Faisal's three servers. They are findings 1, 2 and 4 of this table:

- GMB-RDS01 is internet-facing: P2.
- GMB-PAY02 is internal and Critical, and nothing stands on the path: P3, raised to P2.
- GMB-SRV100 is internal and Medium: P3.

Two servers are P2. Inside one class, the bank takes the internet-facing host first. So the order is GMB-RDS01 tonight, then GMB-PAY02, then the test server. Now Faisal can say why.

The rule also has a limit. It raises a Critical or unrated host, and it makes no difference between High, Medium and Low.

### The same idea inside CVSS

CVSS has a place for these three facts too: the environmental metrics. You can tell the method that your copy can be reached only from a nearby network, or that a host has low needs for secrecy. The number then changes. A v4.0 base score of 9.3, for example, becomes 8.7 (CVSS-BE) if the only change is that an attacker must be on a neighbouring network. If your organisation has a tool that does this for every finding, use it. The questions are the same, so nothing in this lesson is lost.

## 6. Where do the facts come from?

These three facts are only as good as their source. Each has an owner and becomes old in its own way.

| Fact | Ask | It becomes wrong when |
|---|---|---|
| Criticality | The service owner | The host gets a new job, or an old service ends |
| Exposure | The network team, and a scan from outside | A firewall rule is added or removed |
| Control on the path | The team that runs the control | It is switched off, or a new way around it is opened |

A good list therefore shows a date beside each fact. If you do not have the time to check all of them, check those that would *change the class*. For finding 3 above, one question is worth asking: is it still true that nobody can open a remote session without the jump servers? If the answer is no, the finding is P2.

## Worked example

The flaw and the backup program in this example are invented.

### Finding

On Monday 4 January 2027 the report of Saturday's server scan (2 January) shows a flaw on GMB-BKP02, one of the bank's three backup servers. The backup program has a web page for its settings. Somebody on the same network can open the page and stop the program without signing in. The score is 6.5, v3.1. EPSS is 0.01, and the flaw is not on the KEV list.

### Evidence

- The scanner logged in and read the program's version. It is older than the fixed one. The finding is confirmed.
- The host list shows GMB-BKP02 as Critical. If an attacker destroys data, the bank needs its backups.
- The host is internal. The settings page answers any computer in the data centre network.
- IT Infrastructure, the owner, says: "We have an agent there that detects attacks, so it is protected." This agent, called EDR, watches the programs on the host and reports suspicious ones.
- The three questions: must the attacker pass the agent to reach the page? No. The page answers before the agent has anything to judge. The control does not stand on the path.
- **Not confirmed:** whether a stopped program would be noticed on the same night. The owner believes so. Nobody has tried it.

### Decision

The score is below 7.0 and the host is internal, so the finding starts at P4. The host is Critical, so it moves up by one class. No control stands on the path, so the move stays. The result is P3: 30 days from 2 January, the day of the scan, which is 1 February.

### Action

The Server team updates the program on GMB-BKP02 in the host's own window, on a day when no restore is planned, after it has copied the program's settings. Rollback: install the earlier version and load the saved settings. Until then the network team lets only the administrators' computers open the settings page. This is a control that does stand on the path.

### Check

A scan shows the fixed version. The next night's backup is complete, and one file is restored as a test. The new rule for the settings page stays in place, because it helps against the next flaw too. If the page answers another computer again, the finding about the page is open again.

## Knowledge check

1. A server has a flaw in its remote login service. A colleague says: "It is behind the web application firewall, so we can wait." What is your answer?

Answer: The web application firewall checks web requests. The remote login service is reached by another path, so this control does not stand in the way of this flaw. It does not count here.

2. A host has no criticality rating. Your spreadsheet sorts empty cells to the bottom. What is wrong, and what does the bank do?

Answer: Empty means that nobody has looked, not that the host is unimportant. The bank treats an unrated host like a Critical one until its owner answers the three questions.

3. The host list says "internal". A scan from outside gets an answer from the host. Which one do you believe, and what do you do first?

Answer: Believe the scan until somebody proves otherwise, because the list shows an intention and the scan shows a fact. Treat the host as internet-facing, and ask the network team which rule lets the connection in.

## Key terms

- **Asset criticality** — How much harm the organisation suffers if a host stops, tells its secrets or gives wrong results; it belongs to the host and not to the flaw.
- **Control** — Anything that prevents an attack, makes it harder or shows it to you.
- **Domain controller** — A Windows server that checks the sign-ins of all staff.
- **EDR** — Endpoint detection and response: a program on a host that watches for signs of an attack and reports them.
- **Exposure** — How far a vulnerable thing can be reached by someone who could attack it.
- **Firewall** — A device or program that decides which network connections may pass.
- **Internal** — Of a host: only somebody who is already inside the organisation's network can reach it.
- **Internet-facing** — Of a host: a stranger anywhere on the internet can send something to it.
- **Path** — The way that an attacker must use to reach one flaw, such as a web request or a remote session.
- **Web application firewall** — A control that checks the requests to a website before the site sees them.

## Summary

- The score is the same on every host. Importance, exposure and controls make the difference.
- Importance belongs to the host. "Not rated" means that nobody has looked, so treat it like Critical.
- Internet-facing or internal: check it from outside, and do not trust the address or the plan.
- A control counts only if it stands on the path to this flaw. It may lower the urgency, and it never closes the finding.
- **At work this week:** take one sentence such as "that server is protected". Ask which flaw it is protected against, and on which path.

## References

- *Common Vulnerability Scoring System version 4.0: User Guide*, FIRST: https://www.first.org/cvss/v4.0/user-guide
- *CVSS v4.0 Consumer Implementation Guide*, FIRST: https://www.first.org/cvss/v4.0/implementation-guide
- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
