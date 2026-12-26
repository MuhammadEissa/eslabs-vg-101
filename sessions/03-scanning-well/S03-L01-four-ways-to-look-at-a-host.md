# S03-L01 — Four ways to look at a host

## Overview

A scanner can look at a computer from the street, through an open door, with a colleague inside, or by watching who comes and goes. Each way sees something else. In this lesson you learn the four methods, what each one misses, and how to choose one for a group of hosts.

## Learning objectives

- **VG101-S03-O1** Choose between authenticated, unauthenticated, agent and passive methods

## 1. One server, two reports

It is Monday 16 November 2026. Mariam Qasim has two reports about the same server on her desk. The server is sftp-01, where partner companies leave payment files for the bank.

| | Report 1 | Report 2 |
|---|---|---|
| Date | Saturday 7 November | Saturday 14 November |
| Scanner | the same | the same |
| Could the scanner log in? | no | yes |
| Findings | 3 | 17 |

Between the two dates nobody changed the server. Payments IT, which owns it, asks a fair question: "Did we become five times worse in one week?"

They did not. The scanner looked in a different way. The first scan stood outside and looked at the walls. The second one was allowed inside and read the list of everything that is installed. The 14 extra findings were there on 7 November too. Nobody had seen them.

Now Mariam must decide something. The bank has 2,340 hosts: servers, laptops, routers, machines that belong to suppliers. Which way of looking should she use for which of them? If she chooses badly, she gets a short report and believes that it is a good one.

## 2. What a scanner does, in five steps

If you took CS 102, you know this part. Read it once, because the rest of the session uses these words.

**One rule comes first. Scan only machines you own or are authorised in writing to test.** Lesson S03-L02 shows what this paper must say. It stands before any plan, and it also counts for a "small" test.

A scan has five steps:

1. **Take the list.** Somebody gives the scanner addresses. The scanner does not know whether the list is complete.
2. **See who answers.** It sends a small message to each address. Hosts that answer are taken further. Hosts that stay silent are usually skipped.
3. **Find the open doors.** A **port** is a numbered entrance on a host through which one program can receive messages. A program that waits behind a port and answers requests is a **network service**: a web server, for example, usually waits at port 443. The scanner tries many ports and notes which ones answer.
4. **Collect signs.** Which program is it? Which version? How is it set up? How the scanner does this depends on the method, and this is the subject of today's lesson.
5. **Compare.** The scanner holds a large collection of tests for known flaws. It compares the signs with these tests and writes a finding for each match.

Remember two things from this list. A host that is not on the list in step 1 never appears, not even as a gap. And everything in step 5 depends on what was seen in step 4. Lesson S03-L05 returns to step 5.

## 3. The four methods

### Without a login

In an **unauthenticated scan**, the scanner has no account on the host. It sees only what the host shows to the network: open ports, greetings, answers to requests. You may also hear "uncredentialed scan" or "network scan".

*What it sees well.* What a stranger on the same network would see. Which doors are open? Does an old, weak form of encryption still work? Is a management page open that should be closed? For these questions it is the right method, even on a server where you could log in.

*What it misses.* Everything that does not answer from outside: a browser, an office program, a compression tool, a missing update of the operating system. It also has to guess. Many services state a version in their greeting, but the greeting can be old, changed or missing. Tenable, a maker of scanners, writes that such banner information "may be inconclusive or incorrect". A **banner** is the greeting text that a service sends when somebody connects.

*What it needs.* A way through the network, and time. Nothing on the host.

### With a login

In an **authenticated scan**, the scanner signs in to the host with an account that the organisation made for it, and reads facts from the inside: installed programs, updates, settings. "Credentialed scan" means the same.

*What it sees well.* Almost everything that is installed, with exact versions. This is why report 2 had 17 findings and not 3. It is also gentle. Greenbone, another maker, writes that checks from the inside are "the most gentle method to scan for vulnerability details", because reading a list disturbs a host less than hundreds of trial messages from outside.

*What it misses.* Hosts that are switched off or away when the scan runs. And it fails quietly: if the login does not work, many scanners go on without it and still finish. Then you have an unauthenticated scan with the name of an authenticated one. Lesson S03-L04 is about finding these cases.

*What it needs.* An account on every host, with enough rights to read, and somebody who looks after it. This is real work, and also a risk: an account that can sign in to hundreds of hosts interests a thief. Lesson S03-L02 deals with that.

### With an agent

A **scanner agent** is a small program that is installed on the host. It looks at the host from the inside, on its own clock, and sends the result to the scanner's server when it has a connection.

*What it sees well.* The same inside facts as a scan with a login, and without a login over the network. Its great strength is the laptop that is never there. The agent travels with it. The result arrives when the laptop is online again.

