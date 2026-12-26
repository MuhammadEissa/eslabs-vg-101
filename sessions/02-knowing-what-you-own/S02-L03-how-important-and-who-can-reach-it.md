# S02-L03 — How important, and who can reach it?

## Overview

A list of names does not help anybody to choose. If only one of three servers can be repaired tonight, the list must say how important each one is and who can reach it. This lesson shows how to rate both with written tests, so that two people give the same host the same rating.

## Learning objectives

- **VG101-S02-O3** Rate criticality and exposure, including internet-facing services

## 1. Everybody's server is critical

Mariam Qasim, who leads vulnerability management at Gulf Meridian Bank, asks six service owners to rate their servers: Low, Medium, High or Critical. A **service owner** is the person or department that answers for a service. The answers arrive within a day.

| Server | What it does | The owner writes |
|---|---|---|
| card-01 | Works out whether a card payment is allowed | Critical |
| GMB-SRV044 | Holds the plan of the meeting rooms | Critical |
| GMB-FS21 | Stores the files of the head office departments | Critical |
| GMB-SRV118 | Makes a weekly report for the marketing team | High |
| dns-02 | Helps every computer in the bank to find every other one | Medium |
| GMB-SRV009 | Keeps the timetable of the staff buses | High |

Five of the six answers say Critical or High. If they go into the list, the list says nothing: when almost everything is critical, nobody can choose.

And there is something worse in the table. Look at dns-02. The owner calls it Medium, because "nobody ever asks about it". But if the bank's address book of names stops, computers cannot find the payment system, the sign-in service or each other. It is one of the most important servers in the bank. It is quiet, so it looks unimportant.

The owners are not careless. They answered another question. Mariam asked "How critical is your server?", and people heard "How important is your work?" Nobody says "not very".

What should she ask instead? She needs questions about *facts*, with an answer that another person can check.

## 2. Asset criticality: a test in place of a feeling

**Asset criticality** is how much harm the organisation suffers if a host stops, tells its secrets or gives wrong results. It belongs to the host, and not to a flaw. A server without any flaw has the same criticality as before.

The bank has written one test for each rating:

| Rating | The bank's test |
|---|---|
| Critical | The bank cannot serve customers or pay within 4 hours without it, **or** it controls access to everything else |
| High | A main function stops within a day, **or** it holds confidential records |
| Medium | One team is slowed |
| Low | Little effect for a week |

A **main function** is the work of a whole branch, or a service that customers or all departments need. It *stops* if nobody can do it in another way on the same day.

You start at the top and take the **highest** rating whose test is met. These limits are the choice of this bank. A hospital would write "patients" where the bank writes "customers", and perhaps minutes in place of hours. The numbers are not the important part. The important part is that each line contains something that you can observe.

Now Mariam asks again. She does not use the word "critical" at all. She sends three questions:

1. *What stops if this server stops, and after how long?*
2. *What could somebody read on it that should stay secret?*
3. *What else could somebody reach or control if they controlled this server?*

| Server | The new answers | Which test? | Rating |
|---|---|---|---|
| card-01 | Without the card system, no card payment works, at once | Cannot pay within 4 hours | Critical |
| GMB-SRV044 | Two people book rooms by telephone | One team is slowed | Medium |
| GMB-FS21 | Personnel files and contracts | Holds confidential records | High |
| GMB-SRV118 | The report comes a week later | Little effect for a week | Low |
| dns-02 | Together, the four DNS servers let all systems find each other | Cannot serve customers or pay within 4 hours | Critical |
| GMB-SRV009 | Staff read the paper timetable on the wall | Little effect for a week | Low |

The same six servers now have four different ratings. You can explain each one with a sentence that has nothing to do with the position or the voice of the owner.

### Begin with groups, then look closer

The bank has 213 general servers, with names that start with GMB-SRV. Nobody can ask 213 sets of questions in a week. So the main list gives all of them one rating, Medium. This is quick and rough. It is a good beginning, if everybody knows that it is rough.

The three general servers in the table show why. Asked one by one, one stays Medium and two become Low. Others will go up. The main list keeps the rating of the group until the owners have answered for all of them. Until then, begin with the servers that could be *higher* than their group: those with confidential records, and those that control others. An error in this direction is the expensive one.

### The third question finds the quiet ones

The third question is easy to forget. Some servers do little that anybody sees, and yet they hold the keys to everything:

- a **domain controller**, a Windows server that checks the sign-ins of all staff: whoever controls it can create an account with any right;
- the server that installs updates: whoever controls it can install *any* program on all other servers;
- the backup servers: whoever controls them can destroy the copies that the bank would need after an attack.

For these hosts, "What happens if it stops?" gives a mild answer. If the update server stops on a Monday, nobody notices before Thursday. The real harm comes from somebody who *uses* it. This is why the bank's highest test has two halves, joined by "or".

### Rate the job, not the machine

The card system runs on two servers, card-01 and card-02. If only one of them stops, the other continues, and customers notice nothing. Is each of them Low, then?

No. Both do the same job, both hold the same data, and both usually have the same flaw, because they are built in the same way. An attacker who uses the flaw on one can use it on the other. So the bank rates the **job**: what happens if the card system stops? Every server that does this job gets the rating of the job.

Two machines for one job have another advantage. You can restart one after the other, during the day, without a break. This makes the repair easier. It does not make the servers less important. Keep the two thoughts apart.

### Where the owner's word counts

The test does not remove the owner from the decision. Only the owner knows what the server does, and how long the team can work without it. The owner gives the facts. The test gives the rating. When an owner disagrees with the result, ask for a fact that you did not have. "But it is really important" is not a new fact. "On the last day of each month, this report starts the salary payments" is one, and it changes the rating.

Also write the date beside the rating. Servers get new jobs. The bank checks the ratings with the owners every quarter.

## 3. Exposure: who can send something to it?

**Exposure** is how far a vulnerable thing can be reached by someone who could attack it. The bank keeps two values:

- **Internet-facing**: a stranger anywhere on the internet can send something to the host. The list says `internet`.
- **Internal**: only somebody who is already inside the organisation's network can reach it. The list says `internal`.

The bank's written test is: *"internet" if any service on the host answers an outside address, directly or through a shared address; otherwise "internal".*

Three words in this sentence need attention.

**"Any."** One open service is enough. A server can hide twenty services and show one. It is internet-facing.

**"Answers."** The test is about what happens, and not about what was planned. An address that exists on paper but never answers does not make a host internet-facing. An address that answers does, even if everybody agrees that it should not.

**"Shared."** Many organisations put several servers behind one public address. A device in front receives each request and passes it to one of them. A stranger sees one address, and cannot see how many servers stand behind it. All of them receive traffic from strangers. So all of them are internet-facing, and not only the device in front.

### The other direction does not count

Almost every computer in an office can open a web page. This does not make it internet-facing. The computer started the conversation. A stranger cannot start one with it. When you read a firewall rule or a network plan, ask who begins. Traffic that goes *out* does not make a host internet-facing. Traffic that may come *in* does.

An internal host can still be attacked, for example when an employee opens a harmful file. Internal means "one more door". It does not mean "safe".

## 4. How exposure really gets onto your list

Where do you get this fact? Here are four sources. They are in order, from the weakest to the strongest.

| Source | What it shows | How it can mislead |
|---|---|---|
| The network plan | What somebody intended | Plans are seldom changed after the building work |
| The address of the host | In which part of the network it stands | A rule on the firewall can lead outside traffic to an internal address |
| The firewall rules | What is allowed today | Hundreds of rules, and some of them are never used |
| A test from outside | What really answers | It shows one day; and it sees the public address, so somebody must say which host is behind it |

The last one is a scan of your public addresses from a place outside your network. For most organisations it is the best evidence. You need two halves: the scan says *which address answers*, and the network team says *where this address leads*. One half alone is not enough.

Four kinds of hosts are often marked wrongly:

1. **The temporary opening.** A supplier needed access for one week in 2024. The rule is still there.
2. **The forgotten second service.** Everybody knows that a server shows a web page to customers, and the page was moved to a new server. Nobody remembers the old file service on the same host. It still answers.
3. **The address that was used again.** A server was retired, and its internal address went to a new one. The firewall still leads strangers to this address, and now they reach the new server.
4. **The host that is wrongly marked "internet".** Somebody marked a whole part of the network in this way, to be careful. Then the word loses its meaning, and the urgent ones are hidden among the others.

The first three put a host in danger. The fourth costs time and attention. When you compare the list with the scan, look for both directions.

### Why this one fact has so much weight

Programs search the whole internet all the time, address by address. Nobody has to choose your organisation as a target. CISA, the US agency for cybersecurity, therefore tells organisations to begin with the question of which of their assets can be reached from the internet. Then comes the second question: which of them *need* this?

The question also stands in a rule. In June 2026, CISA published a directive with the name BOD 26-04. It tells US federal civilian agencies how fast they must install security updates. The time depends on four questions, and the first one is: is the asset exposed to the public internet? The others ask about known attacks, about automation and about the possible harm.

This directive binds only those US agencies. It does not bind a bank in the UAE. But it is a useful example, because it shows what your list is for. If nobody has filled the exposure column, the first of the four questions has no answer, and every decision after it is a guess.

## 5. Two columns, two meanings

You now have two columns. Do not mix them into one.

| | internal | internet |
|---|---|---|
| **Critical** | The card system | The firewall at the border to the internet |
| **High** | A file server with personnel files | A web form with customer complaints |
| **Medium** | The server for meeting rooms | A page with opening hours |

All six combinations exist, and each one is normal. An important host is not automatically exposed. An exposed host is not automatically important. If you make one number from the two, for example "risk level 3", a reader can no longer see why.

Do not mix either column with the severity of a flaw. The words are the same, and this causes real confusion. "A Critical host" speaks about the bank. "A Critical flaw" speaks about the software. Always say the second word.

### What to write when you do not know

Sometimes nobody can answer the three questions, because nobody knows what the host does. Then write **not rated**. Do not write Low, and do not leave the cell empty. Low is a statement: somebody looked and found little harm. An empty cell will be sorted to the end of the list. "Not rated" is a task with a name on it, and the next lesson shows whose name.

For exposure you should rarely need this answer. The test from outside does not have to know what a host does.

## Worked example

The events in this example are invented for the lesson.

### Finding

On Tuesday 5 January 2027 Mariam checks one line of the host list: `GMB-SRV063`, rated Medium with its whole group, exposure `internal`. The owner asks for Low. The host runs a form in which companies ask for an appointment with an adviser.

### Evidence

- The owner says: "If it stops, companies telephone us. The team of four advisers would need more time for a few days."
- The form stores the name of the company, a telephone number and the subject of the talk. One subject in a recent entry is "sale of the company, please keep confidential".
- The outside scan of December shows no answer from any address that leads to this host.
- The network team says: "The form will be opened to the internet in February. The rule is written, but it is not active."
- **Not confirmed:** how many entries hold confidential subjects. Mariam saw one of about 300 entries.

### Decision

The first answer meets the test for Medium: one team is slowed. But the second fact meets a higher one: the host holds confidential records. Take the highest test that is met, so the rating is **High**. The exposure stays **internal**, because nothing answers from outside today. A plan does not change the value, just as an old plan does not.

### Action

Mariam writes the new rating beside the rating of the group, with the date and the sentence that decided it. The main list takes it over at the next quarterly review. She asks the owner whether the form must keep old entries. If they are deleted after the appointment, the rating can go back to Medium. She writes a reminder for the day on which the rule becomes active: on this day the exposure changes to `internet`, and the server should be up to date before it.

### Check

In February, a scan from outside shows whether the form answers. The list must show `internet` on the same day. After the owner deletes the old entries, Mariam looks at the form again before she changes the rating.

## Knowledge check

1. An owner writes: "Our server is Critical. The director uses it every day." Which question do you ask next?

Answer: What stops if the server stops, and after how long? Who uses a server is not a test. If the director can wait a week for it, the rating is Low, unless it holds confidential records or controls other systems.

2. A server has an internal address. A public address leads to it, and a sign-in page answers there. The network plan says "internal". What do you write in the list, and why?

Answer: `internet`. A service on the host answers an outside address. The plan was written before somebody added the rule, and the internal address does not show where the firewall sends outside traffic.

3. A host has no rating, because nobody knows what it does. A colleague writes "Low", so that the column is complete. What is the harm?

Answer: "Low" says that somebody checked and found little effect. A reader will trust it, and nobody will look again. "Not rated" keeps the question visible.

## Key terms

- **Asset criticality** — How much harm the organisation suffers if a host stops, tells its secrets or gives wrong results; it belongs to the host and not to the flaw.
- **BOD 26-04** — A directive of the US agency CISA (June 2026) that sets times for security updates from exposure, known exploitation, automation and impact; it binds US federal civilian agencies only.
- **Domain controller** — A Windows server that checks the sign-ins of all staff.
- **Exposure** — How far a vulnerable thing can be reached by someone who could attack it.
- **Internal** — Of a host: only somebody who is already inside the organisation's network can reach it.
- **Internet-facing** — Of a host: a stranger anywhere on the internet can send something to it.
- **Service owner** — The bank's name for the application owner: the person or department that answers for a service, agrees its downtime and usually owns its risk.
- **Shared address** — One public address behind which several servers do the same job.

## Summary

- Do not ask "How critical is it?" Ask what stops, what is secret and what else can be controlled.
- Take the highest test that is met, and rate the job when several servers share it.
- A host is internet-facing if any service on it answers from outside. A test shows this, and a plan does not.
- Importance and exposure are two columns. "Not rated" is an honest value, and Low is not a substitute.
- **At work this week:** take one host with the rating Critical, and find the sentence that proves it.

## References

- *Internet Exposure Reduction Guidance*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/resources-tools/resources/exposure-reduction
- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- *SP 800-40r4: Guide to Enterprise Patch Management Planning*, section 3.2, NIST: https://csrc.nist.gov/pubs/sp/800/40/r4/final
