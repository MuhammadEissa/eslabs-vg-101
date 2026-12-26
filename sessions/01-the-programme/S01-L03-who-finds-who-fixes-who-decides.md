# S01-L03 — Who finds, who fixes, who decides

## Overview

The Linux team at Gulf Meridian Bank wants to restart eight internet banking web servers tonight. The business side says: "Not this week. We have a campaign." Who has the right to decide? This lesson gives each part of the work to the role that can carry it: security, IT operations, application owners and risk owners.

## Learning objectives

- **VG101-S01-O3** Assign roles between security, IT operations, application owners and risk owners

## 1. "Not this week"

It is a Thursday at Gulf Meridian Bank. (This happened before the bank divided its web servers into fixed update groups.) Khalid Aziz leads the Linux team. Eight web servers, web-17 to web-24, need a security update and a restart. All 24 internet banking web servers can be reached from the internet, so the update matters. Khalid can restart the servers four at a time. The other servers carry the customers, so nobody should notice.

The department that runs internet banking is called Digital Channels. Its manager asks Khalid to wait. A marketing campaign starts tomorrow, and she does not want any risk to the service.

Khalid asks Mariam Qasim, who leads vulnerability management: "You are security. Can you tell them that they must accept it?" The manager writes to Mariam too: "You are security. Can you approve the delay?"

Both messages make the same mistake. They ask security to take a decision that is not security's to take.

- If Mariam orders the restart and the campaign fails, she has taken a business decision without knowing the business.
- If Mariam approves the delay and an attacker gets in, she has accepted a risk that is not hers. Next time everybody will ask her, because it was easy.

Mariam answers with a question to Digital Channels: "The flaw can be reached from the internet, and an attacker who used it could change what customers see. If we wait seven days, that risk belongs to your service. Will you sign for it? Or can we do four servers tonight and four next Thursday, and stop if you see a problem?"

That answer does three things. It explains the risk in the language of the business. It names the person who must carry it. And it offers a choice that is better than yes or no. Digital Channels takes the second option.

## 2. Four kinds of role

Job titles differ in every organisation. The four kinds of role below do not. If you can fill them, you can place almost any task.

| Role | Core duty | At the bank |
|---|---|---|
| Security | Finds, checks, advises, reports | Security engineering, with Mariam's vulnerability management team |
| IT operations | Changes systems safely and keeps them running | Server, Linux, Endpoint, Network security and other teams |
| Application owner | Speaks for one service: agrees downtime, tests that it still works | The service owner, for example Digital Channels for internet banking |
| Risk owner | Decides whether the business will live with a risk, and answers for the result | Usually the service owner. For risks that reach beyond one service, a senior person such as the CISO |

**Security** here means the people who run the vulnerability programme. They find, check and explain. They do not install, and they do not decide for the business.

**IT operations** is the group of teams that run systems day by day. At the bank, each kind of system has its own team. The Server team patches Windows servers. The Linux team patches Linux servers. The Endpoint team patches workstations. Directory services patches the domain controllers, the servers that check every staff sign-in. This course calls the team that makes the change the **patching team**.

An **application owner** is the person or department that answers for one application or service. The bank uses the name **service owner** for this role, because some services consist of many applications. Owners may not know how a patch works. They do know which hour of the month is dangerous for customers, and they can say whether the service works after the change.

A **risk owner** is the person with the authority to accept a risk for the organisation, and who answers for the result. "With the authority" is the important part. An administrator who says "we can live with that" is not a risk owner. The person must be senior enough to pay the price if the decision goes wrong.

Two more names appear at the bank. The **CISO**, the chief information security officer, is the most senior person responsible for security. The **change manager** runs the process that approves changes to important systems and keeps the calendar of changes. At the bank this is Dina Khoury. She does not decide whether a flaw is serious. She decides whether a change is ready: tested, planned, with a way back, and not in conflict with another change. Each change has a **change record**. It normally holds the hosts, the approval and its time, the start time, the time of installation on each host, and any date that a service owner refused.

### Why the service owner is often the risk owner

Imagine the news on the day after an attack on internet banking. Who must speak to customers? Who loses the income? The service owner. The person who will suffer from the risk should be the person who weighs it, because that person will weigh it honestly.

But one service owner cannot see everything. A flaw in one service can open the way to others. So such a risk goes higher, to somebody who sees the whole bank. At this bank that is the CISO, who then acts as a risk owner and not as an adviser. A simple test helps: **if this goes wrong, does the damage stay inside this service?** If it does, the service owner can decide. If it does not, or if the flaw is serious and its time limit has passed, the decision goes up.

## 3. One accountable name: the RACI table

A common tool for sharing out work is the **RACI table**. It lists tasks in rows and roles in columns, and it puts one or more letters in each cell:

- **R, responsible:** does the work.
- **A, accountable:** answers for the result. Exactly one role in each row.
- **C, consulted:** gives information or an opinion *before* the work or the decision.
- **I, informed:** is told *afterwards*, or while it happens.

The difference between R and A is the difference between doing and answering. The Server team installs the update, so it is responsible. If the update was not installed, somebody must explain why. That somebody is accountable. One role can hold both letters.

This is a RACI table for one ordinary fix at the bank. It is a teaching example.

| Task | Security | Patching team | Service owner | Change manager | CISO |
|---|---|---|---|---|---|
| Find and confirm the flaw | A, R | C | I | | |
| Set priority and due date, by the rule in the policy | A, R | I | C | I | |
| Agree the hour of downtime | I | R | A | C | |
| Approve the change record | | R | C | A | |
| Install, and roll back if needed | I | A, R | I | I | |
| Confirm that the service still works | | C | A, R | | |
| Prove that the flaw is gone | A, R | C | I | | |
| Go past the due date and accept that risk: ordinary flaw | C | C | A, R | I | |
| Go past the due date and accept that risk: serious flaw | C | C | R | I | A |

Read it downwards, and it becomes a set of promises. The Security column contains no installation. The Patching team column contains no acceptance of risk. The Service owner column contains the two things that only the business knows: when it can stop, and what it can bear.

**Who decides the priority and the date?** Nobody bargains over them for each flaw. Management approves a policy with a rule, such as "this kind of flaw, this many days". Security applies the rule and answers for applying it correctly. If a service owner wants a later date, that is a different decision, and it is in the last two rows. For an ordinary flaw, the owner accepts the risk. At the bank, the vulnerability management lead also signs the record. For a serious flaw at this bank, the owner asks for the later date, and the CISO must agree before the risk is accepted.

**Three tests for your own table:**

1. **One A in every row.** Two accountable roles means that each waits for the other. No accountable role means that nobody will even notice the gap.
2. **No A without power.** Do not make a team accountable for something that it cannot control. If security is accountable for "all servers patched", it will be blamed for work that it is not allowed to do.
3. **Few C and I letters.** Every C is a person who must answer before you can continue. Six consulted roles can turn a one-day fix into a two-week fix.

## 4. Four mistakes that look like good service

These mistakes come from helpful people. That makes them hard to see.

**Security accepts the risk.** A service owner does not answer, so security writes "risk accepted" and closes the ticket. It feels practical. But security has just promised the business that the business agreed. If you get no answer, ask one level higher. Silence is not acceptance.

**The fixer checks the fix.** The patching team installs the update, confirms its own work and closes the ticket. You saw in the last lesson how an honest team can miss a restart. Keep fixing and proving in different hands. The principle is called **separation of duties**: no single person should control every step of an important task. In a very small team, two people can exchange roles. Khalid's colleague can check what Khalid installed.

**The owner is a team mailbox.** "Owner: IT" is not an owner. A mailbox cannot answer a question, and a department with 60 people will assume that person 61 is doing it. Write a role that one person holds today: "Linux team lead". Roles are better than personal names in a policy, because people change jobs. In a ticket, write both.

**The supplier has it.** Suppliers patch some systems. At the bank, 120 application servers are managed by their vendors. The vendor's engineers do the installation, so the vendor is responsible for that work. But the vendor does not lose customers if the server is attacked. The risk owner is still inside the bank. A contract can move the *work* outside. The *answer* stays inside. So the bank still needs an owner for each of those servers, and that owner needs evidence from the vendor.

## 5. Placing a task that nobody has placed

New tasks arrive every week, and no table covers them all. Use three questions, in this order.

1. **Who has the knowledge and the access to do it?** That role is responsible.
2. **Who suffers if the risk becomes real?** That role decides about the *risk*: act now, or accept it and wait.
3. **Who would notice if the work was not done?** That role should check. It must be somebody other than the role in question 1.

The three questions do not name the accountable role, because that follows from the table: **the role that has the power to choose how the task is done answers for its result.** Often it is the same as the responsible role.

Here are three tasks from one week at the bank.

**A browser update breaks an old internal web page.** The Endpoint team can remove the update from the machines that need the page. So the Endpoint team is responsible for that change. But older browsers have known flaws, and the page belongs to a department. That department is the service owner. It must decide: keep the old browser for a short time and carry the risk, or stop using the page. Security explains the risk. Security does not choose.

**A database server cannot restart during working hours.** The Server team proposes a night. The service owner agrees or offers another hour. Dina, the change manager, checks that nothing else is planned for that night. If the owner refuses every hour, the refusal is not a scheduling problem any more. It is a decision to keep the vulnerability, and it must be written down as one, with a name.

**A scan disturbs a printer in a branch.** Security runs the scanner, so security is responsible for stopping the scan and changing its settings. IT operations repairs the printer. Who is accountable for the scan? Security, because it had the power to choose the time and the method. The branch suffered, so the branch decides about the *risk*: may the next scan run in working hours, or not? One role answers for the task, and the other decides about the risk. A programme earns trust when security answers for its own mistakes in the same way that it asks others to.

Notice the pattern in all three. The argument seems to be about technology, but the real question is "who decides?" When you answer that question first, the technical part is often short.

### Small organisations

You may work in a place with three IT people and no CISO. The four kinds of role still exist. One person simply has several roles. That works if you follow two rules:

