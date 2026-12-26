# S06-L04 — The way back, and the message before

## Overview

Every change can fail. What matters then was decided days before: how to return, until when, and who may say it. In this lesson you plan the way back with a clock. You also write the short message that people need before their service goes away.

## Learning objectives

- **VG101-S06-O4** Prepare rollback and communicate downtime

## 1. Five minutes to three

It is Sunday 6 December 2026, 02:55. The window for the payments servers is open from 00:00 to 04:00. GMB-PAY03 received the November update and restarted. Since 02:20 the payments service has not started, and customers cannot pay.

Two people are on the call. The engineer says: "I have an idea. Give me ten more minutes." He said the same at 02:35 and at 02:45. The service owner says nothing, because nobody has asked her a question.

These are the facts of the plan:

- The service owner agreed to an interruption of at most **60 minutes**.
- Before the change, the team saved the state of the server. To return to it takes **20 minutes**.
- The bank has a rule for every window: if a host is not healthy **45 minutes** before the window closes, the way back starts.

Do they wait for the next idea, or do they go back? Until what time may they still wait? Write down a time before you read on.

There are **two clocks**, and most people see only one.

- **The clock of the window.** It closes at 04:00. 45 minutes before is 03:15.
- **The clock of the service.** It stopped at 02:20, and 60 minutes later is 03:20. The way back needs 20 minutes, so it must start at **03:00**.

The earlier time counts: 03:00. The engineer has five minutes and not ten. At 02:55 the right sentence is: "If it does not run at three, we go back." The service owner knows this too, because the plan says so. Then nobody has to be brave at night.

## 2. Five ways back

A **rollback** is the prepared steps that return a system to its earlier working state if a change fails. "Prepared" is the important word. Without preparation, it is only a hope. There are five common methods.

| Method | Good for | Be careful |
|---|---|---|
| Uninstall the update | Windows servers and workstations | Slow on some servers. Needs another restart. Not every update can be removed |
| Return to a snapshot | Virtual servers without changing data | Everything written after the snapshot is lost |
| Load the previous version | Network devices, single programs | You need the old file **and** the saved settings, in a place that you can reach |
| Use the other server | Pairs and groups | The other one must still be unchanged and healthy |
| Restore the backup | When nothing else works | Takes the longest. Loses all work since the backup |

A **snapshot** is a saved state of a whole server, to which it can return if a change goes wrong. It is fast and comfortable, so people use it everywhere. Two groups at the bank do not get one.

The first group is the **databases**. New data arrives all the time. If a database returns to the state of 01:00, every booking after 01:00 is gone. For these servers the bank removes the update and keeps the data.

The second is the **domain controllers**, the servers that check the sign-ins of all staff. Several of them hold the same information and exchange changes all day. If one suddenly returns to yesterday, its information no longer fits the others. Microsoft writes: "Don't take or use snapshots of virtual DCs." The bank takes a broken domain controller out of use and builds a new one. The others answer in the meantime.

### Pause is not a way back

Many tools have a button with the name "Pause". It stops the update from reaching *more* computers. It does nothing for those that already have it. Microsoft says this about its own update service: "Devices that already installed the update aren't rolled back."

Take a group of 200 laptops. Seventy have the update, and it breaks the camera. Somebody presses "Pause". Now 130 laptops are protected from the problem, and 70 still have it. For the 70, somebody needs a second plan.

### The maker may help

For ordinary errors in Windows updates, Microsoft sometimes publishes a setting that switches off one faulty change and leaves the rest of the update in place. It calls this Known Issue Rollback. When you have a problem after an update, look at the maker's page for the update first. Others may have the same problem, and an answer may already be there. Session 07 shows the tools.

## 3. Prepare before the window

The bank asks for five things before a window opens.

1. **A good backup.** On the day of the change, the backup of these servers starts three hours before the window and must finish well before it opens. *No good backup, no change.* This is true even when nobody plans to use it.
2. **A way back that fits this host,** with its measured time. "About half an hour" is a guess. Somebody must have done it once with a clock.
3. **A sign that starts it.** Not "if there are problems", but: "the payment test fails twice".
4. **A person who decides.** One name for this night, and a deputy.
5. **The last moment at which it can start.** The bank calls this the **point of no return**. After it, a way back can no longer finish inside the window.

The fixed 45 minutes are the bank's choice, because one number is easy to remember at night. If the way back of a group takes longer than 45 minutes, the team must write an earlier time into its plan. And you saw the second clock: a short tolerable interruption can bring the last moment forward.

### A way back that nobody has tried

Teams often discover three surprises on the worst night of the year. The old version is no longer on the server, because somebody cleaned the disk. The saved settings can only be opened with a password that one person knows, and he is on a plane. Or the way back itself needs a restart, which takes 15 minutes on this old machine. Each of these costs minutes when you have none. Each is found in one quiet practice.

## 4. Go, stop or roll back

After a group has the update, somebody must decide what happens next. There are three words, and they answer different questions:

- **Go:** the next group gets the update on its planned date.
- **Stop:** the next group does not get it for now. The hosts that have it keep it.
- **Roll back:** the update is removed from hosts that have it.

"Stop" is about hosts that do **not** have the update yet. "Roll back" is about hosts that do. So you may need both, and you may roll back only some of them. Rolling back is not free: on each of these hosts, the flaw is open again. The finding is open, and the due date is the same as before.

Before you decide, ask three questions.

**Is it the update?** Two things that happen in the same night are not always cause and effect. Look for a pattern. Do the computers with the problem have something in common? Do computers of the same kind *without* the update have the problem too? The best evidence comes from one careful trial: remove the update from one computer, change nothing else, and look. If the problem disappears, you know much more.

**Whom does it hurt, and how much?** One slow report is different from customers who cannot pay. Ask the service owner, not the server.

**What is the smallest action that helps?** If a problem touches one kind of computer, act on this kind.

### An example with laptops

An update went to 200 laptops in January. Nine people report that their video calls have no picture. The support team finds that all nine have the same camera model. The software list shows 31 laptops of this model: 11 have the update, and 20 do not have it yet.

The first proposal is to remove the update from all laptops that have it. The better answer looks at three groups:

| Group | Action | Reason |
|---|---|---|
| 11 laptops with this camera and the update | Remove the update from one, and look. If the picture returns, remove it from the others, or give them another camera | The harm is here |
| 20 laptops with this camera, no update yet | Wait | They would get the same problem |
| All other laptops | Continue | There is no evidence of harm, and waiting keeps the flaw open |

Two of the 11 have not complained. They may not have had a call yet. **Silence is not evidence.**

The example has no company rule about groups. At the bank, "continue" would need the written decision from Lesson S06-L03, because the bank's gate counts the whole ring.

The people without the update need something as well: a date, an owner and, if the due date comes too close, an approved exception. Otherwise they are forgotten.

## 5. The message before

A **downtime notice** is the short message that tells people, before a change, what will stop, when and for how long. Many such messages are written by technicians for technicians. Here is one, sent to 900 people:

> Dear all, please be informed that the monthly cumulative update will be deployed to GMB-APP09 during the maintenance window. Downtime is expected. We apologise for any inconvenience. IT

What does a person in the Dubai office learn from this? Nothing. She does not know what GMB-APP09 is. She does not know when the window is. She cannot see whether this concerns her. Compare:

> **Travel booking: not available on Wednesday 3 February, 01:05 to 03:05**
>
> You cannot book or change business trips during these two hours. Bookings that you have already made are safe.
>
> **What to do:** save open bookings before Tuesday, 18:00. Unsaved bookings will be lost.
>
> **If you must travel that night:** telephone the travel desk. The number is on the back of your staff card.
>
> **If it does not work after 03:05:** contact the IT Service Desk.
>
> We are installing a security update. We will write to you again if anything changes.

The second notice has seven parts: **what** stops, **when** with day and time, **how long**, **what still works**, **what you must do**, **what to do if you cannot wait**, and **whom to ask**. The reason comes last, in one sentence. Do not explain the flaw. Nobody outside needs to know which weakness is open in your system until Wednesday.

Three small habits help:

- **Say the time that you promise, and not the time that you hope.** If the work takes 40 minutes and may take 120, write 120. People forgive an early end.
- **Write to the right people.** The service owner agrees to the downtime. The users get the notice. The IT Service Desk gets both, one day before, because the telephone rings there.
- **Write a second message at the end.** "The travel booking works again" is one line. If you had to go back, say this too, and say if there will be a new date.

At the bank, the service owners and the IT Service Desk get all dates of an ordinary run on Patch Tuesday or on the next working day. In a fast run, they get one notice for all groups on the day of the approval.

## Case

Al Noor Health is a fictional hospital group in Abu Dhabi. It is not the bank, and the bank's rules do not apply there. Maha Idris, the IT operations manager, has a weekly window for servers from Sunday 23:00 to Monday 03:00.

