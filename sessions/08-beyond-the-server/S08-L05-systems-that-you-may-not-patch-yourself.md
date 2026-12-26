# S08-L05 — Systems that you may not patch yourself

## Overview

A flaw is in the monitors that stand beside patients. The hospital may not install anything on them, and nobody wants to switch them off. This lesson shows you how to decide when a patient, a machine or a contract comes before the patch, and how to turn "we are waiting for the vendor" into a plan with a date.

## Learning objectives

- **VG101-S08-O5** Handle clinical, industrial and vendor-managed systems

## 1. The answer about the monitors has arrived

In Session 03, Al Noor Health decided not to scan its 64 patient monitors. The monitors stand beside beds and send pulse and oxygen values to the nurses' desk. Bilal Anwar, who leads clinical engineering, asked the supplier for versions and notices. On Friday 5 February 2027 the answer comes. The flaw, the versions and the supplier are invented.

- All 64 monitors have a flaw in the part that talks to the network. Somebody on the same network can change the settings of a monitor without a password, for example the limits of its alarm.
- 41 monitors run release 3.2, and 23 run release 3.4. The flaw is fixed in release 3.5.
- The maker has approved release 3.5 for the 23 newer monitors. For the 41 older ones, the test of the maker is not finished. "We expect the result at the end of March."
- Only an engineer of the supplier may install firmware. The next visit is planned for April.

On Monday 8 February, Maha Idris, the IT operations manager, has three proposals on her desk:

| | Proposal | From |
|---|---|---|
| A | "Install 3.5 on all 64 this week. A flaw is a flaw." | A security consultant |
| B | "Do nothing until April. It is a medical device, so we are not allowed to touch it." | A ward manager |
| C | "Take all 64 off the network today." | A network engineer |

Each one has a good reason. Each one is wrong as it stands. A would put software that nobody has tested for this device beside a patient. B leaves an open alarm setting for two months. C sounds safe. But at night, two nurses look after many rooms from one desk, and without the network the desk shows nothing.

Before you read on, write down: what would you do this week, and what do you need to know first?

## 2. Another order of harm

For an office computer you ask first: can somebody read or change our data? For some systems, another question comes first: **can a person be hurt, or can a process go wrong that nobody can stop?**

Three groups of systems belong here:

- **Clinical systems**: monitors, pumps, laboratory machines, scanners for pictures of the body. The harm is a wrong value, a missing alarm, or a treatment that comes too late.
- **Industrial systems**: computers that control something physical, such as cooling, water, doors, power or a machine in a factory. The common word is **operational technology**, or OT. The harm is heat, pressure, movement or darkness.
- **Vendor-managed systems**: any system on which only the vendor may change something, by contract. The harm may be small. But the rule is the same: you cannot simply act.

For the first two groups, a patch can hurt too. NIST, the US institute for standards, collects cases in its guide for OT. One of them is about a large industrial oven. A security update was installed on a computer that controlled it. The update and its restart stopped the oven control. A fire destroyed the parts of a spacecraft that lay inside. The restart had also stopped the alarm, so nobody saw the fire for three and a half hours.

Nobody did anything strange there. It was a normal update and a normal restart, on a system that was not a normal computer. The same guide says of a patch: it "may remove a vulnerability, but it can also introduce a greater risk from a production or safety perspective".

So the order is:

1. Safety of people.
2. The process goes on, or stops in a safe way.
3. The data stays correct and secret.

This order does not say that security is less important here. A flaw that lets a stranger change an alarm *is* a safety problem. It says that every step, the patch as well as the protection, is first checked for its effect on people.

## 3. "We are not allowed to" is often half true

Proposal B uses a sentence that you will hear often: "It is a certified device, so it can never be updated." Ask who said so.

A **certified** or approved device was tested and accepted for one use, in one state, before it came to the market. Who may change it is a question for the maker, for the contract and for the authority of your country. But the FDA, the authority for medical devices in the United States, has published a fact sheet against exactly this myth. It says that makers "can always update a medical device for cybersecurity", and that the FDA "does not typically need to review changes made to medical devices solely to strengthen cybersecurity". It also says who must test: the maker "is responsible for the validation of all software design changes". **Validation** means: to show by tests that the device still does its job safely.

The FDA also says that hospitals "may need to patch or change devices" to lower a risk, after a risk assessment and in close work with the maker. So the rule "a hospital never changes a device" is not a rule of the FDA. Al Noor Health chooses the stricter way for itself: nothing without the maker's approval. This gives a clear division:

- The **maker** develops the fix, tests it on the device and approves it. It may do so quickly.
- The **hospital** does not install anything that the maker has not approved. It asks, it presses, it protects, and it plans the day of the change with the wards.

The FDA speaks for the United States only. In the United Arab Emirates, some services for medical products moved from the Ministry of Health and Prevention to the Emirates Drug Establishment (EDE). We looked for an official UAE page that says who may change an approved device, and found no clear sentence that we could open. So this lesson does not tell you the UAE rule. **You must ask the national regulator**, and your hospital's own lawyer. In every other country it is the same. The question to the maker is the same everywhere: "**Which version have you approved for our model, and since when?**"

So "not allowed" has become three better sentences. For 23 monitors an approved version exists: the hospital should not wait until April without a reason. For 41 monitors none exists yet: nobody may install 3.5 there. And for all 64, protection can start now.

The same holds for the update of a normal part. A laboratory machine often has a Windows computer inside. The monthly update looks harmless, and your own team could install it in ten minutes. It is still a change of the machine. The question goes to the maker first.

## 4. Five answers that are not a patch

NIST has a word for a host that you cannot patch in useful time: **unpatchable asset**. NIST's examples are that the maker gives no fix, or that the host must run without a break. This course adds a third one: the maker's approval is missing. NIST's advice for such hosts is to use several kinds of protection for a long time, and to look again regularly whether they still suffice.

These are the five answers that you can choose from. Most good plans use two or three.

| Answer | What you do | Ask first |
|---|---|---|
| **1. Approved update** | The vendor installs the approved version, at an agreed time, with the ward | Which other device is used in the meantime? |
| **2. Isolate** | Allow only the few connections that the device needs for its job, and block all others | Which connections does it need? Ask the maker for the list, and watch the traffic for some weeks |
| **3. Watch** | Look at the traffic to and from the device, without sending anything to it | Who reads the alarm, also at night? |
| **4. Use without the network** | The device goes on working at the bed. The network function is off | Who looks at the values then, and how often? |
| **5. Replace** | A new device, with a support date in the contract | Money, training, date |

Read the third column again. Every answer has a question for the people who use the device. **No answer in this table is an IT decision alone.**

**Isolation** is the most useful one, and it goes wrong in two ways. The first: you block a connection that the device needs, and a value is missing on Sunday. So you write down the needed connections first, you test with one spare device, and a nurse looks at the desk while you change the rule. The second: the network is isolated on paper, and in fact a forgotten rule leaves a door open for a printer or for the vendor's remote access. So you test from outside: does a computer in the office really get no answer?

Answer 4 is real too. In January 2025 the FDA told hospitals about serious flaws in patient monitors that are sold under two names, Contec CMS8000 and Epsimed MN-120. Its advice was: use only the local functions, with the network cable unplugged and the wireless connection off. If the device depends on the network, stop using it. In July 2025 a patch came, and it removes the network functions completely. For hospitals that cannot install it, the advice still stands. This shows two things. The advice was given by the authority *together with* a question about use. And a device that cannot do its job without the network must be replaced by another one before you unplug it.

For **scanning** nothing has changed since Session 03. A scan is a change too: it sends something that the device may not expect. Passive ways come first: the vendor's list of versions, the label on the screen, the traffic that is there anyway.

### Now the monitors

What does Maha decide on Monday 8 February?

- **This week, all 64:** the monitors already have a network of their own, 10.40.120.0/24, but too many computers can reach it. Now it is limited. Only the desk stations of the wards and the supplier's maintenance computer may talk to them. Clinical engineering confirms the list of connections with the supplier. The change begins with one spare monitor, then one ward, with a nurse at the desk.
- **23 monitors:** the supplier has an approved version. Maha asks for an extra visit in February, and does not wait for April. Each ward agrees the hour and has a replacement monitor beside the bed before the first one is switched off.
- **41 monitors:** no version is approved. The isolation stays. The supplier gets a date for its answer, 31 March, and must say what happens if the test fails.
- **Until then:** at the start of each shift, a nurse compares the alarm limits on the screen with the list of the ward. It takes two minutes. It would find a changed limit.

None of the three proposals won. The plan took the speed of A for 23 devices, the care of B for 41, and the idea of C, but with the connections that the nurses need.

## 5. From "waiting for the vendor" to a dated agreement

"We are waiting for the vendor" is the most common sentence in reports about such systems. It has no owner and no end. It can stand there for three years. Turn it into an **agreement with dates**. It fits on one page:

| Line | Example: the 41 monitors |
|---|---|
| What is open | Flaw in the network part of release 3.2, 41 monitors, two hospitals |
| Who answers for it here | Clinical engineering, Bilal Anwar |
| Who acts at the vendor | A named person, and that person's manager |
| What the vendor delivers | Result of the test of release 3.5 on this model, in writing |
| By when | 31 March 2027 |
| If yes | Installation of all 41 finished by 30 April |
| If no, or no answer | Meeting with the management on 5 April: replacement, or use without the network |
| Protection until then | Only the listed connections. Tested on the first Monday of each month from an office computer |
| Who signed | Maha Idris for IT, the ward managers, the hospital director |

The line "If no, or no answer" is the most important one. Without it, the vendor's silence costs the vendor nothing. With it, everybody knows on 8 February what happens on 5 April.

Look also at the signatures. The hospital director accepts a risk for patients. An IT manager may not do this alone, and neither may a vendor.

If your organisation uses exceptions, this page *is* the text of the exception: a reason, an owner, a protection and an end date.

### The contract is a tool, before and after

Some contracts give you more power than you think. At the bank, vendors look after 120 servers. The normal window comes every twelve weeks, and the vendor installs all updates then. But for the most urgent class, P1, the contract says: the vendor fixes or disconnects the server within two days. Without this line, the bank could only ask.

So read the contract *before* the bad day, and look for four things: how fast must the vendor act? May you disconnect the system? What may you do yourself: scan, watch, isolate? And what does the vendor send you as evidence? A quarterly letter that says "all systems are up to date" is not evidence. A list with host, version and date is.

For a new purchase, use the four contract lines of the first lesson, and add three: a date until which security updates come, an SBOM for each version, and the right to protect the system in your network without losing the guarantee.

## 6. Industrial systems: plan the stop

Industrial systems add one more point. Many of them run for years without a break. A stop is not ten minutes at night. It is an event with a date: a yearly pause in a factory, the week in which a water plant is cleaned, the winter in which a cooling system has little work.

So here you turn the usual question around. You do not ask "How soon can we patch?" but "**When does the process stop anyway, and are we ready on that day?**" Ready means: the approved version is there, it was tested on a spare system or by the maker, the way back was practised, and a person who knows the machine stands beside it, with a hand on the manual control.

NIST gives the same order. Plan updates in the planned stops, test them before, have a plan for the way back, and let people who know the process decide the time. It also says where to begin when you cannot do everything: at the border between the industrial network and the rest, because this is where an attacker comes in. The computer that connects the two worlds is often a normal Windows server that you *can* patch this week.

One last thing: do not forget the small ones. The cooling of a computer room, the doors, the alarm system, the camera at the gate. They belong to the building department, a different company put them there, and they are in the same network as your servers. Session 02 taught you to ask "who owns it?". Ask it here too.

## Worked example

The company, the controller and the flaw in this example are invented.

### Finding

On Tuesday 16 February 2027 the bank hears of a flaw in the controller of the cooling in its data centre. The controller is a small computer that switches the cooling machines. Somebody who reaches its web page can change the temperature without a password. The controller belongs to the company that looks after the building. It is on no host list of the bank.

### Evidence

- The building company sends the model and the version. The version has the flaw. A fixed version exists.
- The maker's manual says: during an update, the cooling machines stop for up to 40 minutes. In February the room gets warm slowly. In July it reaches the limit after 25 minutes.
- The web page answers every computer in the server network. The building company also reaches it from outside, over a telephone line with a modem that nobody at the bank had heard of.
- **Not confirmed:** whether the manual control of the cooling still works. It was last used in 2023.

### Decision

Two steps with two dates. The access is closed today, because this does not touch the process. The update waits for a planned day in the cool season, with the building company on site, because a failed update could stop the cooling. The bank does not install it by itself, although the file is free for everybody.

### Action

The network team lets only one computer of the building company open the web page, through the bank's own remote access with a second proof of identity. The modem is unplugged after the building company has confirmed that it needs it no more. On Saturday 27 February the building company tests the manual control first. It works. Then it saves the settings and installs the version, while a second person watches the temperature. The limit for stopping is written down before: at 27 degrees, back to the old version and to manual control.

### Check

The controller shows the fixed version. The cooling runs through a full cycle. From a server, the web page does not open. The controller gets a line in the host list, with the building department as owner. If the manual control had failed the test, the update would have been moved, and the repair of the manual control would have come first.

## Knowledge check

1. A maker has not yet approved a security update for a laboratory machine. Your own team could install the update of the operating system inside it tonight. Should it?

Answer: No. The machine as a whole was tested with one state of its software, and the maker must show that it still works safely. Until the approval, limit the connections of the machine to those that it needs, watch the traffic, and agree with the maker on a written answer with a date.

2. A report says for the third time: "Open, waiting for vendor." What is missing?

Answer: A name on both sides, a date, a written result that the vendor must deliver, the protection until then, and what happens if the answer is no or does not come.

3. You want to isolate the network of twelve infusion pumps. What do you do before you change the rule?

Answer: Find out which connections the pumps need, from the maker's list and from watching the traffic. Then test with a spare pump, agree the time with the ward, and have somebody there who sees at once if a value or an alarm is missing.

## Key terms

- **Operational technology** — Computers that control something physical, such as cooling, water, doors or machines; often called OT.
- **Vendor-managed system** — A system on which, by contract, only the vendor may make changes.
- **Certified device** — A device that was tested and accepted for one use, in one state, before it came to the market.
- **Validation of a device** — Tests by the maker which show that a device still does its job safely after a change.
- **Unpatchable asset** — A host that cannot be patched in useful time, for example because the maker gives no fix or the host must run without a break.
- **Dated agreement** — A written page with a vendor: what is delivered, by when, by whom, the protection until then, and what happens without an answer.

## Summary

- For clinical and industrial systems, the safety of people comes first. This counts for the flaw and for the patch.
- The maker tests and approves. You ask, protect, plan the day with the users, and install nothing that is not approved.
- Isolation needs the list of necessary connections, a test with one device, and a test from outside.
- "Waiting for the vendor" becomes a page with names, dates, a protection, and a line for "no answer".
- This week: find one such system at your work and ask one question: which version has the maker approved, and since when?

## References

- *The FDA's Role in Medical Device Cybersecurity: Dispelling Myths and Understanding Facts*, US Food and Drug Administration: https://www.fda.gov/media/123052/download
- *Cybersecurity Vulnerabilities with Certain Patient Monitors: Safety Communication*, US Food and Drug Administration: https://www.fda.gov/medical-devices/safety-communications/cybersecurity-vulnerabilities-certain-patient-monitors-contec-and-epsimed-fda-safety-communication
- *Guide to Operational Technology (OT) Security* (SP 800-82 Rev. 3), National Institute of Standards and Technology: https://doi.org/10.6028/NIST.SP.800-82r3
- *Guide to Enterprise Patch Management Planning* (SP 800-40 Rev. 4), National Institute of Standards and Technology: https://doi.org/10.6028/NIST.SP.800-40r4