*What it misses.* The view from outside. Tenable says it openly: "Agents are not designed to perform network checks." An agent does not notice that a management page can be reached from the visitors' network. And it only exists on hosts where somebody has installed it, so it never finds an unknown host.

*What it needs.* A system on which it can run. A router, a camera or a badge reader usually cannot take one. Somebody must install it, update it and notice when it stops reporting. Suppliers often forbid extra programs on the systems that they look after. And licences cost money.

### By listening

In **passive scanning**, the scanner sends nothing at all. It receives a copy of the traffic at one point of the network and draws conclusions: this address exists, it speaks like a printer, its browser calls itself version so-and-so.

*What it sees well.* Devices that nobody told you about, and devices that must not be touched. It adds no traffic, so it cannot disturb anything by sending.

*What it misses.* A host that says nothing during the listening time. Traffic that does not pass the listening point. The content of encrypted traffic. The US institute NIST notes in its guide for industrial systems that this work often takes days. And knowing that a device exists is not the same as knowing its updates.

*What it needs.* A place in the network where the traffic passes, a permission to copy it, and patience.

## 4. Side by side

| Question | Without a login | With a login | Agent | Listening |
|---|---|---|---|---|
| Sees missing updates of programs that answer nobody? | no | yes | yes | hardly |
| Shows what a stranger on the network can reach? | yes | partly | no | partly |
| Works for a laptop that is away? | no | no | yes, later | no |
| Works for a router or a camera? | yes, carefully | sometimes | seldom | yes |
| Finds hosts that you did not know? | yes, inside the address list | same | no | yes, if they speak |
| Main work for you | the list and the time | the account | installing and updating | the place to listen |

No column has the best answer in every row. So the question "which method is best?" has no answer. The useful question is: **which method is best for this group of hosts, and what does it leave open?**

Most organisations need at least two. The CIS Controls ask for this too. Safeguard 7.5, about internal scans at least every quarter, says: "Conduct both authenticated and unauthenticated scans." The login tells you what is wrong inside. The look from outside tells you what somebody else can reach.

## 5. Choose for a group, not for a host

You do not decide 2,340 times. Put the hosts into groups that behave alike, and ask four questions about each group, in this order.

1. **May we?** Does a written authorisation cover this group and this method? A contract with a supplier can forbid a login or an agent. If the answer is no, stop and ask for the paper. Do not choose a method first.
2. **Can it be harmed?** If the device is old, sensitive or controls something in the real world, choose the gentlest method, or no scan at all. Lesson S03-L03 is about these devices.
3. **Will it be there?** A server is always at home. A laptop is not.
4. **What do we need to know?** Missing updates need a look inside. Open doors need a look from outside.

Try it on four groups of a small, invented hotel company. Choose before you read the last column.

| Group | Facts | Choice and reason |
|---|---|---|
| 12 Windows servers in the cellar | Always on, own staff | With a login every week, because updates are the question and the hosts stay in place. Once a quarter also without a login |
| 80 laptops of the travel managers | In the office two days a month | Agent. They are away whenever a scan runs |
| 200 door locks with a network port | The maker writes: "do not send unexpected traffic" | No active scan. Read the firmware version from the management program and compare it with the maker's notices. Listening can show whether all 200 are really there |
| 1 booking server run by a supplier | The contract allows a look from the network and forbids accounts and extra programs | Without a login, and ask the supplier for a list of its updates. The scan alone cannot answer the question about updates |

The last two rows show an important idea. **A scan is not the only source of facts.** A version read from a screen, a list from the supplier, a page of settings: these can close a gap that no scan can close. Write down which source you used, and when.

### Write the choice down

A choice that nobody wrote down is made again next year, by somebody who does not know your reasons. Four lines for each group are enough. This is the note for the laptops of the hotel company:

```text
Group:      80 laptops of the travel managers
Method:     agent, one check each day, result sent when online
Because:    in the office two days a month; a weekly scan found 9 of 80
Left open:  what other devices can reach on these laptops;
            laptops on which the agent is not installed or is silent
```

The last line is the valuable one. It names a new list that somebody must look at: laptops without an agent, or with an agent that has not reported for some time. An agent that stopped in March still stands in the list of installed programs in June. Decide how many days of silence are normal, for example 14, and treat every longer silence as "not checked".

The same is true for the other three methods. A scan with a login leaves a list of failed logins. A scan without a login leaves the question about missing updates. Listening leaves the silent devices. If the last line of your note is empty, you have not finished thinking.

### Mistakes that sensible people make

