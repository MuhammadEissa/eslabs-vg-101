# S09-L01 — Is this an emergency?

## Overview

Most vulnerabilities can wait for the next window. A few cannot wait until tonight. If you treat too many as urgent, people stop answering the phone. If you treat too few as urgent, an attacker is faster than you. This lesson gives you a short test, and it shows how to decide when half of the facts are missing.

## Learning objectives

- **VG101-S09-O1** Decide when a vulnerability is an emergency

## 1. Two messages at 08:40

It is Thursday, 08:40, at a small transport company. Two messages arrive.

**Message A.** "Flaw in our drawing program, score 9.8. An attacker sends a prepared file. If the user opens it, the attacker can run commands on the computer. A fix is ready. No attacks are known." The company has the program on 60 office computers.

**Message B.** "Flaw in our parcel portal. We have no score yet. A stranger can sign in without a password. Attackers have used it since Tuesday. We have no fix." The company has the portal on one server. Customers reach it from the internet.

You have one team, and it is Thursday. Which message changes your morning?

Many people choose A, because 9.8 is a frightening number and 60 is more than 1. But look at what must happen before damage is done.

| | Message A | Message B |
|---|---|---|
| Do we have it? | Yes, 60 computers | Yes, 1 server |
| Is it used in attacks today? | Not known to the maker | Yes, since Tuesday |
| What must the attacker do? | Send a file, and wait until somebody opens it | Open a web page |
| Is there a fix? | Yes | No |
| When would normal work close it? | Next Wednesday | Nobody can say |

Message B cannot wait for normal work. There is no fix to wait for, and strangers may already have tried the door. Message A is serious, and it has a normal answer: install the update quickly, in the usual way.

An **emergency** is not the same as a severe flaw. It is a situation in which the normal way of working is too slow to prevent serious damage.

## 2. Three questions

You need a test that works at 08:40 and also at 03:00, with a tired person on the phone. Gulf Meridian Bank uses three questions. They are the bank's own choice. Another organisation can choose other words, but it should write them down before the first bad morning.

Declare an emergency when three things are true together:

- **(a)** the flaw is on one of our hosts, or may be;
- **(b)** an attacker could use it before the normal plan would close it;
- **(c)** the damage could reach a Critical service, our customers or the control of other systems.

Let us use the test on the two messages.

**Message A.** (a) Yes. (b) The update can be on all 60 computers by Wednesday. No attack is known. It is possible that somebody sends such a file before Wednesday, but nothing points to it today. The company answers "not likely before Wednesday". (c) Perhaps: one computer is a way into the network. The three things are not true together. This is urgent work, and not an emergency.

**Message B.** (a) Yes. (b) Yes: attacks happen now, the server is on the internet, and no normal plan would close it. (c) Yes: the portal holds the addresses of customers. All three are true. This is an emergency.

### Question (b) is about two dates

People often answer (b) with a feeling. It becomes easier if you write down two dates:

1. **The day on which the normal plan closes the flaw.** Take it from the calendar: the next window, the next group of hosts, the last host.
2. **The day on which somebody could use it against you.** Often you cannot know this day. You can look for signs: reports of attacks, published attack code, a path from the internet, no password needed.

If the second day is probably after the first one, use the normal plan. If it is probably before it, the normal plan is too slow.

Here is an example with numbers. A maker publishes a fix on 3 May. The normal plan installs it on the last host on 19 May. On 6 May, a security agency reports attacks.

- On 3 May, the plan needs 16 days, and nothing says that attackers are faster.
- On 6 May, 13 days are left, and attackers are already at work. The answer to (b) has changed, although nothing changed in your network.

So the test is not done once. You do it again when a fact changes.

## 3. When you do not know

At the start, the honest answer to most questions is "we do not know". What do you do with it?

The bank has a clear line: **"Not known" counts as "yes" until somebody has checked it.** The reason is the price of the two possible errors. If you count it as "yes" and you are wrong, some people have worked an evening too much. If you count it as "no" and you are wrong, nobody looks, and nobody notices the error either.

This line has a second half that people forget: *until somebody has checked it*. An unknown must not stay unknown. For each one, write who checks it, and by when.

| Not known at 08:40 | Who can find out? | How long does it take? |
|---|---|---|
| Is the portal in use at our second office? | The IT lead of this office | 20 minutes |
| Which version do we have? | The person who runs the server | 10 minutes |
| Did attackers try our server? | The person who reads the logs | Some hours for a first look |
| When will the maker have a fix? | The maker. Perhaps nobody | Do not wait for it |

After half an hour, two of the four unknowns are gone. This is time well spent, and you do it *while* the first protection is prepared, not before it.

