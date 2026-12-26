# S06-L02 — How much testing is enough?

## Overview

A patch can break the system that it protects. A long test keeps the flaw open. Both are real risks, and hours are few. In this lesson you give each system the test that fits it, and you write a test that another person can repeat.

## Learning objectives

- **VG101-S06-O2** Test patches in proportion to risk

## 1. Twelve hours for five applications

It is Wednesday 13 January 2027. The monthly update came out last night. Faisal Darwish, who leads the Server team at Gulf Meridian Bank, has two new colleagues. Before they test real servers, he gives them an exercise about an invented finance company, much smaller than the bank. Five applications of this company need the update, and its people have **12 hours** for the tests. A full test of one application takes 6 hours. Five full tests need 30.

| Application | Host rated | Reached from | If it stops |
|---|---|---|---|
| Lunch menu of the staff restaurant | Low | inside | People ask at the counter |
| Loan offers | High | inside | Loan staff cannot make an offer |
| Queue numbers in the branches | Medium | inside | Customers stand in a line without numbers |
| Booking page for appointments | Medium | internet | Customers telephone |
| Staff telephone list | Low | inside | People use yesterday's printed list |

The colleagues hear three proposals. "Test everything fully" needs 30 hours. "Test nothing, Microsoft has already tested it" needs none. "Give each one the same: 2 hours and 24 minutes" sounds fair, and it is too much for the lunch menu and too little for the loan offer program.

They need a way to divide the hours that they can explain. Which applications would you test more? Make a short note now. One of the five will surprise you.

## 2. What a test can do, and what it cannot

NIST describes the balance in two sentences. Faster patching reduces the time in which attackers can use the flaw, but it "increases the risk of operational disruption because of the lack of testing". Testing first reduces this risk, but it "increases the window of opportunity for attackers". So the question is never "test or patch". It is: **how much are we willing to wait, in order to learn how much?**

The maker has tested the patch. But the maker tested it on its own computers. It does not have your old printer driver, your own programs or your settings. A test at the bank looks for exactly these things: what is special here.

A test also has limits that you should say aloud:

- It finds only what somebody looks at. If nobody prints during the test, nobody learns that printing is broken.
- It finds problems that appear quickly. A fault that needs three weeks to grow will not show on the first day.
- It speaks only about systems that are like the test system.

### What usually breaks

If you know what usually breaks, you know where to look. These five problems are common after a patch, on any system:

| What breaks | Example | Who notices it first |
|---|---|---|
| The service does not start | A program expects a setting that the update removed | The Server team, within minutes |
| A connection to another system fails | The update allows only newer, safer connections, and the partner system is old | The users of the other system, often hours later |
| A device does not work | Printer, card reader, scanner for documents | The people at the counter |
| Something is slow | A report needs 50 minutes in place of 10 | The person who waits for the report |
| A result is wrong | A rounding rule changed, and a total is different | Perhaps nobody, for weeks |

Read the last column. The Server team notices only the first line by itself. All other lines need somebody who uses the system. And the last line is the most dangerous one, because nothing looks broken. For every system that calculates something, one step of the test must compare a number with a number that is known to be right.

### Two kinds of proof

This is why the bank uses two kinds of proof. The first is a **planned test**: a person tries named functions and writes down the result. The second is a **small first group** in real use. NIST calls the hosts of such a group *canaries*: they get the patch first, and they show problems before the large group gets it. The next lesson is about these groups. This lesson is about the planned test.

## 3. A rule for the depth of a test

The bank chose three levels, and the exercise uses them too. Read the table from the top, and stop at the first line that fits.

| Level | Use it when… | What is tested before the group's first window |
|---|---|---|
| Deep | the hosts are rated Critical, **or** the way back takes longer than the tolerable interruption | Everything in Normal. The way back is also practised once, with a clock |
| Normal | the hosts are rated High, **or** they can be reached from the internet | Everything in Light. The service owner also tries the three most important functions |
| Light | anything else | Install, restart, sign in, and see that the main service runs |

Two expressions need an explanation. The **way back** is what you do when the patch must be removed: uninstall it, or return the server to an earlier state. Lesson S06-L04 compares the methods. The **tolerable interruption** is the longest time that the service may be away during a planned change. The service owner says how long this is.

Why does the first line compare the two? Imagine a service that may stop for 30 minutes, and a way back that needs 40. If the patch fails, you will break your promise, even if everybody works perfectly. So the bank must be more certain *before* it starts. The importance of the host alone would not show this.

### Apply it to the five applications

The exercise adds two columns. The service owners of the company gave the first one. Its technicians measured the second.

| Application | Rated, reached from | Tolerable interruption | Way back | Level |
|---|---|---|---|---|
| Lunch menu | Low, inside | 240 min | 40 min | Light |
| Loan offers | High, inside | 120 min | 40 min | Normal |
| Queue numbers | Medium, inside | **30 min** | 40 min | **Deep** |
| Booking page | Medium, internet | 120 min | 40 min | Normal |
| Telephone list | Low, inside | 240 min | 40 min | Light |

The surprise is the queue numbers: a Medium host inside the company with the deepest test. The branches have promised that the numbers are never away for more than half an hour.

Now the hours. A light test takes 1 hour, a normal test 3 and a deep test 6.

- Light: 2 × 1 = 2 hours
- Normal: 2 × 3 = 6 hours
- Deep: 1 × 6 = 6 hours
- Together: **14 hours.** The company has 12.

### When the hours are not enough

The wrong answer is to write "Normal" next to the queue numbers and to say nothing. Then the rule means nothing. There are three honest answers:

1. **Get more hours.** Two hours of another team, asked for by name.
2. **Move the date.** The queue numbers go one week later, if the due date allows it.
3. **Make the way back shorter.** This is often the best one. The team can save the state of the server just before the change and return to it in 20 minutes. Twenty is less than 30, so the first line of the rule no longer fits. The host is Medium and inside. The level becomes Light, and the total is 2 + 6 + 1 = 9 hours.

Look at what happened in the third answer. Nobody made the rule weaker. The team removed the *reason* for the deep test. **A good way back is worth more than a long test,** because it also helps against the faults that no test finds.

### What the rule leaves out

The rule is short on purpose, and it simplifies. It looks at the group of hosts and not at the content of the patch. An update that changes the way people sign in deserves more care than an update for a printer function, even on the same server. The rule does not see this. So one person reads the maker's notes for each update, and may raise a level by hand, with a written reason. Nobody may lower a level by hand.

### Where the test takes place

A test needs a place where a mistake does no harm. The bank has ten test servers. They have the same version of Windows and the same settings as the real ones, and copies of the most used programs with invented customer data. Real customer data does not belong on a test server: more people can sign in there, and fewer people watch it.

Not every program has a copy. For some, the bank tests on **one real server of a group**, in the window, while the others still work without the update. This is allowed only if three things are true: the others can carry the work, the way back is ready, and somebody tries the functions before the users arrive. If one of the three is missing, the group needs a test copy first.

## 4. Is the test group like the real group?

A test on the wrong computers gives a good feeling and no knowledge. Microsoft says the same about its own updates: computers of the IT department "usually don't have the applications or device drivers that are truly a representative sample of your network". **Representative** means: like the whole group in the things that matter.

The bank's first workstation group is 40 computers of the IT staff. All of them stand in the main offices. Compare them with the 610 workstations in the branches:

| | IT pilot, 40 | Branches, 610 |
|---|---|---|
| Version of Windows 11 | 26H2 | 24H2 |
| Card reader for customers' cards | none | almost all |
| Receipt printer | none | almost all |
| User has administrator rights | many | none |
| Connection to the data centre | fast | through a branch router |

If the 40 have no problem, what do we know about the branches? We know that the update installs and that Windows starts. We know nothing about card readers.

The answer is not to make the first group larger. Four hundred IT computers would still have no card reader. Add **a few computers of the missing kind**. This is why the bank's second group has five volunteers in each branch. They use the real devices every day.

Use three questions for every test group:

1. What do the hosts in the next group *do* that no host in this group does?
2. Which of these things would hurt most if it stopped?
3. Who can check it, before the next group starts?

Take the time to ask the people of the next group, and do not answer the three questions alone at your desk. A counter clerk knows in one minute which device the whole branch depends on. You will never cover everything. The questions help you to choose the one or two extra checks that are worth their hours.

## 5. A test that another person can repeat

"I tested it, it looks good" is not evidence. Nobody knows what was tested. A test needs five things: a **step**, an **expected result**, the **real result**, a **name** and a **time**. This is the normal test of the bank's own loan offer program:

| Step | Expected result | Real result | Who, when |
|---|---|---|---|
| Install the update and restart | Server answers again within 10 minutes | 7 minutes | Server team, 14 January 10:05 |
| Sign in with a test user | Start page opens | Yes | Server team, 10:15 |
| Calculate a car loan with the example values | 1,933.28 a month, as on the example sheet | 1,933.28 | Loan staff, 10:30 |
| Print the offer in Arabic | All text readable, from right to left | Yes | Loan staff, 10:40 |
| Send the offer to the archive | It appears there within 5 minutes | 3 minutes | Loan staff, 10:50 |

The three functions in the lower rows come from the service owner. This is important. The Server team knows that a service *runs*. Only the people who use it know if the result is *right*.

### Look before you change

Do the same steps **before** the update as well. This takes a few minutes and saves hours of discussion. Suppose that the archive needs 25 minutes after the update. Is the update guilty? If you measured 25 minutes yesterday too, it is not. This earlier measurement is called a **baseline**. Without it, every old problem of a server will be blamed on the newest patch.

### Decide the end before the start

Write down three things before the test begins:

- **What counts as passed.** For example: all five steps give the expected result.
- **What stops the update.** For example: a wrong amount. A slow print is written down and does not stop it.
- **When the test ends.** The test of a P3 update may take until the evening before the first window. If the test is not finished by then, the group does not start. "No result" is not "passed".

Write the three points into the same file as the steps. Then the person who tests on Thursday evening does not have to telephone anybody to ask whether a slow print matters.

The third point protects you from both sides. A test without an end keeps the flaw open for ever. A test that may be skipped when time is short is not a test.

For a fast run, the depth stays the same and the calendar gets shorter. The bank keeps the steps of each application ready in a file, so that nobody has to invent them on a Friday afternoon. In a real emergency, the bank takes a smaller first group for a few hours and watches it closely. Session 09 shows this.

## Worked example

### Finding

The January update must go to the 12 core application servers. One of them, GMB-APP04, runs the loan offer program. The service owner asks why his test needs three hours when the telephone list needs one.

### Evidence

- The host is rated High and is reached only from inside. The tolerable interruption is 120 minutes and the way back takes 40.
- The baseline of 13 January shows all five steps with the expected result.
- The test of 14 January shows the same five results, with names and times.
- **Not confirmed:** whether offers with more than one borrower are printed correctly. No step covers them. **Next evidence:** the loan staff print one offer for two borrowers.

### Decision

The level is Normal, because the host is rated High. The first line does not fit: the host is not rated Critical, and 40 minutes is shorter than 120. The missing check takes five minutes, so it is done before the window and added to the file.

### Action

The loan staff print the extra offer on 14 January at 14:00 and write down the result. Faisal's team stores the six steps for next month.

### Check

The record shows six steps with an expected and a real result, a name and a time. The service owner signs it before the servers of his group get the update.

## Knowledge check

1. A server is rated Low. Its service may stop for 15 minutes. Its way back takes 20 minutes. Which level does the bank's rule give, and what could the team do about the hours?

Answer: Deep, because the way back takes longer than the tolerable interruption. The team can look for a faster way back, or ask the service owner whether 15 minutes is really the limit. If one of the two changes, the level changes to Light.

2. After an update, a report has a wrong total. The team says: "The update broke it." What do you ask first?

Answer: Ask for the baseline: was the total right before the update, with the same data? If nobody looked, run the report on a server that does not have the update yet and compare.

3. A test group of 200 computers had no problem, and the next group has many. How is this possible?

Answer: The 200 were not representative. They missed something that the next group has, such as a device, a program or a kind of user. The size of a group does not repair this.

## Key terms

- **Baseline** — A measurement made before a change, so that you can see what the change really did.
- **Planned test** — A test in which a person tries named functions and writes down the expected and the real result.
- **Representative** — Of a test group: like the whole group in the things that matter, such as devices, programs and use.
- **Test depth** — How much is tried before an update goes to a group; the bank uses the levels Light, Normal and Deep.
- **Tolerable interruption** — The longest time that a service may be away during a planned change, as agreed with its service owner.
- **Way back** — The method that removes a change and brings the old state back, and the time that it needs.

## Summary

- Testing and waiting both have a price. Give each group the depth that fits it, and say why.
- The bank looks at the importance of the host, at its exposure, and at the way back compared with the tolerable interruption.
- When the hours are not enough, get hours, move the date or shorten the way back. Do not lower the level in silence.
- A test group must be like the real group. Ask what the next group does that this one does not.
- **At work this week:** take one server and measure how long its way back really takes. Then ask its owner how long the service may be away.

## References

- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4, sections 2.3 and 3.5: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *Create a deployment plan*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan
