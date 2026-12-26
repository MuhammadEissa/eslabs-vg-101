# S04-L01 — What the scanner really saw

## Overview

A scanner does not see flaws. It sees small facts, such as a file, a number or a line of text, and it draws a conclusion from them. Most wrong findings are made in this last step. One such test inside the scanner is called a plugin, and the text that it prints is the plugin output. This lesson shows how to take a finding apart, so that you know what was seen, what was concluded, and where the two can come apart.

## Learning objectives

- **VG101-S04-O1** Read a finding critically: plugin output, version logic, evidence

## 1. Two honest people, one server

It is Monday morning at Gulf Meridian Bank. A new finding is on the screen:

> **GMB-PRN01** — The print console is older than version 5.2.4 and has a known flaw.

You call the administrator of the print servers. "That is not possible," he says. "I installed 5.2.4 on Friday evening. I can see it in front of me."

The scan ran on Saturday, after his work. Somebody must be wrong. You can do three things now:

- send him a ticket anyway, because the tool says so;
- close the finding, because he says so;
- look at what the scanner wrote under the title.

Before you read on, decide what you would do.

If you open the finding, you see this:

```text
Path              : C:\OldTools\PrintConsole\console.exe
Installed version : 5.1.9
Fixed version     : 5.2.4
```

Now the picture changes. The administrator installed 5.2.4 in the normal folder. An older copy of the same program is still in a second folder, and nobody remembered it. The scanner is right: a vulnerable program is on this server. The administrator is right too: he did install the new version.

The title told you nothing about the second folder. The three lines under it told you everything. **The title of a finding is a conclusion. The lines under it are what the scanner saw.** You will read the second part first from now on.

## 2. The parts of a finding

A scanner is a collection of many thousands of small tests, the **plugins**. Each plugin looks for one flaw, or for a small group of flaws. It knows three things: what to look at, which value is bad, and which text to print when it finds the bad value.

The text that a plugin prints for one host is the **plugin output**. The words differ from product to product, but you will nearly always find these parts:

| Part | Example | The question it answers |
|---|---|---|
| Title and CVE ID | "Print console older than 5.2.4" | What does the scanner claim? |
| Host, and sometimes a port or a path | GMB-PRN01, `C:\OldTools\PrintConsole` | Where exactly? |
| Method | "Read the file version after login" | How does it know? |
| Seen value | 5.1.9 | What did it really see? |
| Compared value | 5.2.4 | What did it compare this with? |
| Date | Saturday, 05:40 | When was this true? |

A **port** is a numbered entrance of a host, one for each service that listens to the network.

Two of these parts are easily forgotten.

**The date.** A finding is a photograph and not a window. It shows the host at one moment. If the administrator works on Sunday, Saturday's finding still says 5.1.9. Nobody lied. Before you argue about a finding, put two dates beside each other: when the scan looked, and when somebody last changed the host.

**The method.** "Installed version: 5.1.9" can come from the file itself, from a list of installed programs, or from a line of text that a service sent over the network. These three are not equally strong. The next section is about this difference.

## 3. Four ways to know something

Imagine that you want to know if your neighbour's kitchen has a gas cooker. You can read the advertisement for his flat. You can ask him to let you in, and look. You can check the setting of the gas valve. Or you can ring the bell, ask a harmless question and draw a conclusion from the answer. A scanner has the same four ways.

### Reading a banner

Many services introduce themselves when somebody connects. A web server may send this line:

```text
Server: ExampleWeb/2.4
```

Such a line is called a **banner**. A scanner can read it without a login, from anywhere that it can reach the service. This is fast and cheap. It is also the weakest of the four ways:

- The banner may be shortened. "2.4" does not say if it is 2.4.1 or 2.4.60.
- An administrator can change it or turn it off. The US institute NIST says this in its guide to security testing: reading versions in this way "is not foolproof", because an administrator can alter the banner.
- It gives the version of the original program. A repair that was added later by somebody else is often not visible. Lesson S04-L03 is about this case.

### Reading the host after a login

A scan **with credentials** signs in to the host with an account of its own. **Credentials** are the name of an account together with its secret, such as a password or a private key. Then the scanner can read the list of packages, the build number of the system or the version inside a file. This is much stronger. But "the scan had a login" does not mean that every test used it. One and the same scan often mixes both ways. Look at the method of each finding.

Also ask *what* was read. The list of installed programs can say "removed", while the program is still in a folder. The file on the disk can be new, while the old one is still running in the memory. Both are true facts, and each is only a part of the answer.

### Reading a setting

Some flaws are not in a version but in a configuration. The plugin reads a setting, for example "is the old encryption switched on?". Here a version number proves nothing in either direction. You need the setting itself.

### Asking a harmless question

Some tests send a normal request and watch how the service answers. The answer of a repaired version looks a little different. This can be strong evidence, because the test looks at the behaviour and not at a label. It is only as good as the difference it relies on: another device between the scanner and the host can answer in its place.

### Put together

| Way | It really saw | It cannot see |
|---|---|---|
| Banner | A line of text from a service | Later repairs, the exact release, what the administrator hid |
| Login: version | A file, a package or a build number | If this copy is the one that runs, and if the flawed part is switched on |
| Login: setting | One line of the configuration | If the service was restarted since the line changed |
| Harmless question | One answer | Who really answered |

None of the four is useless, and none is a proof by itself. When you read a finding, say this sentence silently: "It saw ___, and from this it concluded ___." If you cannot fill the first gap, you do not know enough yet to agree or to disagree.

## 4. The arithmetic of versions

Most plugins finish with a comparison: is the version that I saw older than the version with the repair? This looks like simple arithmetic. It is a common source of mistakes, for people as well as for tools.

**Compare number by number, from left to right.** A version is not one number with a decimal point. It is several whole numbers with points between them. The first number that differs decides.

| Seen | Repaired from | Older? | Why |
|---|---|---|---|
| 5.1.9 | 5.2.4 | Yes | 1 is less than 2. The 9 no longer matters |
| 3.10.0 | 3.9.6 | No | 10 is more than 9 |
| 7.4 | 7.4.2 | Cannot say | The third number was not printed |
| 2.0.15 | 2.0.15 | No | "Repaired **from**" includes this version |

The second line surprises many people. As a decimal number, 3.10 is smaller than 3.9. As a version, it is newer. If you sort versions in a spreadsheet as text, you get the same mistake.

The third line is the important one. A shortened version cannot be compared. The honest answer is not "yes" and not "no".

**Look for more than one repaired version.** Many makers look after several lines of a product at the same time. Then the notice says something like this:

> Repaired in 4.2.8 and 5.1.3.

A **branch** is one such line of versions, for example everything that starts with 4.2. Ask first which branch the host is on.

- 4.2.9 is on the first branch and later than 4.2.8. It has the repair.
- 5.1.1 is on the second branch and older than 5.1.3. It does not have the repair, although 5.1.1 is a "higher number" than 4.2.8.
- 4.1.7 is on neither branch. The maker may not repair this line any more, and then the flaw is open and only a move to 4.2 or 5.1 closes it. Read the notice.

A plugin that knows only one of the two lines gets some hosts wrong. So do people who remember only the highest number.

**Compare things of the same kind.** The number on a repaired version belongs to the one who published it. The maker of a program has its numbers. A company that packs this program into its own system has different ones. A comparison across the two is a comparison between two calendars. Write down whose number each side is. If the two sides have different publishers, you have found the weak point of the finding.

### Try four

The program is repaired in 8.0.36 and 8.4.3. Which of these versions have the flaw? Decide before you read the answers.

1. 8.0.9
2. 8.4.12
3. 8.4
4. 8.0.100

**The answers.** Number 1 has the flaw, because 9 is less than 36. Number 2 has the repair, because 12 is more than 3. Number 3 cannot be decided: the last number is missing. Number 4 has the repair, because 100 is more than 36.

## 5. Five questions for any finding

With practice, you will read a finding in half a minute. Until then, ask these questions in this order. The order matters: each one can save you the next.

1. **What is claimed, and where?** One flaw, one host, one place on this host.
2. **What was really seen?** Copy the seen value, word for word.
3. **How was it seen?** Banner, login, setting or answer.
4. **When?** Has anybody changed the host since then?
5. **What was it compared with?** Which version, and published by whom?

Then write one sentence: "The scanner saw ___ on this day by ___, and compared it with ___ from ___." With this sentence, you can call an administrator without embarrassment. You no longer say "you have a critical flaw". You say "the scan saw version 5.1.9 in the folder OldTools on Saturday. Do you know this copy?" In the first case he must defend himself. In the second he can help you.

### Read one together

Here is another finding on an invented program. Cover the text below it, and answer the five questions yourself first.

```text
Title             : Archive service older than 9.2 can be stopped
Host              : GMB-SRV031, port 8443
Method            : greeting of the service, no login
Seen              : "ArchiveService 9"
Repaired from     : 9.2 (maker of the program)
Date              : Saturday 2 January 2027
```

*What is claimed?* The archive service on GMB-SRV031 can be stopped by somebody on the network. *What was seen?* The words "ArchiveService 9" and nothing more. *How?* From the greeting. *When?* On Saturday; ask if anybody has changed the server since. *Compared with what?* With 9.2, from the maker, so the two numbers are of the same kind.

The weak point is now easy to see. "9" can be 9.0, 9.1, 9.2 or 9.7. The scanner printed a finding because it could not exclude the flaw, and not because it found one. Some scanners say this in the output, with words such as "may be affected" or "based only on the reported version". Look for these words. They are the tool's own warning.

So your next step is one question to one person: "Which full version does the program file on GMB-SRV031 have today?" You did not call the finding wrong, and you did not call it true.

One warning. After a few wrong findings, some people begin to distrust all of them. This is as dangerous as believing everything. The scanner on GMB-PRN01 was right, and the person was in the wrong folder. You are not looking for a reason to reject the finding. You are looking for what is true.

### Keep the finding and your reading apart

When you make notes, use two columns. In the first one, write what the scanner said, without changing a word. In the second one, write what you think about it. Three weeks later you will not remember which of the two was yours. This matters most when you pass the work to somebody else. "Version 9, from the greeting" is a fact that a colleague can use. "Probably old" is your feeling on a Tuesday afternoon, and he cannot check it.

The same habit protects you when a finding turns out to be different from what you expected. You can go back to the first column and see if the scanner was wrong, or if you read too fast. Both happen. Only one of them is a problem of the tool.

### What a missing finding means

The same questions work for hosts **without** a finding. If a scan could not sign in, the plugins that need a login did not run. The report for this host is then short and looks healthy. "No findings" can mean "nothing wrong" or "nothing seen". So look at how the scan ended before you praise a host. A flaw that is there but not reported is called a **false negative**, and no list will ever show it to you.

## Worked example

The program, the flaw and the versions are invented.

### Finding

The scan of Saturday 9 January 2027 reports GMB-SQL06, a database server: "Backup agent has a known flaw. Installed version 11.6. Repaired from 11.6.4." The administrator of the server asks if he must work this week.

### Evidence

- **Seen:** the text "11.6".
- **How:** from the greeting of the agent on its network port. No login was used for this test, although the scan did sign in for others.
- **When:** Saturday, 06:20. No change is recorded for this server since December.
- **Compared with:** 11.6.4, from the notice of the program's maker. The notice also names a second line: 12.0.2.
- **Missing:** the third number. 11.6.0 and 11.6.9 send the same greeting.

### Decision

The finding cannot be decided from this text. The comparison is of the right kind, because both numbers come from the maker, but the seen value is too short. The analyst does not send a ticket, and does not close the finding either.

### Action

She asks the administrator for one fact: the full version of the agent's program file, read on the server today. She tells him why: "The greeting shows only the first two numbers."

### Check

He answers within the hour: version 11.6.2, file dated March 2026. The first two numbers are equal, and 2 is less than 4. Now the finding rests on a file and not on a greeting. It is true, and it can go to the next step with this fact beside it. The analyst also writes a note for the person who runs the scanner: the test for this agent should read the file after the login.

## Knowledge check

1. A finding says: "Installed version: 2.12.1. Repaired from: 2.9.8." The administrator says that the tool is wrong. Who is right, and why?

Answer: The administrator. Compare number by number: the first numbers are equal, and 12 is more than 9. The seen version is newer than the repair. Somebody or something read the versions as decimal numbers.

2. The same flaw is reported for two servers. For server A, the output shows a file with its full version. For server B, it shows a greeting with a short version. Do you treat both in the same way?

Answer: No. For server A you can compare now. For server B you first need the full version, read on the host. The title is the same, but the two findings do not rest on the same strength of evidence.

3. A report shows no findings for a server that had 40 last month. What do you check before you celebrate?

Answer: If the scan reached the server and could sign in. Without the login, most tests do not run, and an empty report means only that nothing was seen.

## Key terms

- **Banner** — The greeting text that a network service sends when somebody connects to it.
- **Branch** — One line of versions of a product that its maker looks after separately, such as everything that starts with 4.2.
- **Credentials** — The name of an account together with its secret, such as a password or a private key.
- **False negative** — A flaw that is there and that the scan does not report.
- **Plugin** — One test of a scanner.
- **Plugin output** — The text that a plugin prints for one host: what it saw and what it compared this with.
- **Port** — A numbered entrance on a host through which one program can receive messages.

## Summary

- The title is a conclusion. The output shows what was seen. Read the output first.
- A banner, a login, a setting and an answer are four ways of knowing, and each has something it cannot see.
- Compare versions number by number, on the right branch, with a number from the same publisher.
- If a number is missing, the answer is "cannot decide yet", and you know what to ask for.
- **At work this week:** take one finding that somebody argued about. Write the sentence "It saw ___ and concluded ___" and see if the argument is still there.

## References

- *Technical Guide to Information Security Testing and Assessment*, NIST SP 800-115 (September 2008), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/115/final
- *What version of Windows am I running?*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/client-management/client-tools/windows-version-search
