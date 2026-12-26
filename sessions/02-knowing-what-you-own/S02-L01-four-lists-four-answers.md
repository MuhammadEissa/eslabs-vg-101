# S02-L01 — Four lists, four answers

## Overview

Somebody must update every computer in a small office by Friday. Four systems each give the number of computers, and the four numbers differ. This lesson explains how each system learns that a computer exists, and which computers it can never see.

## Learning objectives

- **VG101-S02-O1** Name the sources of asset data and what each misses

## 1. How many computers are in this office?

Leave the bank for a moment. A small travel company has one office. A serious flaw is found in the system that all its computers use, and the maker has released an update. The IT administrator must install it on every computer by Friday. An engineer from outside will help, and he charges for each computer. So he asks a simple question on the phone: "How many are there?"

The administrator has four places to look. She opens all four.

| Where she looks | Number of computers |
|---|---|
| The list of computers that staff can sign in to | 7 |
| The console of the security program. A console is the screen from which you control a tool | 5 |
| The network scan of last night | 5 |
| The invoices | 8 |

What does she tell the engineer? Seven, because it is in the middle? Eight, because the highest number is the safest? She could also ask for the average, but nobody can update 6.25 computers.

She does something better. She walks through the office with a sheet of paper and finds **ten** devices. Then she writes down who had seen each one.

| Device | Sign-in list | Security program | Last night's scan | Invoices |
|---|---|---|---|---|
| Reception computer | yes | yes | yes | yes |
| Laptop 1 | yes | yes | no, it was at home | yes |
| Laptop 2 | yes | yes | no, it was at home | yes |
| Laptop 3 | yes | yes | no, it was at home | yes |
| Laptop 4 | yes | yes, but the last message is two months old | no, it is with an employee on long leave | yes |
| File server | yes | no, the installation failed | yes | yes |
| Printer | no | no | yes | yes |
| Internet router | no | no | yes | no, it is rented |
| Small computer for the door camera | no | no | yes | no, the camera company brought it |
| Test laptop of a colleague | no | no | no, it was switched off in a cupboard | no, it is his own |

Count the word "yes" in each column. The sign-in list has 6 of the ten devices, and the console has 5. The scan has 5, and the invoices have 7. But the administrator had read 7 on the sign-in list and 8 in the invoices. Both lists hold one more computer: an old one that was thrown away last year. Nobody had removed it.

Look at three things in this small table.

- **Every list is wrong, and none is broken.** Each system did its own work correctly. It was never built to answer the question "what do we own?"
- **The numbers can agree and still mean different things.** The console and the scan both say 5. Only one device, the reception computer, is in both.
- **All four lists together still miss one device.** The colleague's test laptop is on no list. She found it because she walked.

Now she can answer the engineer: ten devices, of which some may not use the system with the flaw. She also knows where each one is, and this was the harder part of the question.

## 2. How each source learns that a host exists

A **host** is any computer or device with its own place on the network. A **source**, in this session, is any system that can tell you which hosts exist. No organisation has one perfect source. Most have four that are useful. To use them well, ask one question about each: *what must happen before a host appears here?*

### The directory

The **directory** is the central service that knows an organisation's user accounts and computers. In many organisations it is Active Directory from Microsoft. When somebody joins a Windows computer to the **domain**, the group of computers and accounts that one directory controls, the directory makes an account for that computer. From this day on, staff can sign in there with their usual password.

So a host appears in the directory when **somebody joins it to the domain**.

The directory knows the computer's name, its operating system and roughly when it last signed in. It often has a field for the person or department that manages it. It is a good source for Windows computers in offices.

### The endpoint agent

An **agent** is a small program that is installed on a host and reports to a central console. In this session the **endpoint agent** is the agent of a security product. The bank uses **EDR**, endpoint detection and response: a program on a host that watches for signs of an attack and reports them.

A host appears in the console when **the program is installed, runs and can reach the console**.

The agent sits on the host itself. It therefore knows many details exactly: the operating system, the version, the serial number, the last contact. A **serial number** is the number that the maker gives to one single machine. The agent is the best witness for the hosts that it is on, and it knows nothing about all others.

### The scanner

A **vulnerability scanner** checks computers and devices for signs of known flaws. Before it can check anything, it must find out which addresses answer. This part is called **discovery**. Even an organisation that has no other list can start here.

A host appears in the scan when **it is switched on, is in a network that the scan covers, and answers**.

What the scanner knows depends on how it looks. If it may log in, it reads the operating system from the host. If it may not, it sees only what the host's network services say about themselves, and it guesses the rest. The next session is about this difference. For today, remember that a scan can give you a fact or a guess, and that a good export says which one it is.

