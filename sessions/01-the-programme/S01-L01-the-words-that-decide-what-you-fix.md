# S01-L01 — The words that decide what you fix

## Overview

It is Friday afternoon at Gulf Meridian Bank. Four remote desktop servers, which let staff work on them from a distance, have the same serious fault, and the Server team can restart only one of them tonight. This lesson gives you the words to choose that server and defend the choice: vulnerability, weakness, exposure, patch and remediation. It also shows where two jobs, vulnerability management and patch management, meet.

## Learning objectives

- **VG101-S01-O1** Explain vulnerability, weakness, exposure, patch and remediation, and how the two disciplines meet

## 1. One restart, four servers

Gulf Meridian Bank is a fictional bank in the UAE. You will work with it in most sessions of this course. The people are invented, and so is every event, including this one.

Mariam Qasim leads vulnerability management. This is the bank's **programme**, which here means organised work that never ends, for finding and fixing flaws. A **flaw** is a fault that an attacker could use.

Mariam has a report from a **vulnerability scanner**, a tool that checks computers and devices for signs of known flaws. One such check is a **scan**. The report says that four servers, GMB-RDS01 to GMB-RDS04, all run the same software with the same flaw. It gives the flaw a **severity**, which is a rating of how serious a flaw is by itself: here Low, Medium, High or Critical. All four servers are rated High. The maker of the software has released a fix. The fix needs a restart.

Faisal Darwish leads the Server team. He can restart one server tonight. The other three must wait for the next planned night. Staff are working on all four, so every restart has a cost.

The report shows four identical rows. If the report were the whole truth, it would not matter which server Faisal chose. Mariam asks for one more fact: who can reach each server?

| Server | Flaw | Rating in the report | Who can reach it |
|---|---|---|---|
| GMB-RDS01 | the same | High | Anyone on the internet |
| GMB-RDS02 | the same | High | Only the bank's own network |
| GMB-RDS03 | the same | High | Only the bank's own network |
| GMB-RDS04 | the same | High | Only the bank's own network |

Now the choice is easy. GMB-RDS01 goes first. The flaw is the same, but the opportunity to attack it is not. An attacker anywhere in the world can try GMB-RDS01 tonight. To try the other three, the attacker must first get inside the bank.

Notice what Mariam did. She did not find a new flaw or a higher score. She separated two ideas that the report had mixed together: **what is wrong** and **who can reach it**. Many bad decisions in this field start when people use one word for both.

She also did not say that the other three are safe. They wait. They have a date. Somebody owns that date. "Not first" and "not needed" are different answers, and a good programme never confuses them.

## 2. What is wrong: weakness and vulnerability

A **weakness** is a kind of mistake in how something is designed, built or set up. It describes a type of problem, not one place where the problem exists. Three examples:

- A program does not check the length of the text it receives.
- A device leaves the factory with the same password as every other device of its kind.
- A service sends passwords across the network without encrypting them.

A **vulnerability** is a weakness in one real product, system or setting that an attacker could use to cause harm. The weakness is the type. The vulnerability is the case.

Compare it with a building. "Doors fitted without a lock" is a weakness. "The back door of the Dubai office has no lock" is a vulnerability. You can teach builders to avoid the first. You can only go and fix the second.

**Why the difference matters at work.** Suppose that you find a factory password on one branch router. You can change it and close one vulnerability. But the weakness, "we install devices without changing the password", will give you another vulnerability with the next device. Fixing the vulnerability removes today's problem. Fixing the weakness stops next month's. Session 10 comes back to this: a programme that only counts and closes will count and close for ever.

Many publicly known vulnerabilities in products have an identifier called a **CVE ID**. It is a public reference number for one known vulnerability, so that a scanner, a vendor and an administrator can be sure that they mean the same flaw. The CVE Program that runs this system is sponsored by CISA, the US cybersecurity agency, and operated by a non-profit organisation called MITRE.

Not every vulnerability has a CVE ID. A weak password on your own server is a vulnerability, but it is yours alone. Nobody will publish a number for it. The same is true of a firewall rule that is too open, or of an administrator account that belongs to somebody who left. A programme that looks only for CVE IDs misses the mistakes that the organisation made by itself.

