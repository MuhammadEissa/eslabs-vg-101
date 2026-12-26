# S03-L05 — How a scanner decides, and what it cannot see

## Overview

A scanner does not know whether a computer is vulnerable. It compares signs with a collection of tests and tells you how the comparison ended. In this lesson you read one finding to its root, learn why it can be wrong in both directions, and write down what a clean report does not prove.

## Learning objectives

- **VG101-S03-O5** Explain how a scanner decides, and its blind spots

## 1. Wake the Linux team tonight?

It is Saturday 7 November 2026, 16:30. The weekly scan of the Linux servers has ended. On the four name servers the login failed today, so the scanner looked at them **only from outside**. It reports a flaw rated Critical on dns-03. This server is one of four that translate names into addresses for the whole bank. If the four stop, almost nothing works.

The line of evidence says:

```text
Name service, version 5.2.1, read from the greeting on port 53.
Fixed in version 5.2.8.
```

The product and its version numbers are invented, the situation is not. A repair tonight means a call to three people, a restart of an important service, and a risk of its own. The Linux team says on the phone: "We installed that fix five weeks ago."

Somebody seems to be wrong. The scanner says 5.2.1, and the fix is in 5.2.8. The team says that it is repaired. Do you wake three people? You cannot decide this by asking who is more convincing. You must know **how the scanner came to its sentence**.

## 2. What happens inside

A scanner holds a **feed**: the collection of tests that its maker writes and sends to it, usually every day. The feed is the scanner's whole knowledge about flaws. NIST describes the principle in its guide for security testing: such tools "rely on a repository of signatures". A **signature** is a description of the signs by which something is recognised.

One test does three things. It looks for a product. It collects a sign. It compares the sign with a rule. The difference between a strong and a weak finding lies in the second step. There are three main kinds of sign.

**A version from a greeting.** The scanner connects to a port, and the service introduces itself: "name service, version 5.2.1". The rule says "lower than 5.2.8, so vulnerable". The scanner has not touched the flaw. It has read a name badge. A badge can be old, false or missing.

**A fact read from the inside.** With a login or an agent, the scanner reads the list of installed packages and updates. On Linux it finds the exact package, with the number of the maker's own repair. On Windows it finds the updates and the versions of files. This is much stronger, because the list is what the system itself uses.

**A behaviour.** The scanner sends a harmless question and looks at the answer. "Do you still accept this old form of encryption?" If the service says yes, the finding is almost certain, because the service has just shown it. Not every flaw can be tested in this way without danger, and tests that could disturb a host are left out by safe checks.

### How sure is it?

Some scanners tell you how much a test can be trusted. Greenbone gives each result a **quality of detection**, from 0 to 100 per cent: a value that says how reliable the method of a test is. A few steps of its scale:

| Value | Kind of test |
|---|---|
| 99 | An active test whose answer clearly shows the flaw |
| 97 | The list of packages or of settings, read with a login |
| 80 | A version from a greeting, for a product that shows its repairs in the version |
| 30 | A version from a greeting, for a product that does **not** show its repairs in the version |

By default, Greenbone's reports show only results of 70 and more. This is sensible, because the weak ones contain many errors. But it is a filter, and somebody should know about it: what stands below the line is not shown, and is not the same as "not there".

Do not confuse this value with severity. Severity says how bad the flaw would be. Quality of detection says how sure the scanner is that you have it. "Critical, 30 per cent" is a serious claim with weak evidence.

If your scanner gives no such value, the line of evidence tells you the same. Read it before you read the colour. "Read from the greeting" and "read from the package list" are two different worlds.

## 3. Wrong in two directions

A **false positive** is a finding that says something is wrong when it is not. You know the word from Session 01. The other direction has a name too. A **false negative** is a flaw that is there and that the scan does not report.

People complain about false positives, because they cost time and annoy the teams. False negatives are quieter. Nobody complains about a finding that is missing. For the organisation they are the greater danger.

### The most common reason for a false positive

Many makers of Linux systems do not give you a new version when a flaw is found. They take the repair and put it into the version that you already have. This is called **backporting**: putting a fix from a newer version into an older one, without changing the older version's main number. The reason is good. The customer gets the repair, and nothing else changes that could break an application.

For a scanner that reads only the greeting, the repaired service looks like the unrepaired one. Both say "5.2.1". Red Hat, whose system the bank uses for dns-03, explains this to its customers. It writes that some scanning tools decide only from the version number, and: "This results in false positives as the tools do not take into account backported security fixes."

So the greeting cannot settle the case. The full name of the package can. The maker writes there which repair is inside:

| Source | What it says | What it proves |
|---|---|---|
| Greeting | 5.2.1 | The main version. Nothing about repairs |
| Package on the host | 5.2.1, release 14 | The maker's fourteenth edition of this version |
| The maker's notice | Fixed in 5.2.1, release 12 and later | 14 is higher than 12, so the repair is installed |

Session 04 shows in detail how to prove such a case and how to close it. For today one step is enough: **find out which sign the scanner used, and ask for a better one.**

One thing is still missing, and practitioners forget it. An installed package is not yet a running program. If the service was not restarted after the update, the old program is still in memory. So the last question to the team is: "And when was it restarted?"

### Read a finding in four lines

You can do this with any scanner and any finding. Write four lines before you call anybody:

```text
Claim:    dns-03 has the flaw that was fixed in 5.2.8
Sign:     the version 5.2.1 in the greeting on port 53
Weakness: the maker of this system repairs without a new main version
Better:   the package with its release, and the last start time
```

The third line is the difficult one, and it becomes easier with practice. For each kind of sign there are only a few typical weaknesses. A greeting may hide a repair. A package list says what is installed, and not what is running. A file in a folder may belong to a program that nobody starts any more. A behaviour was shown at one moment, and the setting may have changed since.

With these four lines you can ask the team one exact question. "Which release of the package is installed on dns-03, and when was the service last started?" can be answered in two minutes. "Is this finding right?" starts a discussion.

### Common reasons for a false negative

- The login failed, and the scanner could only read greetings.
- The service gives no version, so the scanner stays silent instead of guessing.
- The program is installed in an unusual folder, and the scanner looks only in the usual one.
- The service was switched off during the scan.
- The result was below the filter.
- **No test exists.** This is the largest group, and it needs its own section.

## 4. Blind spots

A **blind spot** is something that a scanner or another source cannot see by its nature, even when everything works. No repair of an account and no longer scan time removes it. You must know the blind spots, because the report does not list them.

**Flaws that nobody has published.** A test can only be written for a flaw that somebody knows. Between the discovery and the test there is always some time.

**Flaws without a test in your feed.** Makers of scanners cannot cover every product in the world. They also sell different feeds. Greenbone says about its own two: "Tests for enterprise software and compliance checks come with the OPENVAS ENTERPRISE FEED." The free one does not contain them. As examples of such enterprise products it names Cisco, Microsoft Exchange and Palo Alto Networks. And Nessus Essentials, a free edition of another scanner, receives new tests 30 days later than the paid one. So a free scanner can look at a server with a well-known product, say nothing, and be correct in its own way: it has no test.

**Your own programs.** The bank wrote its internet banking itself. No feed in the world has a test for it. A scanner sees the web server and the system under it. If the program lets a customer read another customer's account, the scanner notices nothing.

**Decisions that are wrong and not broken.** Fifty people have a key to the room with the servers. An account has more rights than it needs. A backup has never been restored. Each of these can matter more than a missing update, and none of them is a "known flaw in a known product".

**Everything outside the scan.** The cloud service that the marketing department bought with a credit card. The laptop that has been in a cupboard since spring. This is not really the scanner's fault, but the reader of the report does not see it either.

### Three questions for your own scanner

You do not need to be an expert to find the blind spots in your organisation. Ask the person who runs the scanner, or the maker:

1. *Which of our ten most important products have tests in our feed, and which do not?* Send a list with names. A good maker answers it.
2. *When did the feed last arrive?* A feed that stopped three weeks ago makes every report look a little better each day.
3. *Would we notice if it stopped working?* Keep one test machine with an old, known flaw, separated from everything else. It must be your organisation's own machine, and the written authorisation must name it. Scan it each week. If the finding is missing one day, the scanner has a problem. The flaw did not repair itself.

The third one is the best trick of this lesson. It tests the whole chain with one small computer: list, network, login, feed and report.

## 5. Say what a clean report means

At the end somebody asks: "So are we safe?" The honest answer is a sentence with four parts: what was scanned, how, with which knowledge, and what this leaves open.

| Sentence | Judgement |
|---|---|
| "The server has no vulnerabilities." | Nobody can know this |
| "The scan found nothing." | True, and it hides how the scan looked |
| "On 14 November a scan with a login, with tests of the same day, found no known flaw in the products that it recognised on web-05. Our own banking program was not tested." | True, and it can be checked. The reader sees the gap |

The last sentence is longer. It does not make you look weak. It makes you look like a person whose next report can be believed too.

And do not fall into the opposite mistake. "The scanner is wrong so often, we do not need to look at it" is an excuse. A scan with a login finds, in some minutes, hundreds of missing updates that no person would find in a month. It is a very good tool for one question: *which known flaws, in known products, does this host show?* For other questions, take other tools: a review of your own programs, a check of who has which rights, a test of the backup.

## Worked example

### Finding

Saturday 7 November 2026, 16:30. One finding on dns-03, rated Critical: name service 5.2.1, fixed in 5.2.8. The login had failed on all four name servers. The product, the versions and the times are invented.

### Evidence

- The sign is a greeting. The scanner did not read the package, and it did not test the flaw.
- dns-03 runs Red Hat Enterprise Linux 9. Its maker backports, so the main version says little.
- At 16:45 the Linux team sends two facts, read on the server: the package is 5.2.1, release 14, and the service was last started on 1 October at 22:10.
- The maker's notice says: fixed in release 12 and later. The notice was published on 24 September.
- The change record shows the installation on 1 October at 22:04. The start is six minutes later, so the repaired program is the one that runs.
- **Not confirmed:** the other three name servers. The scan reported only dns-03, because the others hide their version in the greeting.

### Decision

No repair tonight. The two facts from the inside are stronger than the greeting. The finding was a reasonable question from the scanner, and it has an answer now.

But Mariam notices the last line of the evidence. For the other three servers the scanner was silent. That silence is not a good result. It is a missing one.

### Action

- The finding on dns-03 is closed as a false positive, with the package, the notice and the start time beside it.
- The Linux team reads the same two facts on dns-01, dns-02 and dns-04 on the same afternoon.
- The Linux team repairs the scanner's login on the four servers before the next Saturday, so that the scanner reads the package and not the greeting.

### Check

At 17:20 the answers are there. Two servers have release 14 and were restarted on the same night. On dns-04 release 14 is installed, but the service has been running since 3 September. It still uses the old program in memory. The server with the finding was in order, and a server without a finding was not. The team restarts the service on Thursday night, in the maintenance window for the name servers, and reads the start time again.

What would have changed the decision at 16:45? A release lower than 12, or a start before the installation. Then the conversation tonight would have been a different one.

## Knowledge check

1. Two findings are both rated Critical. For the first, the evidence is a version from a greeting. For the second, it is the package list, read with a login. Which one do you check first by hand, and why?

Answer: The first one, because its evidence is weak: the service may be repaired although the greeting shows the old number. The second is already based on what the system says about itself. This is about certainty. Which of the two is *repaired* first is another decision, and Session 05 deals with it.

2. The scanner's feed did not arrive for four weeks because of an expired licence. All scans finished normally. What do you say about the reports of these weeks?

Answer: They show the flaws that were known to the scanner four weeks ago. For everything newer they are silent. Keep the reports, write the date of the feed on them, repair the licence and scan again before you compare the figures.

3. A test finds the program "PrintHelp 2.0" on 300 computers and reports nothing about it. May you write that PrintHelp has no known flaws?

Answer: No. The scanner recognised the program, but perhaps it has no test for it. Ask the maker of the scanner whether the feed covers it, and look at the notices of the maker of the program.

## Key terms

- **Backporting** — Putting a fix from a newer version into an older one, without changing the older version's main number.
- **Blind spot** — Something that a scanner or another source cannot see by its nature, even when everything works.
- **False negative** — A flaw that is there and that the scan does not report.
- **Feed** — The collection of tests that the maker of a scanner writes and sends to it.
- **Quality of detection** — A value that says how reliable the method of a scanner's test is.
- **Signature** — A description of the signs by which something is recognised.

## Summary

- A scanner compares signs with a feed. Read which sign it used before you believe or reject a finding.
- A greeting is weak evidence. The package or the update list is strong. A visible behaviour is stronger still.
- Backporting makes repaired software look old. A failed login or a missing test makes flawed software look clean.
- A clean report means: no known flaw was recognised in known products, by this method, on this day.
- **At work this week:** send the names of your five most important products to the person who runs the scanner, and ask which of them have tests.

## References

- *Technical Guide to Information Security Testing and Assessment*, NIST SP 800-115 (September 2008), National Institute of Standards and Technology, section 4.3 for vulnerability scanning: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf
- *Backporting Security Fixes*, Red Hat: https://access.redhat.com/security/updates/backporting
- *Reports and Vulnerability Management*, Greenbone OPENVAS SCAN manual, GOS 24.10, for the quality of detection: https://docs.greenbone.net/GSM-Manual/gos-24.10/en/reports.html
- *Feed comparison*, Greenbone: https://www.greenbone.net/en/feed-comparison/
- *Tenable Nessus Essentials*, Tenable: https://www.tenable.com/products/nessus/nessus-essentials