### The purchase records

The finance department keeps a register of what the organisation bought, because it must report the value of its property. A host appears there when **somebody pays an invoice for it**.

The register knows things that no technical source knows: the date, the price, the department that paid, often the serial number. It usually does not know what the host is called today, or what runs on it. It is often the only source that knows about a computer that is still in its box.

## 3. What each source misses

Turn the four sentences around, and you have the gaps. A gap that comes from the way a source works, and not from a mistake, is called a **blind spot**.

| Source | It never sees | It still shows |
|---|---|---|
| Directory | Hosts that nobody joined to the domain: most Linux servers, network devices, printers, computers of visitors and suppliers | Computers that no longer exist, until somebody deletes the account |
| Endpoint agent | Hosts on which it cannot be installed, such as most network devices; hosts where the installation failed; vendor systems whose contract forbids it | Old installations: a computer that was set up again may appear twice |
| Scanner | Hosts that are switched off or away; networks that nobody gave it; hosts that a firewall hides | A host under the address that it had that day, which may belong to another host tomorrow |
| Purchase records | Rented, free or borrowed machines; virtual machines; anything that a supplier brought | Machines that were sold, broken or thrown away, if nobody told the finance department |

Three words in this table need an explanation. A **firewall** is a device or program that decides which network connections may pass. A **virtual machine** is a computer that exists only as software: one large physical computer can run twenty of them. Nobody buys the twenty, so the register shows one. A **network device**, such as a router, moves traffic between other hosts. Because you cannot install normal programs on many of them, they are often missing exactly where you would like to see them.

### Two kinds of wrong

A source can be wrong in two directions, and the two need different work.

1. **A host exists, and the source does not show it.** This is the dangerous direction. Nobody plans an update for a host that is on no list.
2. **The source shows a host that no longer exists.** This looks harmless. It is not free: somebody searches for the machine, plans an update for it and waits for an answer that never comes. And a list with many dead entries teaches people to ignore gaps.

When you compare two sources, you do not know at first which of the two cases you see. "The directory has it, and the scanner does not" can mean that the scanner missed a living host. It can also mean that the host has been dead for a year. A date usually helps you to decide.

## 4. Look at the date before you look at the name

An entry without a date says: "At some time, this host existed." An entry with a date says: "On this day, this host was alive." Only the second one is evidence. So the first question about any export is: *which column tells me when the source last saw this host?*

| Source | The useful date | What it really means |
|---|---|---|
| Directory | Last sign-in of the computer | The computer proved its account on about this day |
| Endpoint agent | Last contact | The program on the host spoke to the console |
| Scanner | Date of the last scan with an answer | Something answered at this address |
| Purchase records | Date of purchase or of disposal | A paper was written |

The fourth line is different from the others. A purchase date does not show that the machine is alive today. And a disposal date shows that somebody *recorded* the end of the machine. Normally the machine ended too. Normally.

### A date can be behind

Dates have their own limits. Here is a real example, from Microsoft's description of the directory. It has a field called `lastLogonTimestamp`, the last time that a user or a computer signed in. The directory does not write into this field at every sign-in, because that would cause a lot of traffic between its servers. It writes only if the old value is older than a set interval. If nobody has changed the setting, this interval is 14 days.

So a computer that signed in this morning may still show a date from last week. This is correct behaviour. If you write a rule such as "no sign-in for 7 days means that the computer is gone", you will report living computers as dead. A limit of 30 days is much safer.

The same thought works for the other sources. A laptop at home is not found by a scan at night. The agent program can stop, while the host itself works well. **Silence is a question, and not an answer.** Before you call a host dead, ask a second source.

## 5. More places to look

Four sources are a good beginning. When a host stays a mystery, these can help:

- **The address services of the network.** The DNS is the network's address book: it connects names with addresses. Another service, DHCP, gives an address to each device that arrives. Its log shows devices that no other list knows.
- **The platform for virtual machines, and the cloud console.** They are the "invoice" for machines that nobody buys one by one. Somebody created each of them there, and the platform shows who.
- **The patching tool.** It shows which hosts receive updates today. A host that it does not know gets none.
- **The firewall and the remote access service.** They show which hosts really talk, and to whom.
- **The help desk.** It knows which computers people call about.
- **People.** The administrator found the test laptop by walking. In a data centre this means reading the labels on the machines. It is slow, and once a year it is worth the time.

Do not collect all of them at once. Every new source brings its own mistakes, and somebody must compare it with the others. Add a source when you have a question that your present ones cannot answer.

### Which source for which question?

You rarely need "the best source". You need the source that can know the answer.

| Question | Ask first | Why |
|---|---|---|
| Which Windows version is really installed? | The agent, or a scan that logged in | Both read it from the host |
| Is there anything in this network that we do not know? | The scanner | It needs no account and no installation |
| Which department pays for this machine? | The purchase records | No technical source knows it |
| Which computers can staff sign in to? | The directory | It controls the sign-in |
| Who agrees when the server may restart? | A person | No system can take this decision |

## 6. Four questions for every new source

Next month somebody will offer you a fifth list: "We have everything in our own spreadsheet." Be glad, and ask four questions before you trust it.

1. **Who or what writes into it?** A machine that writes automatically makes regular mistakes. A person makes irregular ones, and forgets.
2. **When does an entry appear, and when does it change?** "When we have time" is a useful answer. Now you know how old the entries are.
3. **What can it never show?** If the owner of the list says "nothing", go and find an example. There is always one.
4. **What happens to the entry when the machine is gone?** In many systems, the honest answer is "nothing happens".

Write down the answers beside the name of the source. This half page is the most useful document in the whole inventory. When a number surprises you, it tells you where to look.

### What the public guides say

Two well-known guides ask for the same thing in different words. The CIS Controls, a public list of security practices, begin with it: Control 1 is the inventory of all devices, and Control 2 is the inventory of software. CIS asks organisations to review the inventory of devices at least twice a year. It asks for a process that deals with unknown devices every week.

NIST, the US standards institute, wrote a guide to patch management, SP 800-40r4. It is honest about the goal. A complete inventory is ideal, it says, but it "may be impossible to achieve" because everything changes so fast. "A realistic goal" is a list that is close to complete, kept fresh by tools that search for new hosts all the time.

This is good news. Your list does not have to be perfect. It has to be close, it has to be fresh, and you must know what it does not show.

## Knowledge check

1. A new list from the directory shows 40 servers. A scan of the same network shows 46 hosts. A colleague says: "So the scanner made six mistakes." What do you say?

Answer: Perhaps it made none. The six hosts may be Linux servers, network devices or Windows servers that nobody joined to the domain. The directory cannot show such hosts. Compare the names first, because the two lists may also differ in more than six places.

2. A server's last sign-in in the directory was 11 days ago. The report marks it as "gone". Is this right?

Answer: No. By default, this date can be up to 14 days behind, so 11 days prove nothing. Look at a second source, such as the agent or the latest scan.

3. Why can the finance department not give you a complete list of all servers, even if its work is perfect?

Answer: It records what was bought. Virtual machines, rented devices and machines that a supplier brought cause no invoice for a single machine. This is a blind spot of the source, and not a mistake.

## Key terms

- **Agent** — A small program that is installed on a host and reports to a central console.
- **Blind spot** — Something that a scanner or another source cannot see by its nature, even when everything works.
- **Console** — The screen from which you control a tool.
- **Directory** — The central service that knows an organisation's user accounts and computers.
- **Discovery** — The first part of a scan: finding out which addresses answer.
- **DNS** — The service that connects the names of hosts with their addresses.
- **Domain** — The group of computers and accounts that one directory controls.
- **EDR** — Endpoint detection and response: a program on a host that watches for signs of an attack and reports them.
- **Firewall** — A device or program that decides which network connections may pass.
- **Host** — Any computer or device with its own place on the network, such as a server, a laptop or a router.
- **Serial number** — The number that a maker gives to one single machine.
- **Source** — In this session, any system that can tell you which hosts exist.
- **Virtual machine** — A computer that exists only as software; one physical computer can run many of them.

## Summary

- Each source shows a host only after one event: joining, installing, answering or paying.
- The event also tells you the blind spot. A host without the event is never in the source.
- Two equal numbers can count different hosts. Compare names, and not totals.
- Look for the date that shows when the source last saw the host. Dates can be behind, so ask a second source before you call a host dead.
- **At work this week:** ask the owner of one list what happens to an entry when the machine is gone.

## References

- *CIS Critical Security Control 1: Inventory and Control of Enterprise Assets*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls1/
- *SP 800-40r4: Guide to Enterprise Patch Management Planning*, NIST: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *Last-Logon-Timestamp attribute*, Microsoft: https://learn.microsoft.com/en-us/windows/win32/adschema/a-lastlogontimestamp
- *Understanding the AD Account attributes: LastLogon, LastLogonTimeStamp and LastLogonDate*, Microsoft (archived article, for the 14 days): https://learn.microsoft.com/en-us/archive/technet-wiki/22461.understanding-the-ad-account-attributes-lastlogon-lastlogontimestamp-and-lastlogondate