### An assumption is not a fact

You will often say: "I assume that only our main office uses it." An **assumption** is something that you treat as true, although nobody has shown it yet. Assumptions are necessary. Without them you could never decide. They become dangerous when they are written down as facts, because then nobody checks them.

Mark each one. "We **assume** that only the main office has the portal. Source: the product list, last checked in January." If the second office calls at noon and says "we have it too", you find every decision that depended on this line.

### "Do we have it?" is harder than it looks

The first list that you ask is usually the list of products. It is a good start and a weak proof. The list says what somebody knew on the day of the last entry. A department may have bought a second copy since then. A server may have moved, and nobody changed the line.

So ask more than one source, and prefer sources that nobody typed by hand:

- the list of programs that a scan with a login read from the hosts;
- the maker's notice, which often says how to recognise the product on a host;
- the connections in the network: who talks to whom, and on which port;
- the people who run the service.

A **port** is a numbered entrance on a host through which one program can receive messages. A port number alone proves little, because two different programs can use the same one. It tells you where to look next.

And write down what your sources *cannot* see. A scan with a login says nothing about a host that refused the login.

## 4. What a false alarm costs

Why not call everything an emergency, to be safe? Because it is not safe.

An emergency at the bank calls about 12 people. They leave their other work for a day. That is 12 × 8 = 96 hours. If you do this every week for flaws that could wait, you lose 96 hours each week, and these are the hours that would have closed the ordinary findings.

There is also a price that does not show in hours. An emergency change skips steps. The test is shorter. Fewer people read the plan. A hurried change on a payment server can stop payments, and then you have caused the damage yourself. And after the fourth false alarm, people answer the fifth call more slowly.

There is a middle way, and you will use it more often than the emergency.

| Situation | What you do |
|---|---|
| All three things are true | Propose an emergency now |
| Two are true, and the third is unknown | Treat it as true, propose an emergency, and check the unknown first |
| (b) is "no" today, but it could change | Normal class. Write down what would change it, and look again at a set time |
| (a) is "no", and it was checked | Close it, with the evidence |

Try it with a third message. "Flaw in our heating control. Attackers use it. It can be reached only from one computer in the cellar, and the maker visits us on Monday." (a) is "yes". For (b), somebody must first stand in the cellar, so the visit on Monday is probably fast enough. For (c), the building becomes cold, and no other system depends on it. This is not an emergency, although the word "attackers" is in the message. If the cellar computer is also connected to the office network, ask again.

"Urgent" is an ordinary word. At the bank, the ordinary classes P2 and P3 already have dates of 14 and 30 days. A P2 that is done in three days, because the team had time, is good work and needs no alarm.

## 5. Who says it, and for how long?

You are an analyst. You do not declare an emergency. You **propose** it, with the three answers. At the bank, the vulnerability management lead takes the proposal to the CISO, and the CISO declares it. The CISO is the chief information security officer, the most senior person responsible for security.

There is a reason for two people. The first person knows the facts. The second person can take 12 people away from their work, and answers for that.

The way to these people must be written down *before* it is needed: who is called first, how many minutes you wait, and who is next. At the bank, each person has 30 minutes to answer before the next one is called. Without such a rule, the analyst waits politely while the hours pass.

A good proposal fits into one minute on the phone:

1. what the flaw is, and where we have it, with "known" and "not known";
2. the three answers;
3. what you want to do in the next hour, and what it stops;
4. when you call again.

### An emergency has an end

A declaration without a time stays open forever, and then nobody takes the next one seriously. So the decision names a time at which people look at it again. At this time there are three results: it goes on, it becomes smaller, or it ends. It ends when the danger is under control *and* normal work can do the rest. It does not end because everybody is tired.

### What happens to the class?

An emergency is always P1 at the bank: 3 days to fix, and the CISO approves each exception. This is the only way in which a person can move a finding to P1 by a decision. The bank's priority rule has no other.

Why is a decision needed at all? The rule works with published facts: a CVSS score, an EPSS value, an entry on the KEV list. The KEV list is a public list of flaws that were used in real attacks. CISA, an agency of the United States, looks after it. On the first morning of a new flaw, none of these may exist. The rule then gives the class for a missing score, P2 or P3. That is a sensible place for a flaw that nobody has looked at yet. It is too slow for a flaw that is used today against a product that you have. The rule is right for the 500 ordinary findings, and a named person decides about the one that does not fit.

CISA itself says that a class is not fixed. Its current directive for the federal agencies of the United States, BOD 26-04, has this sentence: "The timelines for each asset are dynamic as facts change." The directive does not bind the bank. The idea is useful everywhere.

## Worked example

The program and its flaw are invented.

### Finding

It is Tuesday 2 February 2027, 09:15, at Gulf Meridian Bank. A news site writes: "Critical hole in Postlane Relay: act now!" Postlane Relay sends e-mail for other programs. The maker gives a score of 9.1 (CVSS-B, v4.0). The head of a business department has already sent the article to the CISO, with the question: "Is this an emergency for us?"

### Evidence

- The program runs on GMB-MAIL01, the server that sends the e-mails of the bank's applications. The list of programs of the last scan with a login shows version 8.3. No other host has the program or its main file.
- The flaw is in the administration page. An attacker who reaches this page can change where e-mails go.
- The internal firewall allows this page only from 12 workstations of the Server team. A test from an office computer this morning got no answer.
- The maker published version 8.4 yesterday. It closes the flaw. Neither the maker nor CISA reports attacks.
- **Not confirmed:** whether attack code is public. Nobody at the bank has seen any.

### Decision

The analyst writes down the three answers.

- (a) Yes, on one host.
- (b) No, as far as we know today. An attacker must first control one of 12 workstations, and nobody reports attacks. The normal plan can close it in February.
- (c) Yes, until somebody shows the opposite. The e-mails go to staff. With a false one, an attacker could collect passwords for other systems.

The three things are not true together. The analyst does not propose an emergency. The rule gives P3: the score is 7.0 or more, the host is internal and it is rated Medium. Day 30 is 4 March.

The analyst also writes what would change the answer: a report of attacks, public attack code, or another path to the page. The next look is on Thursday 4 February, at 10:00.

### Action

The Server team gets a normal ticket for version 8.4 in the next window of the host. The analyst answers the CISO in three sentences: "We have this program on one internal server. Only 12 workstations of the Server team can reach the page with the flaw, and no attacks are reported. We update it in February, and we look at it again on Thursday at 10:00."

### Check

On Thursday at 10:00, the analyst reads the maker's page and the KEV list again. Nothing has changed, and the test from an office computer still gets no answer. The entry stays at P3. After the update, the next scan must show version 8.4 on GMB-MAIL01, at the latest on 4 March.

Would the answer be the same if the page could be reached from the internet? No. Then (b) would be "yes" on the first day.

## Knowledge check

1. A flaw has a score of 9.9. It is in a program that you use on one test server without any connection to other networks. The maker reports attacks. Is it an emergency by the bank's test?

Answer: No. Question (a) is "yes". But without a connection, an attacker can hardly reach the server before the normal plan, and the damage does not reach a Critical service, customers or other systems. Check that the server really has no connection, and use the normal class.

2. It is 07:00. You do not know if you have the affected product. The maker reports attacks from the internet, without a password. The product manages the passwords of other systems. What do you do?

Answer: "Not known" counts as "yes", so all three are treated as true. Propose an emergency now. At the same time, ask at least two sources where the product could be, with a name and a time for each. If a check shows that you do not have it, end the emergency with this evidence.

3. An emergency was declared on Monday. On Wednesday all hosts are protected and tested, and the update is planned for Thursday in a normal window. A colleague says: "Keep it open, it feels safer." What do you answer?

Answer: Look at it at the time that was agreed. If the danger is under control and normal work can do the rest, end the emergency and write down why. The open work keeps its owner and its date. An emergency that never ends makes the next one weaker.

## Key terms

- **Assumption** — Something that you treat as true although nobody has shown it yet; you write it down so that somebody can check it.
- **CISO** — Chief information security officer: the most senior person responsible for security in an organisation.
- **Emergency** — A situation in which the normal way of working is too slow to prevent serious damage.
- **Emergency test** — The bank's three questions that decide whether a flaw is an emergency: do we have it, is an attacker faster than the normal plan, and how far could the damage go.
- **KEV catalogue** — CISA's public list of vulnerabilities for which it has reliable evidence of real attacks.
- **Port** — A numbered entrance on a host through which one program can receive messages.

## Summary

- A severe flaw is not yet an emergency. An emergency means that the normal plan is too slow to prevent serious damage.
- Ask three questions: do we have it, could an attacker be faster than our plan, and could the damage go far?
- "Not known" counts as "yes" until somebody has checked it. Give each unknown a name and a time.
- An analyst proposes, a named person declares, and the decision has a time for the next look.
- **At work this week:** find out who can declare an emergency at your organisation, and whom you call if this person does not answer within 30 minutes. If nobody can tell you, you have found your first piece of work.

## References

- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- *Known Exploited Vulnerabilities Catalog*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