- *"We have agents everywhere, so we do not need scans any more."* The agents do not see the devices without an agent. Those are exactly the devices that you know least about.
- *"The scan without a login found nothing, so the server is clean."* It found nothing **at the doors**. This is a true and small statement.
- *"We scan everything with a login, so we know what an attacker sees."* You know what is installed. You do not know which of it can be reached from the visitors' network.
- *"Let us use all four on every host."* Four methods give four lists, four sets of failures and four times the work. Choose, and write down what the choice leaves open.

## Worked example

This is how the bank came to the second report. The numbers of findings are invented.

### Finding

Until November 2026 the two servers of the partner file exchange, sftp-01 and sftp-02, were scanned only from the network. The owner had not agreed to an account. The report of 7 November showed 3 findings for sftp-01: two weak encryption settings and one old version read from a banner.

### Evidence

- Both servers are always on. They run Linux, and the bank's own Linux team looks after them.
- The scan reached them every week. So coverage was not the problem.
- The report said "login: not used". For missing updates it had no information at all, and it did not say so in the summary.
- **Not confirmed on 7 November:** whether the servers had missing updates. "No finding" and "not looked at" looked the same in the report.

### Decision

Mariam asks for a scan with a login, in addition to the look from outside. The reasons are the four questions. May we? The CISO's authorisation covers the network of the two servers and the method, and the owner now agrees in writing. Can it be harmed? They are ordinary servers, and reading a package list is gentle. Will it be there? Yes. What do we need? Missing updates.

An agent would work too. She does not choose it, because one more program on a server that handles payment files needs its own approval, and the login gives the same facts for two hosts.

### Action

- The Linux team creates the scanner's account on both servers. It may read the list of packages, and nothing else.
- The first scan with a login runs in the usual time on Saturday 14 November.
- **Before** it runs, Mariam writes to the owner: "The number of findings will go up. The servers will be the same as today. We will see more of them." This message costs two minutes and saves a week of discussion.

### Check

The result for sftp-01 says that the login worked and that the package list was read. The 17 findings include all 3 of the old ones. Fourteen are new to the bank and old on the server. For sftp-02 Mariam looks at the same two fields first, and only then at the number of findings.

What would change the decision? If the owner ever forbids the account again, the scan without a login goes on, and the report must say "missing updates: not checked".

## Knowledge check

1. A colleague reports: "The agent scan shows no open management pages on the 300 office computers." Why should you be careful with this sentence?

Answer: An agent looks from the inside and does not test what can be reached over the network. The sentence may be true, but this method cannot show it. A scan without a login, from the network that you are worried about, can.

2. A group of 40 machines in a workshop may not receive test traffic. You want to know which of them exist. Which method helps, and what will it leave open?

Answer: Listening to the traffic. It shows the machines that send something at the listening point while you listen. It leaves open the machines that stay silent, and it says little about their updates. For these you need another source, such as the version on the screen of the machine or a list from the maker.

3. The scan of a server used to show 5 findings. After the scanner received an account, it shows 40. The server team is angry. What do you tell them?

Answer: That the server did not change, and the way of looking did. The 35 findings were there before. From now on compare only scans of the same kind. It would have been better to say this before the scan.

## Key terms

- **Authenticated scan** — A scan in which the scanner signs in to the host with an account and reads facts from the inside.
- **Banner** — The greeting text that a network service sends when somebody connects to it.
- **Network service** — A program on a host that waits behind a port and answers requests from other computers.
- **Passive scanning** — Learning about hosts from a copy of the network traffic, without sending anything to them.
- **Port** — A numbered entrance on a host through which one program can receive messages.
- **Scanner agent** — A small program that is installed on a host, checks it from the inside and sends the result to the scanner's server.
- **Unauthenticated scan** — A scan without an account on the host, which sees only what the host shows to the network.

## Summary

- A scan without a login shows what can be reached. A scan with a login or an agent shows what is installed. Listening shows who is there.
- For each group of hosts ask: may we, can it be harmed, will it be there, and what do we need to know?
- Every method leaves something open. Write it down beside the result.
- When the method changes, the number of findings changes. Announce it before the scan.
- **At work this week:** take one scan report and find the place that says which method was used. If the report does not say it, ask.

## References

- *Nessus Credentialed Checks*, Tenable Nessus documentation: https://docs.tenable.com/nessus/Content/NessusCredentialedChecks.htm
- *Benefits and Limitations*, Tenable Agent documentation: https://docs.tenable.com/agent/Content/benefits-and-limitations.htm
- *Scanning a System*, Greenbone OPENVAS SCAN manual, GOS 24.10: https://docs.greenbone.net/GSM-Manual/gos-24.10/en/scanning.html
- *CIS Controls Assessment Specification, Control 7: Continuous Vulnerability Management*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls7/
- *Guide to Operational Technology (OT) Security*, NIST SP 800-82 Rev. 3 (September 2023), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf
