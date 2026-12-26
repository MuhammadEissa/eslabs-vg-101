# S07-L04 — When "Installed" is not true

## Overview

A report says 94 per cent, and the scanner disagrees. In this lesson you learn to take such a number apart: what it counted, what it left out, and what really happened on each computer. Then you find the cause of a failed installation before you press "install" again.

## Learning objectives

- **VG101-S07-O4** Diagnose failed and falsely reported installs

## 1. Forty-five of forty-eight

Harbour College is a fictional college with 60 Windows servers. On Friday the patch console prints: "Installed: 45 of 48, 94 per cent." The head of IT is pleased and wants to send it to the college board.

You ask for one hour. A colleague signs in to all 60 servers and reads which update each one really runs. This is the result:

| Group on the console | Servers | Run the new update | Run the old one | Could not be read |
|---|---|---|---|---|
| Installed | 45 | 38 | 6 | 1 |
| Failed | 3 | 1 | 2 | 0 |
| No contact for three weeks | 5 | 2 | 3 | 0 |
| Not on the console at all | 7 | 0 | 7 | 0 |
| **Together** | **60** | **41** | **18** | **1** |

What do you tell the head of IT? Work out two numbers first: the share that surely runs the update, and the highest share that is possible.

41 of 60 is 68.3 per cent. If the one unread server is also good, it is 42 of 60, or 70 per cent. So the honest sentence is: "Between 68 and 70 per cent of our servers run the update. We know which 18 do not."

Notice three things in the table.

- The arithmetic of the console is right. 45 divided by 48 is 94 per cent. The number is a true answer to a small question.
- Twelve servers are missing from the 48. Nobody hid them. The console counts only what speaks to it.
- The console is wrong in *both* directions. One "failed" server and two silent ones run the new update. So "a bit too optimistic" is not a diagnosis. You must look at each group.

The rest of this lesson is about the two parts of this work: taking the number apart, and finding the cause behind each line.

## 2. Take a percentage apart

A percentage is a small fraction that has lost its two numbers. The number above the line is what was counted as good. The number below the line is what was counted at all; it is called the **denominator**. Ask for both, and then ask three questions.

**Who is in the denominator?** All the servers of the college, or those on the console, or those that answered this week? Each choice can be useful. But the sentence must say it. "94 per cent of the servers that contacted the console in the last three weeks" is honest. "94 per cent of our servers" is not.

**What makes a server count as good?** In many consoles it is the **exit code**, the number with which the installation program ends. On Windows, 0 means success. The code 3010 also belongs to success: Microsoft's text says that a restart is required to complete the installation, and then "This message indicates success". So a console that follows this text writes "Installed" for a server that still runs the old update.

**What happens to a server that says nothing?** Some tools keep its last state for months. Some drop it after some days, and the percentage *rises* because a sick server has left. This is the strangest effect of all: the worse the contact, the better the number.

### Three states in place of two

"Patched" and "not patched" are not enough for an honest table. Use three states:

- **Proved:** evidence read on the server shows that the update is in use.
- **Missing:** a fact shows that it is not in use.
- **Unknown:** no fact decides.

Only the first state goes above the line. All three go below it. And the unknown ones give you the second number: the highest share that is possible. Two numbers with a small distance are better than one number that hides a gap. If the distance is large, your first task is not patching. It is reading.

Who decides what the denominator is? The inventory, and never the tool. Take the list of all servers and put the tool's list beside it. What is in the first list and not in the second is your blind spot. What is only in the second list is a surprise for the inventory.

## 3. What really happened?

For one server, you need four facts: what the tool says, when the installation ended, when the server last started, and which update is running. Read together, they tell the story.

| Tool says | Last start | Runs | What happened |
|---|---|---|---|
| Installed | After the installation | New | It worked |
| Installed | **Before** the installation | Old | Nobody restarted it. The update waits |
| Installed | **After** the installation | **Old** | The update did not survive the restart |
| Failed | Before the attempt | Old | The installation did not take place |
| Failed | After the attempt | New | Somebody repaired it later, and the console does not know |
| Nothing for weeks | – | Any | The agent has stopped. Only the server can tell you |

