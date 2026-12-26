# S03-L02 — Permission, times and the scanner's account

## Overview

A scan is an act on somebody else's computer. Before it starts, three things must be right: a written permission, a time that disturbs nobody, and an account that would be of little use to a thief. In this lesson you prepare all three for one new group of web servers.

## Learning objectives

- **VG101-S03-O2** Design scope, schedule and credentials safely, with written authorisation

## 1. "Can you add eight servers by Saturday?"

It is Monday 9 November 2026. The Digital Channels department has eight more web servers for internet banking, web-17 to web-24. Its manager writes to the scanning engineer: "Please scan them from this Saturday. It is only eight addresses. That is a two-minute job, isn't it?"

Typing the addresses takes two minutes, that is true. But the engineer has to answer three questions first:

- Does the written permission cover these addresses?
- Does the Saturday scan still end in time, before other work begins?
- Which account will the scanner use there, and who creates it?

On Monday he can answer none of them. He writes back: "Yes to the scan, not yet to Saturday. I will tell you on Wednesday which date is safe." At the end of this lesson you will know the date.

## 2. The written authorisation

A **written authorisation** for scanning is a signed document that says who may scan which systems, how, when, and whom to call. It exists before the first message is sent.

**Scan only machines you own or are authorised in writing to test.** Why does it have to be in writing? There are three practical reasons.

- *From outside, a scan and the first step of an attack look alike.* The person who sees it at night cannot see your intention. The paper shows it.
- *People forget and leave.* "The manager said yes in the corridor" is worth nothing when the manager has a new job, or when a system stops and everybody looks for a reason.
- *It protects you.* In many countries, testing somebody else's system without permission is a crime, also when nothing breaks. This course does not give legal advice. Ask the legal department what applies to you.

And who may sign? A person who has the authority over the systems. This is often not the person who asks you to scan. An administrator may be friendly and wrong. For systems of a supplier, or in somebody else's data centre, the contract decides, and you need the agreement of that company too.

### What it must say

NIST has a guide for security testing, SP 800-115, with a model for such a document. There it is called "Rules of Engagement". A short version for scanning answers seven questions:

| Question | A weak answer | An answer that works |
|---|---|---|
| Who may scan? | "Security" | Security engineering, from the scanner with this address |
| What? | "All servers" | These address ranges, and nothing outside them |
| How? | "Standard scan" | With a login, safe checks, no attempt to break in |
| When? | "At night" | Saturdays, 01:00 to 09:00 UTC |
| Whom to call? | "IT" | A name or role with a number that is answered at that hour |
| When does it stop? | nothing | When a device stops answering, or when one of these people says so |
| Until when is it valid? | nothing | One year, then it is signed again |

"All servers" is the most dangerous line in the weak column. It changes silently. A company buys another company, or a cloud service receives an address that belongs to somebody else, and suddenly "all servers" means systems that the signer never had in mind. Ranges can be checked.

### The paper and the list are two things

The authorisation says what you **may** scan. The **target list** is the list of addresses that the scanner is really told to try. Four situations are possible:

| | On the target list | Not on the target list |
|---|---|---|
| **Authorised** | Scanned as agreed | A gap: allowed, but nobody does it |
| **Not authorised** | Stop at once: a scan without permission | Correct, until somebody signs |

The lower left field can be a crime. The upper right field is quieter and much more common. Networks grow, and lists do not grow by themselves. Compare the two with the inventory on a fixed date, for example on the first working day of each month. Ask in both directions: which hosts are on no list, and which addresses on the list belong to no host?

An address that belongs to no host any more looks harmless. It is not quite harmless. Next year somebody may give it to another device, perhaps to one that must not be scanned.

## 3. Finding a time

A scan needs a time when the hosts are there, when a disturbance would hurt least, and when nothing else happens on them. For most groups you cannot have all three.

| Group | When are they there? | When would a problem hurt least? |
|---|---|---|
| Servers | always | at night or at the weekend |
| Office computers | in working hours | in working hours, because the user can say so |
| Shop tills | in opening hours | before opening |

Then look at the other work. Two words are useful here. A **maintenance window** is a planned time in which changes to a system may be made. A **change freeze** is a period in which changes are not allowed, because the business has something more important to do, such as closing the year.

**Do not scan a host during its maintenance window.** The host restarts, and the scan of it breaks off. The scan can disturb the installation. And if something fails, nobody knows which of the two was the cause. The better order is: change first, then scan. The scan then shows the new state and proves the change at the same time.

**A freeze needs a decision.** A freeze protects a service from surprises. The usual weekly scan is no surprise, so many organisations let it go on. But a new method, an extra scan or a new account is exactly what the freeze is meant to stop. Whatever you decide, write it into the rules *before* the freeze. Nobody wants to discuss it at midnight on the last day of the year.

### How long will it take?

