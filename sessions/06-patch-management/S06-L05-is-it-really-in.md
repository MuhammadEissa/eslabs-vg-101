# S06-L05 — Is it really in?

## Overview

A tool reports "Installed", and everybody wants to go home. But an installed patch protects nobody until it is in use. In this lesson you learn to separate four states that look the same in a report, and to close a finding only with evidence from the host.

## Learning objectives

- **VG101-S06-O5** Verify installation, restart and closure by rescan

## 1. One number for the CISO

It is Monday 18 January 2027, 08:30. The CISO has a meeting at 09:00. She wants one number: how much of ring W1 is finished? W1 is the group of 185 workstations whose last day was Friday.

You have a report from the update console and a list that was read from the computers this morning.

| Fact | Workstations |
|---|---|
| In the ring | 185 |
| Console says "Installed" | 181 |
| The new version of Windows is really on the disk | 178 |
| Of these, not restarted since the installation | 9 |

A colleague has already written the message: "181 of 185, 98 per cent. Finished." It takes ten seconds to send. It is also wrong.

Do the sums yourself. How many of the 185 are protected this morning? Would the ring pass a gate of 95 per cent?

178 have the new version. Nine of them still run the old one, because Windows changes these files only at a restart. These nine were switched off on Friday evening, so the forced restart did not reach them. They installed the update this morning. So **169** are protected: 169 of 185 is **91.4 per cent**. The gate needs 176. The ring is seven computers short.

The CISO does not get bad news from this. She gets a sentence that she can use: "169 of 185 are protected. Nine need only a restart, and we will ask these people today."

Has the ring missed the gate? Not yet. Half past eight is only a first look. The check of this ring is planned for 16:30 today, and the figure of the check decides. All nine users restart in time. At 16:30 the figure is 178 of 185, **96.2 per cent**. No major incident is open, the ring passes, and the next group can go on Tuesday. The wrong message, "98 per cent, finished", would have hidden the nine, and at 16:30 the ring would still be short.

## 2. Four states that look the same

Every update passes through four states on a host. Reports often use one word for all of them.

| State | What is true | What is not yet true |
|---|---|---|
| Sent | The tool offered the update to the host | Nothing has changed on the host |
| Installed | New files are on the disk | The old program may still run |
| In use | The host really works with the new version | Nobody has checked the flaw |
| Verified | A check from the host shows that the flaw is gone | – |

Why does "installed" not mean "in use"? When a program starts, the computer copies it from the disk into its memory, and works with the copy. An update changes the file on the disk. The copy in memory stays as it was. The makers of the Debian tool *checkrestart* say it clearly: files that processes used before the upgrade "will remain in memory until the process is restarted". A **process** is a program that is running now.

Think of a new edition of a price list. It is on the shelf since this morning. The salesman still has the old one in his hand. Until he puts it down, customers pay the old price.

### What must start again?

It depends on what was changed.

| What was updated | What must start again |
|---|---|
| Windows monthly update | Normally the whole host |
| Kernel, the central part of Linux | The whole host |
| A library, which is a collection of functions that several programs share | Every running program that uses it, or the whole host |
| One single program | That program |
| Firmware of a network device | The device |

The middle line causes the most mistakes. One library can be used by ten programs. The team restarts the web server, tests the website and is happy. The other nine still use the old library.

Restarting the whole host is the simple answer, because then everything is new. But it is not always *needed*. If a single program was updated and started again, the host may have been running for six months, and all is well. So the question is not "was the host restarted?" The question is: **does anything still use the old version?**

There are methods that change a running system without a restart, for some updates. Session 07 explains them.

## 3. Evidence from the host

Where does the word "Installed" in a console come from? In many tools, from the **exit code**: the number that an installer gives back when it ends. Zero usually means: "I finished without an error." This is the installer's opinion about its own work. It does not know what happens afterwards.

The bank accepts four kinds of information, but not for the same purpose:

| Information | Good for | Not enough because |
|---|---|---|
| Console status, exit code | Seeing quickly where to look | It says nothing about the version that runs |
| Closed ticket | Knowing that somebody has worked | A person clicked a button |
| Letter from a supplier | Asking the next question | It is a claim without a date or a list of hosts |
| A dated reading from the host itself | **Closing a finding** | – |

The last kind has a name at the bank: **equal evidence**. It counts as much as a new scan. It must be read from the host after the restart, and it must show **two** things.

| System | The fixed version is there | It is in use |
|---|---|---|
| Windows | The full build number is the one in the maker's notes, or higher | The last start of the host is later than the installation |
| Linux | The package release is the one in the distribution's notice, or higher | The running kernel is the installed one, and no process uses old files |
| Another program | The version of the program file is right, and no second old copy exists | The program was started after the installation |
| Network device | The status page of the device shows the version | The status page shows this version as active |

For Linux, there are ready tools for the second column. On Red Hat systems, `needs-restarting` lists processes that started before their files were updated. With the option `-r` it answers one question only: must the host restart? On Debian and Ubuntu, `checkrestart` does similar work.

A Linux package keeps the main number of its version when a repair is taken over from a newer one. So compare the full package release with the distribution's notice, and not with the number on the program's website.

### What good evidence looks like

Evidence can be short. This is the record of one Linux server, written by the engineer on the Monday after the change. The text is an example and not the output of a tool.

```text
Host:             cbs-03
Read from host:   2026-11-09 08:42 GST, by K. Aziz
Update:           shared encryption library, change CHG-2026-0381
There:            package release on the host equals the one in the notice
In use:           list of processes with old files is empty
                  core banking service started 2026-11-08 00:51 GST
Installed at:     2026-11-08 00:44 GST
Result:           in use
```

Another person can check every line. Compare it with "patched, OK, Khalid". Both took a minute to write. Only the first one helps in six months, when an auditor asks.

And look at what is *not* in the record: the last start of the host. Nobody restarted it, and nobody had to. The service started seven minutes after the installation, and no process holds an old file.

### Two dates and one trap

For Windows, the second column needs two times: the installation and the last start. The last start must be the *later* one. That sounds simple. The trap is time zones. If the console writes 21:40 UTC and the server says 01:15 GST on the next day, which is later? In UTC the server's time is 21:15. The server started **before** the installation. Convert both times to one zone before you compare them.

## 4. The rescan

A **rescan** is a new scan after a change that looks again for the same flaw. It is the strongest check, because it asks the same question as the first scan, in the same way. The bank scans only the hosts of the ring, and only for the findings that the change should close. This is quick enough for the next morning.

A finding disappears from the list, and people say: "The scan is clean." Be careful. A finding can disappear for a good reason and for four bad ones:

1. **The flaw is gone.** This is the good reason.
2. **The scanner could not sign in.** It saw the host only from outside, and an outside look does not find a missing Windows update.
3. **The host was off.** Some tools then show nothing, and "nothing" looks like "nothing found".
4. **You are looking at the old result.** The host was scanned before the change.
5. **The scan was not told to look for it.** The test for this flaw was not in the list.

So a missing finding is evidence only if three facts are true: the scan ran **after** the change, it **reached** the host and **signed in**, and it **looked** for this flaw. All three are in the scan report.

The opposite also happens. The host is repaired, and the scanner still reports the flaw. Then the team that did the work gets angry, and often it is right. Look at the evidence of the scanner. Does it name a file in an old folder? Then a second copy of the program is there, and the scanner is right. Does it only compare a version number on Linux? Then read the distribution's notice. Session 04 gave you the tools for this discussion.

### When should you scan?

Too early is as bad as too late. A scan at 02:00, while servers restart, finds half of them off. A scan after two weeks leaves two weeks without knowledge. The bank scans on the first working day that begins after the window, before 17:00. For computers that were off on that day, the scan is repeated when they come back. It is not enough to wait for the next large scan of the month.

Systems that a supplier manages need another way, because the bank has no sign-in for them. The bank asks the supplier for the same two facts, read from each host, with a date: the version that is there, and the time at which it was started. "All systems were updated successfully" is a kind sentence and not an answer. Write into the contract what you want to receive, because after the window it is too late to ask for it.

## 5. Closing, and not closing

To **close** a finding means to record that the flaw is gone from this host, with the evidence and the date. At the bank, this date stops the clock. Not the installation, and not the email that says "done".

An example: a finding has 30 days, until 11 February. The update is installed on day 28, the host is restarted on day 29, and somebody checks it on day 32. Was the work in time? By the bank's rule, no. This may seem hard. But on day 30 nobody knew if the flaw was gone. If you want to be in time, plan the check as part of the work.

A record of closure needs five facts:

- the finding and the host;
- the update and the change number;
- the evidence for "there" and for "in use", with both times;
- who checked it, and when;
- the result.

Keep the record in the ticket, and not in somebody's mailbox. A sentence in a chat is gone when the person changes the job. A ticket can be found by its host, by its update or by its date, also by people who were not there that night.

The person who installed the update should not be the only one who confirms it. This is not a question of trust. We all see what we expect to see.

### What stays open

Some hosts will not pass. Do not hide them in an average. Write one line for each, with the **state** and the **next step**. Use again the 16 computers of W1 that were not protected at 08:30:

| State | Number | Next step |
|---|---|---|
| Installed, not restarted | 9 | Ask the users to restart before the check at 16:30; any that remain are forced at 17:00 and count as not ready |
| Console says "Installed", old version on the disk | 3 | Install again, and find out why the console was wrong |
| Installation failed | 2 | Repair in the next window |
| No contact since 22 December | 2 | Find the computer and its user |

Nine plus three plus two plus two is 16, and 169 plus 16 is 185. **Every host of the ring stands in exactly one line.** This small sum is the best protection against a beautiful report. If it does not work out, somebody is missing. Send the table together with the percentage. The number tells the CISO how far the work is, and the lines tell the teams what to do today.

*Why* the installation failed is a question for Session 07. Here it is enough to know which hosts, and who does what next.

### When a closed finding comes back

Sometimes the flaw returns: a server is built again from an old image, or an update is removed because of a problem. Then the finding is open again. Do not make a new one with a new due date. The bank keeps the first date, because the flaw is the same. Otherwise you could restart the clock by going back and forward.

## Worked example

### Finding

A flaw in a program part that makes PDF files, on GMB-APP09, rated Medium, found in the scan of Saturday 2 January 2027. Several programs use such a part, and some bring their own copy. The ticket was closed on 3 February with the text "PDF maker updated". The scan of Saturday 6 February reports the flaw again. The flaw is invented.

### Evidence

- The installation record shows the new version on Wednesday 3 February at 01:20, in the Tuesday window.
- The scanner names the file that it read. It is in the folder of the travel booking program, and not in the normal folder of the PDF maker.
- On the server there are two copies of the PDF maker. The normal one is new. The second one came with the booking program, and it is old.
- The booking program started again on 3 February at 02:20, after the installation. It started with its own old copy.
- **Not confirmed:** whether the booking program works with the new PDF maker. **Next evidence:** the notes of its maker, and a test by the service owner.

### Decision

The scanner is right. The ticket was closed too early: it proved an installation, but not that no old copy is in use. The finding stays open, with its first due date.

### Action

The Server team asks the maker of the booking program for a version with the repaired PDF maker. It tests this version and installs it in the next Tuesday window. Then the booking program must start again.

### Check

Three facts close the finding: only new copies of the PDF maker are on the server, the booking program started after the installation, and a scan with sign-in on the next working day does not report the flaw.

## Knowledge check

1. A report says: "All 24 servers show Installed." Which two questions do you ask before you write "protected"?

Answer: Is the fixed version really on each host? And is it in use: was the host, or every program that uses the changed files, started after the installation? Ask for a dated reading from the hosts.

2. After a patch night, a finding is no longer in the scan report for a server. The report also shows that the sign-in to this server failed. What do you write?

Answer: The finding stays open. Without the sign-in, the scan could not see whether the update is there. Repair the sign-in and scan again, or read the evidence from the host.

3. An update is removed from a server because it broke a program. The finding was already closed. What happens to the finding and its due date?

Answer: The finding is open again, with its first due date. If the repair cannot come before this date, the service owner needs an approved exception.

## Key terms

- **Close** — To record that a flaw is gone from a host, with the evidence and the date.
- **Equal evidence** — At the bank, a dated reading from the host itself that shows that the fixed version is there and in use; it counts as much as a new scan.
- **Exit code** — The number that a program gives back when it ends; zero usually means that it finished without an error.
- **In use** — Of an update: the host really works with the new version, because everything that used the old one has started again.
- **Process** — A program that is running now.
- **Rescan** — A new scan after a change that looks again for the same flaw.
- **Verification** — The check, after a change, that the vulnerability is really gone.

## Summary

- Sent, installed, in use and verified are four different states. Only the last one closes a finding.
- Ask whether anything still uses the old version. Sometimes one program must start again, and sometimes the whole host.
- A missing finding proves something only if the scan ran after the change, signed in and looked for this flaw.
- Put every host of the ring in exactly one line, and check that the lines add up.
- **At work this week:** take one closed ticket about a patch. Can you find the evidence that the new version was in use?

## References

- *DNF needs-restarting plugin*, dnf-plugins-core documentation: https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html
- *checkrestart(8)*, Debian manual pages: https://manpages.debian.org/trixie/debian-goodies/checkrestart.8.en.html
- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4: https://csrc.nist.gov/pubs/sp/800/40/r4/final