The second and the third line need different work, and both look the same on the console. For the second, one restart in the next window is enough. For the third, a restart was already tried, and it did not help.

### The update that goes back

The third line surprises many people. Windows completes some of the work during the restart. If a step fails there, Windows removes the changes and starts with the old version. This is called a **rollback at restart**. From outside, the server looks healthy. It was restarted, it answers, and the console has its code 3010 from before the restart. Nobody looks again.

You recognise it by the order of the times *and* the old version together. One of them alone does not decide. That is why the bank's evidence for Windows always has both parts.

One exception, from Lesson S07-L01: if the update was a hotpatch, a start *before* the installation is normal. Then the running version decides alone.

### Look for what the servers have in common

If six servers have the same story, do not write six stories. Ask what these six share and the good ones do not. Do not guess. Put the six rows under each other and compare them column by column with six good ones.

Sometimes the common point lies in the past, on the day on which the servers were made. A **template**, also called an image, is a prepared copy of a server from which new servers are made. A fault in the template is copied to each of them, and next month's servers will have it too.

Be careful with the word "because". "All six stand in the same building" is a fact. "The building has a network problem" is an idea. Test it: are there other servers in this building that worked? If yes, the building alone does not explain it. Go on with the next column.

## 4. Why did it fail?

Now to the servers with "Failed", and to those where the update went back. The first rule: **do not press "install" again before you have read the reason.** The same conditions give the same result, and you lose a window.

### Begin with the code

An error code is the shortest message that you get. Look it up on the maker's page, and not in a forum. Here are some that you will meet often. The words in quotation marks are Microsoft's.

| Code | Meaning | What to do first |
|---|---|---|
| 0 | Success | Check that it is in use |
| 3010 | "A restart is required to complete the install" | Restart in the window |
| 1641 | "The installer has initiated a restart" | Look at the server after the restart |
| 112, also seen as 0x80070070 | "There is not enough space on the disk" | Make space, find out what filled it |
| 1618 | "Another installation is already in progress" | Find the other one; wait until it has ended |
| 0x800f0922 | A step of the installation failed | Read the log, see below |

Not all these codes come from the same place. 1618, 1641 and 3010 belong to the Windows Installer, the part of Windows that installs programs. 112 belongs to Windows itself. One console passes the code on, and another prints a code of its own. So note which program gave you the code. The invented console of this session's lab passes on each code as it receives it.

The same problem can also have two codes. 0x80070070 is the code 112 in another form: 70 in this way of writing numbers (hexadecimal) is 112 in ours. When you search, search for both.

The code tells you *what* failed. It does not always tell you *why*. A full disk is a good example. The easy repair is to delete something. But if a log file fills this disk every month, you will delete something every month. Ask what filled the disk, since when, and who can change it.

### Then the log

Windows writes a record of its update work into the file `C:\Windows\Logs\CBS\CBS.log`. CBS is the part of Windows that installs its components. The file is long. Do not read it from the top. Go to the time at which the installation or the restart took place, and look for the words `error` or `rollback`. In one of its articles, Microsoft shows this line from a server whose update went back:

```text
A rollback transaction will be created. [HRESULT = 0x800f0922 - CBS_E_INSTALLERS_FAILED]
```

`HRESULT` is the name that Windows uses for a result code of this form. Two things are useful in the line: the word "rollback", which confirms your story, and the code, which you can look up. The lines *before* it often name the step that failed.

### Four common causes, and a check for each

1. **No space.** Read the free space on drive C:. How much is enough? The maker's notes for the update may say it. The bank uses its own limit of 20 GB before every update.
2. **Something is still waiting.** An earlier update needs a restart, or another installation is running. Restart in a window, then try again once.
3. **The component files are damaged.** Windows keeps a store of its own files. If a file there is damaged, updates may fail again and again.
4. **Something interferes.** A protection program, a driver, a setting that is not standard. The maker's page of known problems is the first place to look, because others may have reported it.

For the third cause, Microsoft describes a check and a repair. The first two commands look and repair nothing:

```text
DISM /Online /Cleanup-Image /ScanHealth
DISM /Online /Cleanup-Image /CheckHealth
```

They do different work, so keep the order. `/ScanHealth` searches the store for damage, and this takes several minutes. `/CheckHealth` does not search. It only tells you whether damage has already been detected. Used alone, it can say that all is well although nobody has looked. The answer is healthy, repairable or not repairable. If the store is repairable, the next two commands repair it. **They change the system. Use them first on a test server, and on others only in an approved window with a backup.** The first may take a long time, and it normally fetches files from Windows Update. A server without internet needs a source of files that you prepare.

```text
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

Do not run repair commands "just in case" on 40 servers. They cost time in the window, and they destroy traces that you need for the cause.

### Some tools show only a part

`Get-HotFix` in PowerShell lists installed updates, and many people use it as a proof. Microsoft says what it leaves out: updates that came with another kind of installer, or that were downloaded from the update website. So an update that is missing in this list may still be there. And an update that is in the list is installed, but perhaps not in use. Session 04 showed you where to read the running version.

## 5. Repair one, then the others

You know the groups and their causes. The order of the repair is nearly always the same.

1. **Start with the cheap ones.** Servers that only need a restart are finished with one short interruption. They often make up the largest part of the gap.
2. **Make the console complete again.** Repair the agents and add the servers that it never saw. Otherwise next month's number is wrong again. But a repaired agent is not a patched server. It is only the way to it.
3. **Test the hard ones on one server.** Take a test server or the least important one of the group. Find the cause, repair it, try once more, and look after the restart. Only when this one is good do you go to the others.
4. **Read the unknown ones.** Repair the login, or ask the owner for the evidence.

How do you know that you have found the *cause*, and not only made the problem go away? Use two questions. If I remove this cause, does the update work? And if the same thing returns next month, does somebody notice before the window? A repaired server without the second answer comes back.

Write for each group one line with the owner, the work, the date and the proof. This is the smallest useful plan. Lesson S07-L05 adds the part that protects you when the repair itself goes wrong.

### Tell the bad news well

You will have to say that 94 is really 68. Do this without blame. The person who printed the report used the tool as it was made. Three sentences are enough:

- *What we know:* "41 of our 60 servers run the update. For one we do not know."
- *Why the number was different:* "The console counts installations, not restarts, and it did not see 12 servers."
- *What happens now:* "Eighteen servers have an owner and a date. The report will count all 60 from next month."

And be ready for the next question: "Was last month's number also wrong?" It probably was. Say so.

## Case

In the other lessons of this session, a worked example shows how somebody else decides. Here a Case takes its place: you decide first, and then you compare your answers with ours.

Al Noor Health is a fictional hospital group in Abu Dhabi. Its tool AnhDeploy installs updates. On Monday 18 January 2027, Maha Idris, the IT operations manager, reads this line about eight servers after the Sunday window: "4 of 6 successful, 67 per cent." She asks you what is true. This was read from the servers on Monday at 09:00. All times are local.

| Server | AnhDeploy says | Installation ended | Last start | Runs the update of |
|---|---|---|---|---|
| anh-file-01 | Installed | Sun 17 Jan, 23:20 | Sun 17 Jan, 23:31 | January |
| anh-file-02 | Installed | Sun 17 Jan, 23:22 | Sun 17 Jan, 23:40 | December |
| anh-file-03 | Installed | Sun 17 Jan, 23:35 | Sun 13 Dec, 23:50 | December |
| anh-file-04 | Failed, code 112 | Sun 17 Jan, 23:15 | Sun 13 Dec, 23:55 | December |
| anh-file-05 | No contact since 3 January | – | Sun 13 Dec, 23:48 | December |
| anh-bkp-01 | Installed | Sun 17 Jan, 23:41 | No login possible | No login possible |
| anh-bkp-02 | Failed, code 1618 | Sun 17 Jan, 23:18 | Mon 18 Jan, 07:50 | January |
| anh-bkp-03 | Not in the tool | – | Sun 15 Nov, 23:30 | November |

1. How were the 4 and the 6 made? What is the true position of the eight servers, with the lowest and the highest share?
2. Give each server that is not proved one line: what happened, and the next step.
3. For which server is "install again" the *worst* next step, and why?
4. AnhDeploy says that anh-bkp-02 has failed. What do you ask, and why is it not enough to be happy?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The numbers.** AnhDeploy counts the servers that had contact and an attempt: files 01 to 04 and backups 01 and 02, so 6. Four of them have the word "Installed". The true position: two are proved (anh-file-01 and anh-bkp-02), five are missing (anh-file-02 to 05 and anh-bkp-03), and one is unknown (anh-bkp-01). The lowest share is 2 of 8, or 25 per cent. The highest is 3 of 8, or 37.5 per cent.

**2. One line each.**

| Server | What happened | Next step |
|---|---|---|
| anh-file-02 | It was restarted after the installation and still runs December: the update went back | Read the log at the time of the restart, find the cause, then try one more time |
| anh-file-03 | Not restarted since December | Restart in the next window |
| anh-file-04 | Not enough space | Find what fills the disk, make space, install |
| anh-file-05 | The agent has been silent since 3 January | Repair the agent, install in the window, look for others that are silent |
| anh-bkp-01 | Unknown: no login | Repair the login today and read it. Do not count it as good |
| anh-bkp-03 | The tool does not know this server, and it is two updates behind | Add it to the tool, install; the January update holds the earlier ones. Compare the tool's list with the full server list |

**3. Install again.** The worst is anh-file-02. The installation worked and the restart did not keep it. Without the cause, the same will happen, and the service is interrupted once more. For anh-file-04 it is also useless until there is space, but there it fails before anything changes.

**4. The happy failure.** Somebody probably installed the update by hand on Monday morning. Ask who did it, whether it was agreed, and what the other installation was that caused the code 1618. If it was a program that updates itself every Sunday at 23:15, it will meet the window again next month.

## Knowledge check

1. A console reports 90 of 90 servers "Installed". The inventory has 104 servers. Which number do you give your manager today?

Answer: No percentage yet. You can say that the console reports 90 installations, that 14 servers are not on the console, and that the running version has not been read. The denominator is 104. The share that is proved comes only from evidence that was read on the servers.

2. A server says "Installed" on the console. It started two hours after the installation, and it still runs last month's update. A colleague wants to restart it again. What do you say?

Answer: It was already restarted after the installation, and the update did not stay. A second restart will probably not help. Something went wrong during the first one, and the log of that minute can show what. One test server is the right place to try the repair.

3. After you repair the agents on ten silent servers, the percentage in the report falls. What is a good explanation?

Answer: The ten servers were not counted before. Now they are, and most of them still have the old update. The work did not get worse. The report became more complete.

## Key terms

- **Denominator** — The number under the line of a division; it says what the 100 per cent are.
- **Exit code** — The number that a program gives back when it ends; zero usually means that it finished without an error.
- **Missing** — In this session: a fact shows that the update is not in use on the server.
- **Proved** — In this session: evidence read on the server shows that the update is in use.
- **Rollback at restart** — Windows removes an update during the restart because a step failed, and starts with the old version.
- **Template** — A prepared copy of a server from which new servers are made; also called an image.
- **Unknown** — In this session: no fact decides whether the update is in use.

## Summary

- Ask every percentage for its two numbers. The inventory gives the denominator, and never the tool.
- Use three states: proved, missing and unknown. Give the lowest and the highest share.
- Tool status, installation time, last start and running version together tell the story. The third pattern, "restarted and still old", means that the update went back.
- Read the code and the log before you install again. Repair one server, then the others.
- **At work this week:** take the last patch report that you received and find its denominator. Is it the same as the number of servers in your inventory?

## References

- *Error codes* (Windows Installer), Microsoft: https://learn.microsoft.com/en-us/windows/win32/msi/error-codes
- *System error codes (0-499)*, Microsoft: https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes--0-499-
- *Fix Windows Update errors by using the DISM or System Update Readiness tool*, Microsoft: https://learn.microsoft.com/en-us/troubleshoot/windows-server/installing-updates-features-roles/fix-windows-update-errors
- *Error 0x800f0922 when installing Windows updates*, Microsoft: https://learn.microsoft.com/en-us/troubleshoot/windows-server/installing-updates-features-roles/error-0x800f0922-installing-windows-updates
- *Get-HotFix*, Microsoft: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-hotfix
