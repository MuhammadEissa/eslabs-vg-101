# S03-L03 — When a scan can do harm

## Overview

Most computers do not notice a scan. A few stop working. In this lesson you learn which devices are in danger, how to learn about their flaws in another way, what to do in the first minutes when something goes wrong, and how to read the many small failures of an ordinary scan.

## Learning objectives

- **VG101-S03-O3** Protect fragile systems and handle scan failures

## 1. Twelve scales in a cheese factory

A cheese factory, an invented one, has twelve industrial scales. Each has a network port and sends the weight of every packet to a server. An auditor writes in his report: "The scales are not scanned for flaws. Please correct this by the end of the month."

The security engineer could add twelve addresses to tonight's scan. It would take one minute. Would you do it?

Before you answer, look at what happened elsewhere. NIST describes two real cases in its guide for industrial systems. In one, somebody sent a simple "are you there?" message to all addresses of a network, and a robotic arm began to move. In another, the same kind of message made a system in a chip factory hang. Material worth 50,000 dollars was destroyed. Nobody attacked anything. The messages were ordinary. The devices were not made for them.

A **fragile device** is a device that may stop or behave wrongly when it receives network traffic that it does not expect. The twelve scales may be fragile, or they may not. The engineer does not know, and this is the point: **"we do not know" is a reason to stop and ask, and not a reason to try.**

## 2. Why some devices are fragile

A modern server has a large operating system, much memory and years of tests against strange messages. A scale has a very small computer, and its makers thought of one partner only: the server that receives the weight. Three things make a device fragile:

- **Few resources.** It can hold perhaps four connections. A scanner opens twenty. The device has no room left for its real work.
- **Unexpected content.** The program behind the port knows ten kinds of message. The scanner sends the eleventh, and the program stops because nobody wrote what to do.
- **A real effect.** The device moves, heats, measures or pumps something. A restart is then not a short pause. It is a spoiled product, or a person in danger.

The makers of scanners know this. Greenbone's manual warns that some services, "especially IoT devices, may crash when scanned via multiple connections". IoT, the internet of things, means everyday equipment with a network connection. Tenable's scanner has its own page of settings for "Fragile Devices", with printers and industrial systems on it.

Do not think only of factories. In an ordinary office you find old printers, door controllers, cameras, the control of the air conditioning, telephones and network devices that are many years old. Age matters too: a device whose maker no longer repairs it keeps every weakness that it has, also the weakness against strange messages.

### Safe checks, and what "safe" means

Scanners have a switch that is usually called **safe checks**: tests that could disturb the host are left out. Tenable describes it like this: it "disables all plugins that may have an adverse effect on the remote host". A **plugin** is one test of the scanner. Leave this switch on for all normal work. Whoever wants to turn it off needs a reason, the owner's agreement and a test system.

But read the sentence carefully. The switch leaves out the tests that the *maker* thinks are dangerous, on devices that the maker knows. It does not promise that your scale survives. Safe checks still send traffic, and for a really fragile device any traffic can be too much. So safe checks make a scan **safer**. They do not make a device strong.

## 3. Four ways to treat a fragile device

"Do not scan" is a good first answer and a bad last one. The device can have flaws like any other, and the organisation must learn about them. Choose from these four ways. They stand in order, from the gentlest to the strongest.

| Way | What you do | What you learn | What you need |
|---|---|---|---|
| 1. Read | Take model and version from the device's screen, its settings page, a copy of its settings or the maintenance contract. Compare them with the maker's notices | Known flaws of this version | A person who may go to the device or sign in to it |
| 2. Listen | Look at a copy of the traffic | Which devices are there, with whom they talk | A place to listen |
| 3. Test one | Scan a spare device of the same model in a workshop, with nothing connected | How this model reacts | A spare device, the maker's agreement if the contract asks for it |
| 4. Scan with care | One device at a time, safe checks, few connections, in an agreed hour, with somebody standing beside it | What a scan can see, for this device | All of the above, a signed permission, and a point at which you stop |

Way 1 sounds old-fashioned, and is often the best. One hour with a list gives a more reliable version number than any scan from the network. Way 4 is allowed only after way 3, or when the maker says in writing that the device can take it.

In every case, two more things belong to the plan.

**Separate them.** If a device cannot be tested or repaired, limit who can reach it. Put the devices on their own part of the network, where only the few systems that need them can speak to them. This does not close a flaw. It makes the flaw hard to reach, and it also keeps your own scanner away by accident.

**Keep them in the report.** A fragile device that is left out of the scan must still stand in the list, with the reason, the other source of facts and the date. If you take the twelve scales out of the count, the figure looks better, and nobody will ever ask about them again. "12 devices, not scanned on purpose, versions read by hand on 3 March" is an honest line.

### The devices next to them

Fragile devices are often not on the list of the scan. They are *between* the addresses on it. If a target list contains a whole network, it contains the telephone and the door controller too, as soon as somebody connects them. This is another reason to know what lives in a network before you scan all of it. Ask also who depends on the device. A small computer that opens a gate looks unimportant until twenty lorries stand in front of it.

## 4. The first ten minutes when something goes wrong

It will happen one day, even with good planning. A device stops during your scan. The first ten minutes decide how bad it becomes, and they are easy to prepare.

1. **Stop the scan.** The whole job, or at least every device of the same kind. Do not wait for proof that the scan was the cause. A scan can be repeated on another day. The list still holds devices of the same model, and what stopped the first one can stop the next one in some minutes.
2. **Call.** The people named in the authorisation, in the order in which they are named. Say four facts: what stopped, when, what the scanner was doing at that moment, and that the scan is stopped.
3. **Leave the repair to the owner.** Do not restart somebody else's equipment. The owner knows what is connected to it.
4. **Write down the time and the test.** Save the scanner's log before anybody starts another job. The exact minute is the best evidence that you will get.
5. **Do not continue before the cause is known.** Then decide again: another method, other settings, or no scan for this kind of device.

Step 1 is the hardest. The scan is at 80 per cent, and it is tempting to let it finish. Decide this before the scan, in one sentence in the authorisation, so that nobody must be brave at night: *if a device stops answering, the scan of this kind of device stops.*

A scanner does not make this decision for you. Many can skip a host that no longer answers, and then they continue with the next one. For the scanner this is one unfinished host. It does not know that a production line is standing still. The job will still end as "completed", and Lesson S03-L04 returns to this word. Somebody must read the log, ask the owners what they noticed at that hour, and put the two together.

### Prepare the minute before it comes

The five steps work only if somebody can do them at that hour. Before each new kind of scan, write down three answers on one page:

- Who watches the scan while it runs, and where does this person see that a device has stopped answering?
- How do you stop the job? Try it once with a harmless scan. Some scanners need some minutes until the last test has ended.
- Who answers the telephone on a Sunday evening? Call the number once in the week before.

And start small. Do not scan 20 devices of an unknown kind on the first evening. Scan one, wait a day, ask the owner how it behaves, and then plan the next three. If the first one stops, you have one problem and not 20. This order costs a few days, and it is the cheapest protection that you can buy.

## 5. The small failures

Accidents are rare. Ordinary failures happen in every scan. The job finishes, and some hosts were not scanned properly. A **scan failure** is any case in which a host on the target list did not get the check that was planned. Do not only count failures. Sort them by cause, because each cause has another cure.

| What the result shows | Possible causes | What to look at next | The usual cure |
|---|---|---|---|
| Nothing answered | Switched off, away, address changed, blocked on the way | Was it there last time? Do its neighbours answer? What changed on the network? | Another time, an agent, or a rule that lets the scanner through |
| Answered, but the job broke off | Restart during the scan, slow network, time ended | The last contact and the calendar of that hour | Another time, a smaller part |
| Answered, login refused | Secret changed, account locked or missing, sign-in limited by a rule | One host, a group, or all? Since which day? | Repair the account. If the rule is there on purpose, use another method |
| Login worked, facts missing | Not enough rights | What exactly was refused? | The missing right to read, and no more |

Two questions find most causes quickly.

**"What do these hosts have in common?"** One host with a refused login is probably a problem of this host. If 30 hosts fail and all belong to one department, look for a change in this department. If all hosts fail, look at the scanner. Sort the failed hosts by owner, network, system and team, and look for the column in which they are alike.

**"Since when?"** Find the last good scan of the group and the first bad one. The cause lies between the two dates. The calendar of changes of these days is the best place to look. Most scan failures are not attacks and not faults. They are the side effect of a change that was correct and well meant. Somebody made a system safer or tidier, and nobody thought of the scanner.

Say what you know, and no more. "The login failed from 12 May on. The shop received a new sign-in rule on 11 May. This fits, and is not confirmed" is a good sentence. It names the evidence and the person who can confirm it.

### When the failure protects something

Sometimes a scan fails because a protection works. A research laboratory has put a filter in front of its network, and only two measuring stations may pass. Then the scanner is shut out too, and the filter does its work. Do not ask for it to be removed so that your figure looks better. Ask the owner what the protection is for, and which way of looking fits it. The four methods of Lesson S03-L01 leave you a choice, and so does a narrow permission for one address.

## Worked example

This example is about Al Noor Health, a fictional hospital group in Abu Dhabi, on Tuesday 26 January 2027.

### Finding

Maha Idris, the IT operations manager, plans a first scan of everything in both hospitals, and not only of servers and computers. The list of hosts contains 64 patient monitors. They stand beside beds and send pulse and oxygen values to the nurses' desk. A supplier looks after them. A colleague suggests scanning them on Sunday at 03:00, "when it is quiet".

### Evidence

- The monitors are rated Critical. A patient can be connected to each of them at any hour. In a hospital, 03:00 is not a quiet time for a monitor.
- Their maintenance is in the hands of the supplier. An old paper of the hospital says that a scan can disturb them. Nobody has asked the supplier.
- Bilal Anwar, who leads clinical engineering, has a contract with the supplier. It includes one visit in each quarter.
- **Not confirmed:** how the monitors react to a scan, and which version they run.

### Decision

The monitors stay out of the network scan. Not "until we have time to test one evening", but until three things exist: a written answer from the supplier, a test on a spare monitor with no patient, and the agreement of clinical engineering. The unknown reaction, the possible harm to a patient and the missing permission are each enough for this decision.

Not knowing the version is also a risk. So the hospital does not wait. It reads.

### Action

- Bilal asks the supplier for the model and version of all 64 monitors, and for its notices about flaws. The date for the answer is Friday 5 February.
- At the next visit, the engineer of the supplier reads the version from the screen of every monitor, and writes it into the list.
- The Infrastructure team checks that the addresses of the monitors are on **no** target list. This includes lists that contain whole networks.
- In the report, the 64 monitors stand as "not scanned on purpose, version being collected, Bilal Anwar, 5 February".

### Check

The check is not "no monitor stopped". It is: on 5 February, is there a version for each of the 64, and has somebody compared it with the supplier's notices? If the supplier does not answer, Maha takes the question to the management of the hospital. "We asked" does not close it.

What would change the decision? A written statement of the maker that this model is tested against network scans, plus a good result on the spare monitor. Then a careful scan of one unused monitor would be the next step.

## Knowledge check

1. A colleague says: "I have turned safe checks on, so I can scan the old lift control during the day." What is missing in this thought?

Answer: Safe checks leave out tests that the maker of the scanner considers dangerous. They still send traffic, and nobody knows how the old control reacts to it. He needs the owner's and the maker's word, and better a test on a spare device. If something goes wrong during the day, people are in the lift.

2. After last night's scan, 45 of 900 hosts show "login refused". All 45 belong to the shop in Sharjah. Two weeks ago all of them worked. Where do you look first?

Answer: At changes for this shop in the last two weeks: accounts, sign-in rules, replaced machines, a new image (the ready-made copy from which computers are installed). They have one thing in common, so a cause for the group is much more likely than 45 separate faults. The scanner's password is probably not the cause, because it works on the other hosts.

3. Why should the twelve scales of the factory stay in the coverage report although nobody will scan them?

Answer: Because they exist and can have flaws. If they disappear from the count, the figure looks better and the question is lost. With a line that names the reason, the other source of facts and the date, everybody sees that it was a decision, and when it must be looked at again.

## Key terms

- **Fragile device** — A device that may stop or behave wrongly when it receives network traffic that it does not expect.
- **Plugin** — One test of a scanner.
- **Safe checks** — A setting of a scanner that leaves out tests that could disturb the host.
- **Scan failure** — Any case in which a host on the target list did not get the check that was planned.

## Summary

- "We do not know how it reacts" is a reason to ask, not to try. Safe checks lower the danger and do not remove it.
- For a fragile device: read, listen, test a spare one, or scan with great care. Separate it, and keep it in the report.
- If a device stops: stop the scan, call, leave the repair to the owner, save the log, and find the cause before you continue.
- Sort failed hosts by what they have in common and since when. Most causes are correct changes that nobody connected with the scanner.
- **At work this week:** ask which devices in your network must never be scanned. If nobody has a list, start one with three lines.

## References

- *Guide to Operational Technology (OT) Security*, NIST SP 800-82 Rev. 3 (September 2023), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf
- *Advanced Scan Settings*, Tenable Nessus documentation, for safe checks: https://docs.tenable.com/nessus/Content/AdvancedScanSettings.htm
- *Discovery Scan Settings*, Tenable Nessus documentation, for fragile devices: https://docs.tenable.com/nessus/Content/DiscoverySettings.htm
- *Scanning a System*, Greenbone OPENVAS SCAN manual, GOS 24.10: https://docs.greenbone.net/GSM-Manual/gos-24.10/en/scanning.html