- **Say in which role you speak.** "As the administrator, I can do it on Friday. As the owner of the payroll system, I ask for Sunday."
- **Never fix and prove the same change yourself, and never accept a risk alone.** Ask the general manager to accept it. The general manager is the risk owner, even if nobody has ever used that name.

### What to write down

For each important system, you need five answers, and they fit on one line:

```text
System:        Internet banking web servers (web-01 to web-24)
Service owner: Digital Channels
Patching team: Linux team
Downtime:      Agreed by Digital Channels, at most half the servers at once
Risk owned:    Digital Channels. A serious flaw left open past its limit
               also needs the CISO
```

Write these lines before you need them. At three in the morning, during an emergency, is a bad time to discover that nobody knows who can say "yes, stop the service".

The line also makes a gap visible. If you cannot fill in the owner, you have found something more important than a missing patch. You have found a system that nobody will defend, repair or switch off. Session 02 shows what to do with it.

## 6. How to ask for a decision

A role on paper does not help if you ask the question badly. Owners are not experts in vulnerabilities, and they do not need to be. They need four sentences.

1. **What can happen, in the words of the business.** Not "remote code execution on a host in the DMZ". Say "somebody on the internet could take control of the page where customers sign in".
2. **How likely it is, honestly.** "We know of attacks using this flaw", or "we do not know of any attack yet". Do not make it bigger than it is. You can do that once.
3. **What you need, with the cost.** "We need four servers for thirty minutes tonight. Customers stay on the other servers."
4. **The choice, and the date.** "Please choose by 15:00: tonight, or next Thursday with your signature for the risk until then."

Compare the two messages below. Both are about the same servers.

> **Message 1.** We have a critical finding on your servers. Security policy requires immediate action. Please confirm.

> **Message 2.** A flaw in the internet banking web servers could let somebody on the internet change the page that customers see. We have not seen attacks yet. We need to restart the servers four at a time tonight from 02:00. Customers should not notice. If you prefer to wait until next Thursday, I need your written agreement, because the risk until then is yours. Please answer by 15:00 today.

Message 1 asks for obedience, and it does not even say what to confirm. Message 2 asks for a decision and gives the owner everything needed to take it. Owners who are treated as decision makers start to act like decision makers.

If the owner chooses to wait, do not argue for a week. Write the decision down: what the risk is, who accepted it, until which day, and what protects the service in the meantime. Then put the end date in the calendar. A decision to wait is acceptable. A decision to wait *for ever, without knowing it* is not. Session 09 teaches how to write such a record.

One warning. Do not use the signature as a weapon. "Sign here, or it is your fault" will get you a signature and an enemy. The purpose is that somebody with the right knowledge really thinks about the choice. Many owners, when they read message 2, choose to act tonight. That is a very good result, and no signature was needed.

## Knowledge check

1. A service owner does not reply to three requests about a serious flaw. A security analyst wants to write "risk accepted by the owner, no reply". What should the analyst do instead?

Answer: Ask one level higher, and record that the question is still open. Silence is not acceptance. Only a person with the authority can accept the risk, and only by a real decision.

2. In a RACI table, one row has an A for the Server team and an A for the service owner. What will probably happen?

Answer: Each will expect the other to answer for the result, so problems will be found late. Give the row exactly one A. If the row really contains two tasks, split it into two rows.

3. A supplier patches a server under contract. Who owns the risk if the supplier is two months late?

Answer: The service owner inside the organisation. The contract gives the work to the supplier. It does not give away the consequences.

## Key terms

- **Application owner** — The person or department that answers for one application or service; the bank calls this role the service owner.
- **Change record** — The record of one change: the hosts, the approval and its time, the start time, the time of installation on each host, and any date that was refused.
- **Change manager** — The person who runs the process that approves changes to important systems and keeps the calendar of changes.
- **CISO** — Chief information security officer: the most senior person responsible for security in an organisation.
- **IT operations** — The group of teams that run systems day by day and make changes to them.
- **Patching team** — The team that makes the change on a system; at the bank, a different team for each kind of system.
- **RACI table** — A table of tasks and roles that shows who is responsible, accountable, consulted and informed for each task.
- **Risk owner** — The person with the authority to accept a risk for the organisation, and who answers for the result.
- **Separation of duties** — The principle that no single person should control every step of an important task.
- **Service owner** — The bank's name for the application owner: the person or department that answers for a service, agrees its downtime and usually owns its risk.

## Summary

- Security finds, checks and advises. IT operations changes systems. The application owner speaks for the service. The risk owner decides what the business will live with.
- Every task has exactly one accountable role, and that role must have the power to act.
- Keep fixing and proving in different hands.
- A contract moves the work to a supplier. The risk stays with you.
- **At work this week:** choose one important system and fill in five answers: system, service owner, patching team, who agrees downtime, who accepts risk. Ask about every line that you cannot fill.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology, for the ways to respond to risk: https://csrc.nist.gov/pubs/sp/800/40/r4/final

The role model, the RACI example and the three placing questions in this lesson were written for this course.