On Sunday 7 February 2027, the server anh-clin-03 gets an update. It holds the medicine list that the nurses of six wards see on their screens. The ward managers agreed to an interruption of at most **30 minutes**. In this time the nurses use a printed list, made at 23:00. The team saved the state of the server at 23:40. To return to it takes **15 minutes**.

The medicine list went away at 00:20, with the restart. It is now 00:40. It has not come back. The engineer thinks that he can repair it by 01:15.

On Thursday, this notice went to all staff:

> Server anh-clin-03 will be patched on Sunday during the weekly window (AW-01). Short interruptions are possible. IT Operations

1. At what time should the way back have started, at the latest? What do you do now, at 00:40?
2. What will be lost when the server returns to the state of 23:40, and how do you deal with it?
3. Write a better notice for the nurses, in at most 80 words.
4. The way back works. It is Monday morning. Name two things that must still be done.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The clock.** The interruption started at 00:20 and may last until 00:50. The way back needs 15 minutes, so it should have started at **00:35** at the latest. This moment has passed. Start the way back now. The list returns at about 00:55, five minutes late. Tell the wards at once, and do not wait for 00:50. The engineer's idea would end at 01:15, if it works. Nobody needs to know tonight why it failed.

**2. The lost entries.** Everything that somebody wrote into the list between 23:40 and 00:20 is gone. For medicines this is dangerous, because a dose can be given twice. So somebody asks the six wards which entries they made in these 40 minutes, and they enter them again from paper. A better plan would save the state shortly before the update, or stop entries from this moment on.

**3. A notice.** For example:

> **Medicine list: not available on Monday 8 February, 00:15 to 00:45**
>
> You cannot open or change the medicine list on your screen during this time. Use the printed list. Your ward gets it at 23:00 on Sunday.
>
> **Please** write every dose on paper, and enter it after 00:45.
>
> **If the list is not back at 00:45:** continue on paper and call the IT night desk.
>
> All other programs work.

It names the thing that nurses know, the medicine list, and not the server. It gives a real date: the night "Sunday" is already Monday.

**4. Monday morning.** Several answers are good. The flaw is open again on this server, so the finding stays open and needs a new date. The cause must be found on a test system before the next Sunday. The ward managers must hear what happened, and that a second attempt will come. And the plan needs the missing line: the time at which the way back starts.

## Knowledge check

1. A window closes at 04:00. A service may be away for 90 minutes and stopped at 01:30. The way back takes 50 minutes. The company's rule says that the way back starts at the latest 45 minutes before the window closes. What is the real last moment?

Answer: 02:10. The service must be back at 03:00, and the way back needs 50 minutes. The clock of the window is later: with a way back of 50 minutes it gives 03:10, and the fixed rule of 45 minutes would give 03:15, which is already too late for this server.

2. "We pressed Pause ten minutes after the first complaint, so the problem is solved." What is missing?

Answer: The computers that already have the update still have the problem. Count them, decide whether to remove the update there, and give the waiting computers an owner and a new date.

3. Why should the notice to users not say which flaw is being closed?

Answer: They cannot do anything with it, and until the change is finished it tells a stranger where the system is weak. The approver needs this information. It belongs in the change request.

## Key terms

- **Downtime notice** — The short message that tells people, before a change, what will stop, when, for how long and what they should do.
- **Known Issue Rollback** — Microsoft's method for switching off one faulty change of a Windows update while the rest of the update stays.
- **Point of no return** — The last moment at which a way back can start and still finish inside the window.
- **Rollback** — The prepared steps that return a system to its earlier working state if a change fails.
- **Snapshot** — A saved state of a whole server, to which it can return if a change goes wrong.

## Summary

- Two clocks run in every change: the window and the service. The earlier one decides when you go back.
- Choose the way back for the host. Databases and domain controllers do not go back to a snapshot.
- Stop protects the hosts without the update. Rollback helps the hosts that have it, and it opens the flaw again.
- A good notice says what stops, when, for how long and what to do, in the words of the reader.
- **At work this week:** read the last downtime notice that you received. Which of the seven parts is missing?

## References

- *Virtualizing domain controllers with Hyper-V*, Microsoft Learn: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/virtualized-domain-controllers-hyper-v
- *Windows quality updates and .NET Framework updates*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview
- *Use Group Policy to deploy a Known Issue Rollback*, Microsoft Learn: https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/use-group-policy-to-deploy-known-issue-rollback
- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4: https://csrc.nist.gov/pubs/sp/800/40/r4/final