Most plans fail at this point. Do not guess: measure one scan and calculate.

The Linux servers of the bank are scanned on Saturdays from 14:00 to 17:00 UTC. That is 180 minutes. On Saturday 7 November the scan of 30 servers took 112 minutes. The scanner works on several hosts at the same time, but for a first estimate a simple rule is enough:

```text
112 minutes for 30 hosts = 3.7 minutes for each host
38 hosts x 3.7 minutes   = 141 minutes
180 - 141                = 39 minutes left
```

So 38 servers fit, with 39 minutes left. Is this enough? The engineer wants to keep at least 20 minutes free, because a slow host or a slow network costs time. It is enough. With 50 servers it would be 185 minutes, and the scan would run into the evening.

What can you do when it does not fit? Divide the group into parts and scan them on different days. Add a second scanner that stands nearer to the hosts. Run fewer tests at the same time on weak networks, and accept that it takes longer. What you should not do is leave everything unchanged. A scan that is cut off at the end of its time always loses the same hosts: the last ones.

## 4. The scanner's account

For a scan with a login, the scanner needs credentials. **Credentials** are the name of an account together with its secret, such as a password or a private key. Think about what this account is. It can sign in to hundreds of hosts. It signs in at night, from one machine, and nobody is surprised. For an attacker this would be the best account in the building.

Four rules keep it safe.

### Rule 1: least rights

**Least rights** means that an account can do what its task needs, and nothing more. The scanner must read: which programs are installed, in which version, with which settings. It must never be used to change anything, and where the system allows it, it must not be able to.

How much is needed depends on the system. For many checks on Linux an ordinary account is enough, and a few files need more. On Windows, a scan needs more: the makers of scanners ask for local administrator rights on the host to see everything. This is uncomfortable, and you should know it before you promise "read only". Even then you can draw limits: administrator on the hosts that it scans, and not on the servers that control all other accounts.

A **domain controller** is a Windows server that checks the sign-ins of all staff. An account with full rights there can do anything in the company. Do not give the scanner's everyday account such rights because it is convenient. Use a separate account for this small group, and guard it more strictly, or read these few servers in another way.

### Rule 2: one purpose, one place

The account belongs to the scanner alone. No person signs in with it, and no other program uses it. It may sign in only from the address of the scanner. If somebody then tries it from another computer, the attempt fails, and it is also a clear alarm for the SOC.

Use the login only on known hosts that are listed one by one. If you use it on a whole range, the scanner also offers the secret to a strange device that somebody has connected there. Greenbone gives the same advice for Linux systems: "targeted scans of the known systems". On Linux, prefer a key to a password.

### Rule 3: the secret lives in a vault

A **vault** is a system that keeps secrets in encrypted form, gives them only to approved people and programs, and records each use. The scanner fetches the secret when the scan starts. The secret is not in a document, not in a chat, not in the head of a colleague, and not typed into the settings of five tools.

A vault makes **rotation** possible: changing a secret on a fixed date and after any suspicion. Do it without a vault, and somebody will forget one place. The next scan then fails to log in to a part of the hosts, and perhaps nobody notices for weeks.

### Rule 4: watch it, and take it away

Three questions for once a month: Which hosts did it sign in to? Were there sign-ins outside the scan times? Does it still have rights on hosts that are no longer scanned? The last question is often forgotten. Rights are given when somebody needs them, and later nobody remembers to take them away.

### Tell people before you start

A scan that is authorised can still frighten people. Send a short message to the owners of the hosts, to the SOC and to the service desk before a new scan runs for the first time. Five facts are enough: the day, the time in UTC and in local time, the address of the scanner, the name of the account, and the number to call if something looks wrong.

The SOC needs this message for a second reason. The scanner makes hundreds of connections in a few minutes, and the SOC's tools will report it. If the SOC does not know about the scan, somebody loses an hour. If the SOC simply ignores everything that comes from the scanner's address, an attacker who takes over the scanner is invisible. So the SOC should know the times as well, and look closely at anything outside them.

### Two things to refuse

- *"Use my account, it works everywhere."* Then the logs show a person who scans at night. When this person leaves, the scans fail. And the secret of a human being is now stored in a tool.
- *"Switch off the protection for the scan."* Sometimes a protection program stops the scanner. The answer is a narrow permission for the scanner's address, approved by the team that owns the protection. Switching it off for all, even for one night, opens the host for everybody else too.

## 5. The date

Back to the eight web servers. By Wednesday the engineer has collected this:

| Question | Answer | Who confirmed it |
|---|---|---|
| Are the addresses authorised? | Yes. They are in the range of the web servers | he read the document |
| Are they on the target list? | No. Somebody has to add them | he read the list |
| Does the time fit? | Yes: about 141 of 180 minutes | his calculation |
| Is there other work on these hosts on Saturday at 14:00? | No. Their maintenance window is on Thursday nights | the change manager |
| Does the account exist there? | Not yet. The Linux team needs until Friday, and tests it on Monday | the Linux team |

So the coming Saturday, 14 November, is too early. The addresses could be added, and the scan would run. But the login would perhaps fail, and the first report about internet banking would be a report that misses most of the facts.

He writes: "First full scan on Saturday 21 November. The list changes on Monday 16 November, after the login test. If you need something before that, we can do a look from outside this Saturday. It would show open doors and no missing updates."

Notice the form of this answer. It has a date and a reason. It offers something for the meantime, and says honestly what that is worth.

## Worked example

### Finding

On Monday 16 November the target list for the Linux servers changes from 30 to 38 addresses. The first scan of all 38 is planned for Saturday 21 November.

### Evidence

- **Permission:** the signed document covers the range, the method and the time. The engineer notes its number and the page beside the change.
- **Time:** 141 minutes calculated, 180 available.
- **Account:** the Linux team created it on the eight servers on Friday. On Monday it signs in to web-17 as a test. It can read the list of packages. It tries to change a file in the system folder, and this is refused, as it should be.
- **Not confirmed:** whether the account works on the other seven. The test was made on one server only.

### Decision

The scan may run on Saturday. Before that, the login is tested on the other seven servers too, on Tuesday. One test proves one server. The eight servers were built from the same image, a ready-made copy of a configured system, so the engineer expects no surprise, but a test costs less than a lost week.

### Action

- He adds the eight addresses one by one, and not the whole network. In the free part of the network, somebody may put a device next year that must not be scanned.
- He tells the SOC the day, the time, the scanner's address and the account name.
- He writes one line into the change record: who asked, who authorised, what was added, on which day.

### Check

On Saturday the scan of 38 servers ends at 16:19, after 139 minutes. This is close to the estimate. More important are two other lines in the result: 38 of 38 hosts answered, and 38 of 38 logins worked. Digital Channels gets its first report on Monday 23 November.

What would have stopped the plan? A calculated time of more than 160 minutes, a login that can write, or an address outside the signed range. Each one of these alone is enough.

## Knowledge check

1. Your company rents three servers in the data centre of a supplier. Your own CISO has signed: "All systems that we use may be scanned." Is this enough?

Answer: No. The servers belong to the supplier, and other customers may share the same network. Your CISO cannot give permission for somebody else's systems. Read the contract, and ask the supplier for a written agreement with the exact addresses, the method, the time and a contact. The words "all systems that we use" are also too wide to be checked.

2. The weekly scan of 60 servers takes 170 minutes, and the time ends after 180. In January, 15 servers will be added. What do you calculate, and what do you suggest?

Answer: 170 divided by 60 is about 2.8 minutes for each host. 75 hosts need about 213 minutes, and only 180 are available. Suggest something now, before January: two parts on two days, a second scanner, or a longer time that the owners agree to.

3. Why is it useful that the scanner's account can sign in only from the scanner's address?

Answer: A stolen secret is then worth little, because it does not work from another computer. And each attempt from elsewhere fails with a clear trace that the SOC can see.

## Key terms

- **Change freeze** — A period in which changes to certain systems are not allowed because the business needs calm.
- **Credentials** — The name of an account together with its secret, such as a password or a private key.
- **Domain controller** — A Windows server that checks the sign-ins of all staff.
- **Least rights** — The principle that an account can do what its task needs, and nothing more.
- **Maintenance window** — A planned time in which changes to a system may be made.
- **Rotation** — Changing a secret on a fixed date and after any suspicion.
- **Target list** — The list of addresses that a scanner is told to try.
- **Vault** — A system that keeps secrets in encrypted form, gives them only to approved people and programs, and records each use.
- **Written authorisation** — A signed document that says who may scan which systems, how, when, and whom to call.

## Summary

- No scan without a signed document that names the ranges, the method, the time, the contacts and the moment to stop.
- What you may scan, what you scan and what exists are three lists. Compare them on a fixed date.
- Calculate the length of a scan from a real one. Keep it away from maintenance windows, and decide about freezes in advance.
- The scanner's account is used only to read, works from one place, keeps its secret in a vault and is watched.
- **At work this week:** ask to see the authorisation for one scan. Compare its ranges with the target list.

## References

- *Technical Guide to Information Security Testing and Assessment*, NIST SP 800-115 (September 2008), National Institute of Standards and Technology, Appendix B for the Rules of Engagement: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf
- *Scanning a System*, Greenbone OPENVAS SCAN manual, GOS 24.10, for the rights of the scanner's account: https://docs.greenbone.net/GSM-Manual/gos-24.10/en/scanning.html
- *Nessus Credentialed Checks*, Tenable Nessus documentation: https://docs.tenable.com/nessus/Content/NessusCredentialedChecks.htm

The seven questions and the four rules for the account were written for this course. They are not a published standard.
