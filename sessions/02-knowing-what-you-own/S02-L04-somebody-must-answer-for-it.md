# S02-L04 — Somebody must answer for it

## Overview

Some hosts have no owner, and some run systems that get no more security updates. Often it is the same host. This lesson shows how to find a person who can decide, what to do while nobody does, and how to deal with a system after its support has ended.

## Learning objectives

- **VG101-S02-O4** Assign an accountable owner and handle orphan and end-of-life systems

## 1. The server that nobody dares to switch off

In a cloud account of Gulf Meridian Bank there is a virtual server with the name vm-guarantee. It is not on the host list. It runs, and it answers on the network. The field "owner" shows the name of an employee who left the bank in 2024. Nobody has signed in since then.

A flaw has been found on it. The Server team can install the update, but the server must restart, and nobody can say what happens then. Khalid Aziz, who leads the Linux team, says: "Switch it off. If somebody needs it, they will call." Faisal Darwish, who leads the Server team, says: "And if it is the salary run on the last day of the month?"

What would you do? There are three choices on the table:

1. **Leave it.** Nobody is angry today. The flaw stays, next month there is another one, and the server becomes older every day.
2. **Switch it off now.** Perhaps nothing happens. Perhaps something stops at three in the morning on the last day of the month.
3. **Find somebody who can decide**, with a date on which the bank will act if nobody is found.

Most organisations take the first choice for years without ever deciding to. It needs no meeting and no signature. The third choice is the subject of this lesson.

## 2. Who is the owner?

The word "owner" is used for at least four different people:

| Person | What they do | Can they accept the risk? |
|---|---|---|
| The user | Works with the service every day | No |
| The administrator | Installs, restarts and repairs | No. They carry out decisions |
| The payer | Has the machine in the budget | Sometimes |
| The **service owner** | Answers for the service, agrees its downtime and usually owns its risk | Yes |

For the host list you need the fourth person. A good name in this column can answer three questions: *May we restart it on Thursday? What happens if we do not? Do you accept this for another month?*

Test the name before you write it down. "The IT department" is not an owner: nobody in it feels addressed. A person who left is not an owner. A project that has finished is not an owner. A supplier is not an owner either: the supplier can do work, and the organisation keeps the risk. The best entry is a **role** in a department that still exists, such as "head of Payments IT". People change jobs, and the role stays.

### Accountable is one name

You may write several names for help, and one name for the decision. The person who must answer for the result is called **accountable**. If two departments share a server, let them choose one. If the list shows two names, each will believe that the other one is dealing with it.

## 3. A host without an owner

An **orphan host** is a host for which nobody answers. Orphans are normal. They come from finished projects, from employees who leave, from departments that merge and from tests that were never switched off. A new inventory will always find some. This is a success of the inventory, and not a failure.

### Search in the right order

Look for facts on the host and in the records. Begin with those that are quick.

1. **Who pays?** Look into the purchase records, or the bill of the cloud. Somebody has this machine in a budget.
2. **Who made it?** The platform for virtual machines, the change records and old tickets often keep a name.
3. **What does it do?** What the host's own services say about themselves is a clue: a web page with a title, a shared folder with a name.
4. **Who uses it?** The firewall shows which computers connect to it. Ask their users.
5. **Who signed in last?** Even an old name leads to a department, and the department to a colleague who remembers.

Each step gives you a *clue*, and not an owner. A payer may know nothing about the service. Ask a precise question: "This server has a shared folder with the name of your department. Do you still use it, and who may decide about it?" Do not send a message to everybody with the question "Does anybody know this server?" Everybody will assume that somebody else will answer.

### The rule for the time in between

The search can take weeks. During this time, somebody must be able to decide. This is the bank's rule:

> The owner of an orphan is the head of the team that pays for it. If nobody pays, IT Infrastructure is the temporary owner for 30 days. If no other owner is found by then, the host is switched off.

The rule has three useful parts. It names a person **today**, so a flaw can be repaired tomorrow. It has an **end**, so the temporary owner does not become the permanent one without a decision. And it says what happens if nobody speaks. The silence of the organisation then leads to a safe result. Without the last part, silence means that the server stays for ever.

A temporary owner is a real owner. He or she may agree to a restart, install an update, or close a connection. The bank chose IT Infrastructure because this department runs the data centre. In your organisation it may be another one. The number 30 is also a choice.

### Switch off, and do not destroy

"Switched off" is not "deleted". Between the two lies some time in which a mistake can be repaired. A careful end has five steps:

1. Announce the date to the departments that the clues point to.
2. Make a copy of the host, and test that the copy can be read.
3. Close the network connection first. If somebody calls, you can open it again in a minute.
4. Switch the host off. Wait long enough to include the end of a month and, if you can, the end of a quarter.
5. Then delete it, remove its accounts and its firewall rules, and set the line in the list to "retired" with a date.

Step 4 answers Faisal's question about the salary run. If something breaks, it breaks while the bank can still go back.

## 4. When the maker stops

Every product has an end. **End of support** is the date after which the maker no longer publishes security updates for a version. Many people also say "end of life". On the day after this date, the host works exactly as before. This is the difficulty: nothing breaks, so nothing seems urgent. But new flaws will still be found in the product, and for them you will receive no repair.

At the time of writing (December 2026), these are three published dates:

| Product | Security updates end |
|---|---|
| Windows 11 version 24H2, Home and Pro | 13 October 2026 |
| Windows 11 version 24H2, Enterprise and Education | 12 October 2027 |
| Windows Server 2019 | 9 January 2029 |

Look at the first two lines. It is the same product with the same version number, and the dates are one year apart. The **edition**, the form in which the product was sold, decides. A host list that says only "Windows 11" cannot answer the question.

### "Supported" has several meanings

Makers use many words, so read the maker's own page for your product.

- Some makers have two phases. In the second, often called **extended support**, there are no new functions, but there are still security updates. For your purpose the end of the second phase is the important date.
- Some makers sell more time. For Windows Server 2016, Microsoft offers up to three more years of security updates for money. This helps only the organisations that buy it. A host is not covered because an offer exists.
- For some free systems, another group continues after the first team stops. Debian 12 left its full support in July 2026, and a separate group provides long-term support until June 2028. Is this enough for you? Many organisations say yes. Write down the decision, and which date you use.

So the list needs more than the name of the system. It needs the version, the edition, the end date, the page where you found it, and whether you have bought more time.

### Look ahead, and not only back

A list of systems whose support has *ended* comes too late. To replace a server you need money, a test and an agreed date. This takes months. So ask two questions at every review: *what has ended?* and *what will end in the next period?* Choose a period that is longer than your slowest replacement. Many organisations look twelve months ahead.

CISA shows the same thought in an order from February 2026, BOD 26-02. US federal civilian agencies must find the devices at the edge of their networks that have reached the end of support, or will reach it within the next twelve months. An **edge device** stands at the border between a network and the internet, such as a router or a firewall. Within eighteen months at the latest, the devices must be gone. This order binds only those US agencies. For everybody else, it names a good place to begin: old devices that a stranger can reach.

## 5. Four ways out

A host with an ended system needs a decision. There are four honest ones, and here they are in the order in which you should try them.

| Way | When it fits | What it needs |
|---|---|---|
| **Retire** | Nobody uses the service any more | An owner who says so |
| **Upgrade or replace** | The service is needed | Money, a test and a date |
| **Buy more time** | The replacement needs months, and the maker sells updates | A contract, and an end date for it too |
| **Isolate, with a written exception** | None of the others is possible yet | A list of allowed connections, a name, an end date and a check |

To **isolate** a host means to allow only the few connections that its job needs, and to block all others. This makes an attack harder. It repairs nothing. So it needs an **exception**: a written permission not to follow a rule in one named case, with a reason, a name and an end date.

A fifth way is common, and it is not honest: to write "accepted" beside the host, with no date and no name. This is choice number one from the beginning of this lesson with a nicer name.

### Which one comes first?

If you have twenty hosts with an ended system and time for five, use the two columns from the last lesson. A device that strangers can reach comes before an internal one. An important one comes before an unimportant one. Then look at the work. Forty identical office computers may need one plan and one weekend, and one old server may need half a year. Start the long one early, even if it is not the first on the list.

## Worked example

This example continues with the invented server vm-guarantee.

### Finding

On Monday 4 January 2027 the review of the cloud account shows vm-guarantee with an owner who left the bank in 2024. The host is internal. Its system, Windows Server 2019, is supported until 9 January 2029. An update for an ordinary flaw is waiting.

### Evidence

- The bill of the cloud account shows that the department Treasury Operations pays for the server.
- A shared folder on it has the name "Guarantees 2020". The newest file is from November 2026.
- The firewall shows two connections in December, both from computers of Treasury Operations, both on the last working day.
- The platform shows that the employee who left created the server in 2020.
- **Not confirmed:** what the two connections did. Treasury Operations has not answered yet.

### Decision

A department pays, so the head of Treasury Operations is the owner from today. The temporary rule is not needed. The server is not retired, because a file from November and two connections in December show that somebody uses it. "Nobody signed in since 2024" was true, and it was not the whole truth: a program can use a server without a person who signs in.

### Action

Mariam Qasim writes to the head of Treasury Operations: "You are now shown as the owner of vm-guarantee, because your department pays for it. It seems to be used on the last working day of the month. May we restart it on Thursday 14 January? Please tell us by Monday 11 January who may decide about this server in the future." She copies nobody, so that it is clear who should answer.

### Check

By 11 January the list shows a role, and not a former employee. After the restart, somebody in Treasury Operations opens a file in the shared folder. On Friday 29 January, the last working day of the month, Mariam asks whether everything worked. If the department says that the server is not theirs, the search continues, but the owner in the list stays until a better one is found.

## Case

Al Noor Health is a fictional hospital group in Abu Dhabi with a second hospital in Al Ain. In January 2027 it reviews its host list. Maha Idris, the IT operations manager, must propose what to do with three entries by the end of the week.

| Entry | What the list says | What Maha finds |
|---|---|---|
| anh-clin-08 | Clinical application server, owner: Clinical applications team | Switched off since November 2026. The change record says that it was replaced, and that its data was moved |
| anh-wks-aan-061 to -108, 48 office computers in Al Ain | Windows 11, owner: Endpoint team | Version 24H2, edition Pro, read from the computers by the tool that installs updates |
| anh-lab-03 | Laboratory instrument server, owner: Server team | Windows Server 2016. The maker of the instrument has tested only this version. No extra support was bought |

It is Friday 22 January 2027. Use the dates in section 4, and one more: support for Windows Server 2016 ended on 12 January 2027.

1. Which of the three entries is not a host any more, and what should happen to its line?
2. What is missing in the entry for the 48 computers, and what does the missing fact change?
3. The Server team says about anh-lab-03: "We cannot upgrade it, so there is nothing to decide." What do you answer? Name a decision, who takes it, and until when it is valid.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. anh-clin-08.** It is retired. The silence is explained by a record, and the record fits the date. Do not delete the line. Set it to "retired", with the date and the number of the change record, and take the host out of all counts. Maha should also ask whether its account in the directory and its firewall rules were removed.

**2. The edition.** "Windows 11" is not enough, and "Windows 11 24H2" is not enough either. Maha's reading from the computers fills the gap: they run Pro. The Pro edition of 24H2 lost its updates on 13 October 2026, while Enterprise has them until 12 October 2027. So these 48 computers have been without security updates for more than three months. The Endpoint team upgrades them to a supported version, or changes the edition. As they are all the same, one tested plan covers them all.

**3. anh-lab-03.** There is a decision: whether the hospital accepts this host without updates, and under which conditions. Possible conditions are that the server may talk only to its instrument and to the one system that receives the results, and that the maker of the instrument gives a date for a newer version. Paid updates from Microsoft are another choice, if the maker of the instrument allows them. The Server team can propose and carry out. It should not accept the risk alone, because the laboratory and its patients carry the harm. The person must have authority over both, for example the hospital director, after the laboratory has explained what a failure means. The decision needs an end date, such as three months. A name without a date would make it permanent. Other dates and conditions are good answers if you can give a reason.

## Knowledge check

1. The owner column says "IT department". You call three people there, and each one says: "Not mine." Is this host an orphan, and what do you do next?

Answer: Yes. The cell is full, but nobody answers for the host. Collect the clues in the order of section 3, and ask one department a precise question. Then replace the entry by one role that can agree to a restart.

2. Why does the bank's rule say what happens after 30 days?

Answer: Without an end, the temporary owner would stay for ever, and nobody would search any more. The rule turns silence into a decision: if nobody needs the host enough to answer for it, it is switched off.

3. A colleague says: "The support ended yesterday, and the server still works. So we have time." Which part is right, and which part is missing?

Answer: The server does still work, and no new danger appeared overnight. But from now on, a new flaw in this system will get no repair from the maker. The missing part is a decision with a date: retire, replace, buy more time, or isolate with an exception.

## Key terms

- **Accountable** — Of a person: the one who must answer for the result.
- **Edge device** — A device at the border between a network and the internet, such as a router or a firewall.
- **Edition** — The form in which a product was sold, such as Pro or Enterprise; support dates can depend on it.
- **End of support** — The date after which the maker no longer publishes security updates for a version.
- **Exception** — A written permission not to follow a rule in one named case, with a reason, a name and an end date.
- **Extended support** — A later phase of support without new functions, but still with security updates.
- **Isolate** — To allow only the few connections that a host needs for its job, and to block all others.
- **Orphan host** — A host for which nobody answers.
- **Service owner** — The bank's name for the application owner: the person or department that answers for a service, agrees its downtime and usually owns its risk.

## Summary

- An owner is a role that can agree to a restart and accept a risk. A user, a former employee or a finished project cannot.
- A rule for orphans needs a name today, an end date, and a result if nobody answers.
- Switch off in steps, and keep a copy until the end of a month has passed.
- For the end of support you need version, edition, date and whether more time was bought.
- **At work this week:** find one host whose owner has left, and ask the department that pays for it one precise question.

## References

- *Windows 11 release information*, Microsoft: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
- *Windows Server release information*, Microsoft: https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info
- *Debian Releases*, Debian: https://www.debian.org/releases/
- *BOD 26-02: Mitigating Risk From End-of-Support Edge Devices* (February 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices
