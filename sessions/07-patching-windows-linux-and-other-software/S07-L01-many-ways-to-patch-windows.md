# S07-L01 — Many ways to patch Windows

## Overview

There are at least seven ways to bring the same update to a Windows computer. None of them is the best for every computer. In this lesson you learn to compare them with six questions, and you see what each method does *not* do. Most wrong reports begin there.

## Learning objectives

- **VG101-S07-O1** Compare Windows patching approaches and their limits

## 1. One hundred and forty computers, three offers

A fictional travel company, Dune Line Travel, has 140 Windows computers and one administrator. Until now every user installed updates when he wanted. The owner asks the administrator for a better way.

| Group | Computers | What you need to know |
|---|---|---|
| Office computers | 90 | On the office network every working day |
| Laptops of the tour guides | 30 | Online every day, but in the office only four times a year |
| Servers | 20 | May restart only on Sunday between 02:00 and 04:00 |

Three offers are on the table:

- **Offer 1.** An update server in the office. Computers get their updates from it when they are on the office network.
- **Offer 2.** Settings that are sent to the Windows 10 and 11 computers. Each one gets the updates from Microsoft over the internet, and must install them within a few days. The offer is not made for servers.
- **Offer 3.** The administrator does all of it by hand, 15 minutes for each computer.

How many computers does each offer reach in one month? And what would you choose?

Do the sums before you read on.

Offer 1 reaches the office computers and the servers: 110 of 140. The 30 laptops meet the update server four times a year. Offer 2 reaches 120 of 140, and it leaves out all the servers. Offer 3 reaches everything, on paper: 140 times 15 minutes is 35 hours a month, nearly a full week for the only administrator.

No offer wins. A good answer is a *pair*: offer 2 for the 120 office computers and laptops, and another way for the 20 servers. By hand these are only 5 hours, or a tool for servers can do it on Sunday night.

Notice how we decided. We did not ask which offer is the most modern. We asked which computers it reaches, and who controls the restart. These two questions are part of a longer list.

## 2. Six questions for every method

An **update method** is the tool, the settings and the people that bring an update from its maker to the running computer. Whatever its name, ask it six questions:

1. **Which computers does it reach?** Think of servers and clients, office and home, joined and not joined to the company. A **client** here is a computer that a person works on, in contrast to a server.
2. **Which products does it update?** Windows only? Also the browser, the office programs, the drivers?
3. **Who decides that an update may go?** A person who approves each one, or a rule that lets it go after some days?
4. **Who controls the restart?** The user, a fixed hour or a last day?
5. **What does it report?** That the update was offered, that it was installed, or that it is in use?
6. **What happens to a computer that is off, lost or full?** Does somebody get a message, or does the computer quietly leave the list?

The sixth question sounds like a detail. In real companies it is often the most important one, because every method works well on computers that work well.

You need the six answers before you choose. You need them again when you read a report, because a report can speak only about computers and products that the method knows. A report of offer 1 may say "100 per cent" and never mention thirty laptops.

## 3. The methods, one after the other

### Windows by itself

Windows looks for updates, downloads them and installs them. Without any settings from the company, each user can see and delay it. This is fine for a home. A company with 140 computers has 140 small decisions and no overview.

### Settings for clients: Windows Update client policies

Microsoft calls the next step *Windows Update client policies*. In older texts it is called Windows Update for Business. The computers still get their updates from Microsoft. But the company sends them rules. Three kinds of rules matter most.

- **Deferral:** wait some days after the release before the update is offered. For the monthly security update, the usual limit is 30 days. A computer that waits 10 days gives you time to see problems elsewhere.
- **Deadline:** after this number of days, the update is installed and the computer restarts, even if the user has pressed "later" every day.
- **Pause:** stop offering the update. A pause lasts at most 35 days, and then updates start again.

The important word is *offered*. A pause stops the update from reaching further computers. It does not take it away from those that already have it. You met this in Session 06.

The limit: these rules are for Windows 10 and 11. And they are rules, not a report. To see the result, you need a service that collects it.

### WSUS: an update server of your own

**WSUS**, Windows Server Update Services, is a role of Windows Server. It keeps a copy of Microsoft's update list in your network. An administrator puts computers into groups and approves each update for each group. Computers ask the WSUS server and not Microsoft. The bank uses it for its 1,850 workstations.

The strengths: a clear approval for every update, and only one download from the internet. The limits:

- It distributes only what is in Microsoft's catalogue, or what somebody packages for it. It does not know most other programs.
- A computer must be able to reach the server. A laptop at home often cannot.
- Approval is not installation. After an approval, Microsoft says, the computers of the group contact the server over the next 24 hours. They install later still, by their own settings.
- A computer that has stopped reporting keeps its last known state. WSUS shows the message that a computer has not reported its status, and somebody must read it.

You will hear that "WSUS is dead". This is not exact. Microsoft calls WSUS **deprecated**: there are no new features, and it should not be the first choice for a new design. It is still supported in Windows Server 2025 and older versions as long as these versions are supported. Microsoft plans to remove the role in Windows Server 2028, which is not yet released. So a company with WSUS needs a plan with a date. It does not need a panic.

### Intune and Windows Autopatch: a service in the cloud

**Microsoft Intune** is a cloud service that manages computers and phones. It can send the client rules from above to groups of computers, and it shows the results. **Windows Autopatch** goes one step further: Microsoft's service forms the rings and moves the updates through them. It covers Windows, Microsoft 365 Apps, the Edge browser and Teams.

The limits: Autopatch is for Windows 10 and 11, not for servers. It needs certain licences, and each computer must be managed with Intune. It updates Microsoft's products, not your Java and not your PDF reader. And it takes away routine work, but not responsibility. Somebody must still look at the computers that do not follow.

### Azure Update Manager: servers, wherever they stand

**Azure Update Manager** is Microsoft's cloud service for updating *servers*. It works with Windows and Linux. Servers outside Azure, for example in your own data centre, can join through a small program that connects them to Azure (Azure Arc). You define a maintenance window, and it shows which servers are missing updates.

The limits: each server must be connected, and it needs a way to the internet service. A server that nobody has connected is not in the overview. For servers outside Azure, ask for the current price before you plan.

### A console from another maker

Many companies buy a patch console. It puts a small program, called an **agent**, on each computer. The agent asks the console for work, starts the installation and sends back the result. The bank's *Meridian Patch*, an invented product, works in this way for 306 servers.

Such consoles are often good with mixed products. Their limits depend on two things. First, a computer without a working agent does not exist for the console. Second, the word "Installed" means what the maker decided. You must find out what it is.

### By hand

A person signs in, installs, restarts and checks. For three special servers this can be the best method, because the person sees everything. For 300 it is slow, and the quality depends on the hour. At 03:30, people forget.

### The comparison on one page

| Method | Made for | Approval | Typical gap |
|---|---|---|---|
| Client policies | Windows 10 and 11, anywhere | By rule and days | Servers; other programs |
| WSUS | Computers in your network | By person, for each update | Laptops at home; other programs; no future after its last version |
| Intune, Autopatch | Managed Windows 10 and 11 | By rings | Servers; computers that are not managed |
| Azure Update Manager | Servers that are connected to Azure | By schedule | Servers that nobody connected |
| Console with agent | What the maker supports | By person or rule | Computers without a working agent |
| By hand | A few special computers | By person | Time; mistakes; no central record |

Prices, licences and limits change. The table is true at the time of writing, December 2026. Before you choose, read the maker's current page.

## 4. Hotpatching: fewer restarts

You learned that a Windows update normally needs a restart before it is in use. **Hotpatching** is an exception. It changes the code of programs while they run in memory. The security update is in use at once, and the computer does not restart.

That sounds like the end of patch nights. Look at the calendar first. Hotpatches are built on a **baseline**, which is a full monthly update *with* a restart. Planned baselines come in January, April, July and October. In the two months after each baseline, a hotpatch can come without a restart. So the plan is four restarts a year in place of twelve.

The plan is not a promise. If a repair cannot be made as a hotpatch, Microsoft publishes an extra baseline. In 2026 this happened twice for Windows Server 2025, in June and in September. So a server on this calendar needed how many restarts for its monthly security updates in 2026? Four planned and two extra: six. This is half of twelve, and it is not zero.

Other limits at the time of writing:

- **Not every computer.** On the client side, hotpatching needs Windows 11, version 24H2 or later, with an eligible licence, certain security settings and management by Intune. On the server side, Windows Server 2025 can use it, also outside Azure if it is connected through Azure Arc.
- **Not every update.** Updates of .NET, drivers and firmware are not included, and neither are updates without security content. They may still need a restart.
- **A computer that does not qualify gets the normal update.** It then waits for a restart like any other. In one group, some computers may need no restart while others do. Nobody notices unless the report shows the difference.

Hotpatching also changes your evidence. With a normal update, you compare two times: if the last start is older than the installation, the update is not in use. With a hotpatch, an old last start is exactly what you expect. So a rule such as "restart older than update means not protected" is right for most servers and wrong for this kind. Before you read the times, find out which kind of update it was.

The bank does not use hotpatching today. For Mariam's team it is an option for a few new servers, not a way to stop planning windows.

## 5. How to choose

Choose for each *group* of computers, not for the company. The order below works well:

1. **Write down the groups.** Servers and clients; always inside and often outside; one restart hour or any hour.
2. **For each group, name the one method that is responsible for Windows.** Exactly one. If two tools give orders to the same computer, one of them may wait for an approval while the other one shows a green light.
3. **For each group, name the method for everything else.** Lesson S07-L03 is about this gap.
4. **Look for computers with no method.** This is the most valuable step. Take the list of all computers, and cross out those that belong to a method. What remains? An old server, a laptop in a cupboard, a test system that became important.
5. **Decide what the report must show,** before you buy. Lesson S07-L04 shows why.

Two traps wait in step 2.

**The move from old to new.** A company moves its laptops from WSUS to a cloud service. For three months some computers have the old settings, some the new ones and some both. During this time, compare both reports with the full list every week.

**The comfortable method.** "We use the server console for everything" sounds tidy. But the reason is often that one team knows this tool. Ask the six questions for each group again, and the answer may be different.

### Try it: a small check of a plan

The administrator of Dune Line Travel writes this plan:

| Group | Windows | Restart |
|---|---|---|
| 90 office computers | Client policies, deadline 5 days | At the deadline |
| 30 laptops | Client policies, deadline 5 days | At the deadline |
| 20 servers | Client policies, deadline 5 days | At the deadline |

Two things are wrong in the last line. Can you see both?

The method is made for Windows 10 and 11, not for the servers. And the deadline counts days. It does not look at the day of the week. If an update comes out on a Tuesday, the fifth day is a Sunday. If the next one comes out on a Friday, the fifth day is a Wednesday, and the servers restart in the middle of the working week. The servers need a fixed window, not a count of days. "At most five days" and "only on Sunday between 02:00 and 04:00" are two different kinds of promise.

## Worked example

### Finding

The bank has a training room with 24 workstations that are used for courses. On 25 January 2027, a scan shows that 20 of the 24 run the Windows update of November. The bank's other workstations are nearly all on the update of January. A colleague proposes: "WSUS does not work for this room. Let us buy Autopatch for these 24."

### Evidence

- The WSUS server has approved every update for the group of this room.
- For 20 computers, the last contact with WSUS was on 26 November 2026, the last day of the last course.
- For the other 4, the last contact was today. A trainer uses them every day.
- The room is locked, and the main power switch is off between courses.
- The next course starts on Monday 8 February.
- **Not confirmed:** whether the 20 computers are healthy. **Next evidence:** switch them on and read the state of each.

### Decision

Do not change the method. A computer without power gets no update from WSUS, from Autopatch or from any other tool. The colleague saw a real gap and named the wrong cause. The four computers that are in use are up to date with the same method, and this shows that the method works.

The gap is question six: nobody hears about a computer that is off.

### Action

The Endpoint team and the training office agree on an update day: the last working day before each course, the 24 computers are switched on at 08:00 and stay on until they are ready. The first is Friday 5 February. The team also sets a warning for each workstation that has not reported for 14 days. The number 14 is the bank's choice.

### Check

On 5 February at 16:00, a list read from all 24 computers shows the January update as the running version, and a last start after the installation. If one computer fails, it is taken out of the room before the course begins.

## Knowledge check

1. A company says: "Our Autopatch report shows 99 per cent. So the company is patched." Name two groups of things that this report cannot see.

Answer: Servers, because Autopatch is for Windows 10 and 11, and every computer that is not managed by the service. A third good answer is software from other makers, such as Java or a PDF reader.

2. Your manager reads that WSUS is deprecated and wants to switch it off this month. What do you tell him?

Answer: Deprecated means no new features. It is still supported in today's versions of Windows Server. A replacement needs a plan: which groups move, to which method, and by which date. Switching it off without a replacement leaves the computers without any method.

3. A Windows Server 2025 host with hotpatching received this month's update on Wednesday. It was last started seven weeks ago. Is this a problem?

Answer: Not by itself. A hotpatch takes effect without a restart, so an old start time is normal. Check that this month's update really was a hotpatch and not a baseline, and read the running version on the host.

## Key terms

- **Agent** — A small program that is installed on a host and reports to a central console.
- **Baseline update** — For hotpatching: a full monthly update with a restart, on which the next hotpatches are built.
- **Client** — In this lesson, a computer that a person works on, in contrast to a server.
- **Deadline** — In an update rule: the number of days after which the update is installed even if the user wants to wait.
- **Deferral** — In an update rule: the number of days to wait after a release before the update is offered.
- **Deprecated** — Still supported, but without new features, and planned to disappear in a later version.
- **Hotpatching** — Changing the code of running programs in memory, so that a security update is in use without a restart.
- **Update method** — The tool, the settings and the people that bring an update from its maker to the running computer.
- **WSUS** — Windows Server Update Services: a role of Windows Server that offers approved Microsoft updates to the computers of a network.

## Summary

- Compare methods with six questions: reach, products, approval, restart, report, and what happens to a computer that is off, lost or full.
- Client policies, Intune and Autopatch are for Windows 10 and 11. Servers need another way.
- WSUS is deprecated and still supported. Make a plan with a date.
- Hotpatching means fewer restarts, not none. It also changes what the last start time tells you.
- Choose for each group, give each computer exactly one method for Windows, and look for computers with none.
- **At work this week:** take the full list of your computers and cross out those that belong to an update method. Write down the first five that remain.

## References

- *Windows Server Update Services (WSUS) overview*, Microsoft: https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus
- *Features removed or no longer developed in Windows Server*, Microsoft: https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server
- *What is Windows Autopatch?*, Microsoft: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview
- *Hotpatch for Windows Server*, Microsoft: https://learn.microsoft.com/en-us/windows-server/get-started/hotpatch
- *Windows Server release information*, Microsoft: https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info