One more word belongs here. An **exploit** is a method or a piece of code that uses a vulnerability to make a system do something its owner did not intend. This course never shows one. You do not need an exploit to do this job, and you will confirm findings from evidence instead: versions, settings and vendor notices.

## 3. Who can reach it: exposure

**Exposure** is how far a vulnerable thing can be reached by someone who could attack it. In the opening story, exposure was the whole decision.

At the bank, exposure has two values, and each has a test that anyone can repeat:

- **Internet:** any service on the host answers an outside address, directly or through a shared address.
- **Internal:** everything else.

A **host** is any computer or device with its own place on the network: a server, a laptop, a router. Look again at the first test. It says "or through a shared address". The bank's 24 internet banking web servers share one public address. Somebody who checks each server's own address sees 24 internal addresses and may write "internal" 24 times. That person would be wrong 24 times. The question is not "what address does it have?" The question is "can an outsider make it answer?"

Exposure is not a property of the flaw. It is a property of the place where the flaw sits. That gives two useful results:

1. **The same vulnerability can deserve different answers in different places.** You saw this with the four servers.
2. **You can change exposure without touching the flaw.** If you block the path from the internet to a server, the flaw is still there, but fewer people can reach it. That can give you time. It does not give you a fix.

Be careful with the word "internal". It does not mean "safe". Attackers do get inside networks, for example with a stolen password. After that, an internal vulnerability is within reach. Internal means that the attacker needs one more step. It lowers the urgency. It does not remove the problem.

**Putting the pieces together: risk.** **Risk** is the chance that something harmful happens, combined with how bad it would be. For one vulnerability on one host you can ask three plain questions:

| Question | What it tells you | Example: GMB-RDS01 |
|---|---|---|
| What is wrong? | The vulnerability, and how serious it is by itself | A flaw rated High |
| Who can reach it? | The exposure | Anyone on the internet |
| What would it cost us? | The harm to the business | An attacker would have a way into a server inside the data centre, the rooms where the bank keeps its main computers |

A severity rating answers only the first question. The person who scored the flaw has never seen your network. Only you can answer the second and third. Session 05 turns these questions into a rule for hundreds of findings. For now, keep one sentence: **severity describes the flaw; risk describes the flaw in your place.**

## 4. What we do about it: patch, remediation and mitigation

A **patch** is a change to software that its maker releases to correct a problem or to improve it. Makers also use the words update, upgrade, hotfix and firmware. The differences matter in Session 06. Here, one word is enough.

**Remediation** is any action that removes the vulnerability. Installing a patch is one remediation. It is not the only one:

- Remove the software, if nobody needs it. Software that is not there cannot be attacked.
- Change a setting, if the setting is the problem. No patch exists for a weak password.
- Replace the system, if its maker no longer supplies fixes.

**Mitigation** is an action that makes the harm less likely or smaller while the vulnerability is still there. Examples are blocking a port, turning off one feature, or allowing only a few addresses to connect. A mitigation gives you time. It does not end the work: sooner or later you still need a remediation.

The test is one question: **after our action, is the vulnerability still present?** If yes, you mitigated. If no, you remediated. Teams that skip this question close their tickets too early. (A **ticket** is the record of one piece of work: what to do, who does it and what happened.) Six months later someone removes the firewall rule, because nobody remembers why it was there, and the old flaw is open again.

The US standards institute NIST, in its guide to patch management (Special Publication 800-40, Revision 4), says it in one sentence: "Patching is one of several ways to respond to risks from software vulnerabilities." A programme can respond in four ways. The bank examples were written for this course:

| Response | Meaning | Example |
|---|---|---|
| Accept | Keep the risk as it is, knowingly | A small flaw on a print server stays until the next routine update |
| Reduce | Make the harm less likely or smaller, by a remediation or by a mitigation | Install the patch, or block the path to the service |
| Transfer | Share some of the consequences with another party | A provider runs the service under contract |
| Avoid | Remove the thing that creates the risk | Uninstall the software |

Two of these answers are often misused. In this course, "accept" is a decision with a name and a reason. If nobody decided, the organisation still carries the risk, but nobody has accepted it. The risk was only ignored. And "transfer" moves some of the cost, not the customers' anger. If a provider is attacked, the bank's customers still call the bank.

### Which word is right?

Try the words on five short events. Cover the right-hand column first.

| Event | The right word, and why |
|---|---|
| The Endpoint team uninstalls an old video player from every workstation | Remediation. The vulnerable software is gone. No patch was used |
| The Network team blocks the internet from reaching a management page | Mitigation. The flaw is still in the page. The exposure is lower |
| A vendor announces that its installer never checks who is running it | Weakness and vulnerability. The type of mistake is the weakness. This installer, which an attacker could misuse, is the vulnerability |
| The Server team installs an update that adds a new report and fixes nothing else | A patch, but no remediation. There was no vulnerability |
| A team decides to leave a flaw for two months and writes nothing down | None of these words. It is not acceptance until someone with authority decides and records it |

*Note for readers of the NIST guide: its four responses are accept, mitigate, transfer and avoid. Its "mitigate" is our "reduce", and it includes patching. In this course, mitigation always means that the vulnerability is still there.*

## 5. Two disciplines, one result

In many organisations two groups do this work, and they seldom talk. One runs a scanner and sends lists. The other installs updates and receives lists. Each group thinks that it does the work and the other group makes noise. The words above show why both are half right.

**Vulnerability management** is the continuous work of finding vulnerabilities, checking them, deciding what to do about each one, and proving that it was done. Its main question is: *what is wrong here, and what matters most?*

**Patch management** is the work of getting software changes onto systems safely. NIST describes it as "identifying, prioritizing, acquiring, installing, and verifying the installation of patches, updates, and upgrades throughout an organization". Its main question is: *how do we change many systems without breaking the business?*

| | Vulnerability management | Patch management |
|---|---|---|
| Starts from | A finding, a vendor's notice or a warning | A release from a software maker |
| Main skill | Judgement: is it real, and how much does it matter here? | Safe change: test, plan, install, roll back |
| Also handles | Wrong settings, weak passwords, systems with no fix | Updates that correct faults or add features, with no security reason |
| Typical mistake | A long list that nobody can act on | A report that says "installed" when the fix is not working yet |
| Needs from the other | Proof that the change really happened | A clear order: what first, on which hosts, by when |

A **finding** is one report that one host may have one vulnerability. The word "may" is important. A finding is a claim until somebody checks it. Session 04 is about that check.

**Where they meet.** The two disciplines share three moments. If these moments work, the programme works.

1. **The request.** Vulnerability management hands over a checked finding with a host, a fix, a priority and a date. "Please patch the servers" is not a request. "Install this update on GMB-RDS01 tonight, because it can be reached from the internet" is one.
2. **The change.** Patch management installs the fix in a planned window, with a way back if it fails.
3. **The proof.** Both sides look at the same evidence that the vulnerability is gone. Only then is the work finished.

**Where they do not overlap.** Picture two circles that cross. In the middle is every vulnerability that a patch can fix. On the left are vulnerabilities with no patch: a shared password, a rule that is too open, a product whose maker has closed. On the right are patches with no vulnerability: a new feature, or a correction to a printing fault. A bank that has only patch management never sees the left side. A bank that has only vulnerability management has a list of problems and no safe way to fix them.

Now return to Friday evening. The restart of GMB-RDS01 needs both disciplines. Mariam knows that it should be first. Faisal knows that the server must be backed up, that somebody must warn the users, and that he needs a way back if the server does not start. If Mariam gives no reason, Faisal cannot defend the interruption. If Faisal reports only "done", Mariam cannot prove that the flaw is gone.

What would they check after the restart? Not the message "installation successful". They would check that the server runs the fixed version and that it restarted after the installation. An update can be on the disk while the old version is still running. You will see that problem in the next lesson, and Session 07 spends a whole lab on it.

## 6. How this course works

VG 101 is a practitioner course. It is for people who already work in IT, security or a security operations centre (**SOC**, the team that watches for attacks and responds to them). You need basic Windows and Linux administration, basic networking and a spreadsheet. If these are new to you, take CS 101 first.

- **Ten sessions follow the work itself,** from the list of what you own to an emergency, a report and one large final task, the **capstone project**.
- **Everything runs from the files we give you.** You need a spreadsheet or a text editor. You never need a paid tool or a scanner for a mark.
- **You study alone, at your own speed.** Each session has five lessons, one practical task and a short quiz.
- **The course does not prepare you for a vendor or certification exam.** It teaches the work.

**One rule stands above all others.** A scanner sends traffic to the computers that it checks. That traffic can disturb a fragile device or look like an attack. Scan only machines you own or are authorised in writing to test. A manager who says "go ahead" in the corridor has not authorised you in writing. This rule also applies to your employer's network, to a friend's website and to any address that you find on the internet.

## Knowledge check

1. A team finds that a web page on an old device shows private data. The team allows only two administrator addresses to connect to the device. Is this remediation or mitigation? Why?

Answer: Mitigation. The page still has the vulnerability. Fewer people can reach it, so the exposure is lower. Remediation would remove the problem, for example with a fixed version, by turning the page off, or by replacing the device.

2. A colleague says: "Our patching is at 100 per cent, so we have no vulnerabilities." What is wrong with this statement?

Answer: Patching reaches only the vulnerabilities that a patch can fix, on the systems that the patching tool knows. Weak passwords, wrong settings and products with no fix are not in that number. Systems outside the tool are not in it either.

3. Two laptops have the same vulnerability with the same severity rating. One belongs to a traveller who uses hotel networks, and one never leaves a locked training room with no network. What differs: the vulnerability, the severity or the exposure?

Answer: The exposure. The flaw and its severity rating are the same on both. The traveller's laptop can be reached by many more people, so the risk is higher there.

## Key terms

- **Capstone project** — One large final task that uses the whole course.
- **CVE ID** — A public reference number for one known vulnerability, so that different tools and people can be sure they mean the same flaw.
- **Exploit** — A method or a piece of code that uses a vulnerability to make a system do something its owner did not intend.
- **Exposure** — How far a vulnerable thing can be reached by someone who could attack it.
- **Finding** — One report that one host may have one vulnerability; a claim until somebody checks it.
- **Flaw** — A fault that an attacker could use.
- **Host** — Any computer or device with its own place on the network, such as a server, a laptop or a router.
- **Mitigation** — An action that makes the harm less likely or smaller while the vulnerability is still there.
- **Patch** — A change to software that its maker releases to correct a problem or to improve it.
- **Patch management** — The work of getting software changes onto systems safely: identifying, prioritising, acquiring, installing and verifying them.
- **Programme** — In this course, organised work that never ends, for finding and fixing flaws.
- **Remediation** — Any action that removes the vulnerability, such as installing a patch, changing a setting, or removing or replacing the software.
- **Risk** — The chance that something harmful happens, combined with how bad it would be.
- **Scan** — One check of computers or devices by a vulnerability scanner.
- **Severity** — A rating of how serious a flaw is by itself, without looking at the place where it sits.
- **SOC** — Security operations centre: the team that watches for attacks and responds to them.
- **Ticket** — The record of one piece of work: what to do, who does it and what happened.
- **Vulnerability** — A weakness in one real product, system or setting that an attacker could use to cause harm.
- **Vulnerability management** — The continuous work of finding vulnerabilities, checking them, deciding what to do about each one, and proving that it was done.
- **Vulnerability scanner** — A tool that checks computers and devices for signs of known flaws.
- **Weakness** — A kind of mistake in how something is designed, built or set up; a type of problem, not one place where it exists.

## Summary

- A weakness is a type of mistake. A vulnerability is that mistake in one real place. Exposure says who can reach it.
- Severity describes the flaw. Risk describes the flaw in your place.
- Remediation removes the vulnerability. Mitigation leaves it there and reduces the harm.
- Vulnerability management decides what matters. Patch management changes systems safely. They meet at the request, the change and the proof.
- **At work this week:** take one open finding and ask two questions. Who can reach this host? After our planned action, will the vulnerability still be there?

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *Reducing the Significant Risk of Known Exploited Vulnerabilities* (page read December 2026), Cybersecurity and Infrastructure Security Agency, for the sponsor and operator of the CVE Program: https://www.cisa.gov/known-exploited-vulnerabilities-catalog/reducing-significant-risk-known-exploited-vulnerabilities
- *NICE Framework Current Versions* (Components v2.2.0, 2026), National Institute of Standards and Technology: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-current-versions

The closest work role in that framework is Vulnerability Analysis (PD-WRL-007). The link between the role and this course is our own judgement.
