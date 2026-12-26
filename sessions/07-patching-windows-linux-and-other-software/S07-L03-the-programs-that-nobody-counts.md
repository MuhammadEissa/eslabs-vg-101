# S07-L03 — The programs that nobody counts

## Overview

The operating system has an update day, a tool and a report. The browser, the Java runtime and the small PDF program often have none of these. In this lesson you find all the copies of such a program, you learn why "updated" and "in use" are different for each kind, and you decide what to do when no tool feels responsible.

## Learning objectives

- **VG101-S07-O3** Handle browsers, runtimes and other third-party software

## 1. Sixty browsers, all updated

An insurance office has 60 Windows computers. The tool reports on Thursday morning: "Browser: new version installed on 60 of 60." A colleague looks more closely and finds three more facts:

- On 19 computers, the browser has been open since Monday. The update came on Wednesday.
- On 5 computers there is a second copy of the same browser, in a folder that a user brought on a USB stick. All 5 copies are old, and people use them.
- 3 of these 5 computers are also among the 19.

On how many computers is only the new version in use? Take a pencil.

19 computers still run the old version of the normal copy. 5 run an old second copy. Three were counted twice, so 19 + 5 − 3 = 21 computers have a problem. 60 − 21 = **39**. That is 65 per cent, not 100.

The tool did not lie. It answered the question "Did I install the new version in the place that I know?" You asked another question: "Does anybody still use the old version?"

Now decide: what would you do first? The 19 need no installation at all, only a restart of the browser. A message at lunchtime may close most of them today. The 5 copies need a conversation, and then they must go. If you start the installation again on all 60, you help nobody.

## 2. Why third-party software is different

**Third-party software** means programs that come neither from the maker of the operating system nor from your own company. On a bank workstation these are, for example, the browser, a PDF reader and a program for compressed files. On servers they are often runtimes. A **runtime** is a program that other programs need in order to run, such as Java or .NET.

Four things make them harder than Windows itself.

**Every maker has its own day.** Google changed Chrome to a new main version every two weeks in September 2026. Oracle publishes its large Java updates four times a year. Since May 2026 it also publishes smaller security updates in the other months. Some of them repair Java, for example the one of November 2026, and others do not. So read the page every month. A small maker publishes when it is ready, and perhaps tells nobody.

**Every program has its own installer.** Some update themselves. Some ask the user. Some do nothing until a person comes.

**One computer can have several copies.** Windows normally exists once on a computer. A program can be there three times, in three versions.

**Nobody feels responsible.** The server team thinks that the application team does it. The application team thinks that the maker does it.

At the bank, Meridian Deployment Agent updates such programs on the workstations. It covers only programs for which somebody has built a **deployment package**: the installer, the settings and the test for one version, ready for the tool. For 7-Zip, on 900 workstations, nobody ever built one. No report shows this gap, because the tool reports only its own packages. On the servers, Java and Tomcat are updated by hand, and there is no report at all.

### Four places where a copy can live

When you look for a program, look in all four:

| Place | Example | Does the normal program list show it? |
|---|---|---|
| Installed for the whole computer | Java in the usual program folder | Yes |
| Installed for one user | A chat program in the user's own folder | Often only when this user looks |
| Inside another program | A Java runtime that came with a scheduling program | Usually not |
| Copied by hand | A tool in a folder on drive D: | No |

So the list of installed programs is a good beginning and a bad end. A scanner that signs in and searches the disk finds more. That is why a scanner may report "old" while your list says "new". Both can be right, about two different copies.

For each copy you need four facts: **where it is, which version its file has, which program uses it, and who can replace it.**

## 3. Browsers: installed, and waiting for you

A browser meets the internet all day, so its flaws are urgent. The good news is that modern browsers update themselves in the background. The bad news is the last step.

Google says about Chrome that updates normally happen in the background when you close and open the browser. If it has been open for a while, you may see a waiting update. The new version is on the disk, and the user works with the old one until the browser starts again. Many people never close it. They close the lid of the laptop.

For companies there are settings. In Chrome, a rule with the name `RelaunchNotification` tells the user that a restart is recommended or required. If the company does not set it, the user sees only a small change in the menu. A second setting gives the time after which a *required* restart is forced. Without another value it is 7 days.

Do the sum for your own company. A new version closes a flaw on Tuesday. The tool installs it by Wednesday. The setting allows 7 days. So the last user may start the new version on the following Wednesday, eight days after the release. Is this in time? For a finding with 14 days, yes. For one with 3 days, no. For an emergency, you need a shorter time and a clear message to the users.

### What to check for a browser

1. The version *that is running*. In Chrome, the page "About Google Chrome" shows it, and it also shows if a restart is waiting.
2. Copies for single users and copies that somebody brought.
3. Other programs that contain a browser engine. Many chat and office programs do. They get the repair only with their own update.

One more word about speed. A new main version every two weeks cannot go through a test of three weeks. Most companies give the new version to a small group of users for one or two days, and then to all. Some browsers also offer a slower line. Microsoft Edge has an "Extended Stable" version with a new main version every eight weeks, and security repairs in between. It changes less often, and it still needs its updates.

## 4. Runtimes: the program behind the program

Nobody opens Java. People open a scheduling program, and Java works behind it. This makes runtimes difficult: the person who sees the problem does not know that Java exists.

### Java

Older versions of Java can stay on a computer beside the new one. Oracle writes: "We highly recommend that you uninstall all older versions of Java from your system." But first find out who uses them.

And look for the copies inside other programs. The maker of a program may deliver its own Java with it, so that the program always finds the version that it knows. This is comfortable for the maker. For you it means that a new Java for the whole server does not change this copy. You have three possible ways:

1. **Update the program.** The maker delivers a new version with a new Java. This is the best way.
2. **Let the program use the common Java.** Some programs have a setting for this. Ask the maker first if he supports it.
3. **Replace the files in the folder yourself.** It is quick, and it is dangerous. The program may stop, the maker may refuse support, and the next update of the program may bring the old Java back. Do it only if the maker describes it.

If none of them is possible, the copy needs an exception and a protection, like any other open flaw.

### .NET

A .NET program can be delivered in two ways. Either it uses the common .NET runtime of the computer. Then one update of the runtime helps all such programs, after they start again. Or it brings its own runtime; Microsoft calls this **self-contained**. Then the runtime is part of the program, and only the maker of the program can deliver a new one. The command `dotnet --list-runtimes` shows the common runtimes. It does *not* show those inside self-contained programs.

You see the pattern. It is the same as with Java: **one common copy, and private copies that the common update does not touch.**

### Tomcat and similar servers

Apache Tomcat runs web applications that are written in Java. On Windows servers it often runs as a service. An administrator may "install the new version" in a new folder beside the old one. This is a clean way, because the way back is easy. But the service still has the path of the old folder. The new version is there, it is complete, and nobody uses it.

So for software of this kind, always ask the service: **from which folder do you run?** On Windows, the properties of the service show the path of the program. After the change, restart the service and read the version in its log.

Tomcat's own documentation recommends keeping the program files and your own configuration in two separate places. Then an update replaces the first and leaves the second alone.

Also notice the chain. Tomcat needs Java. A new Tomcat on an old Java is still an old Java. Check both.

## 5. Who updates what?

You cannot care for 200 programs with the same energy. Give each program to exactly one of five ways.

| Way | Good for | The catch |
|---|---|---|
| It updates itself | Browsers | You need a setting for the restart, and a check |
| The company's tool, with a deployment package | Programs on many computers | Somebody must build and test each new package |
| Windows Package Manager, `winget` | Smaller companies, single computers | It knows only programs from its sources |
| By hand, with a date and a name | A few special servers | It is forgotten first |
| Remove it | Programs that nobody needs | You must really ask |

The last line is the cheapest patch of all. A program that is gone needs no update next month either. When you find 40 old copies of a tool that three people use, do not build a package for 40.

### A look at winget

`winget` is a command of Windows for installing and updating programs. Typing `winget upgrade` alone changes nothing: it lists the programs for which it knows a newer version. Two limits hide in this list:

- Some programs do not tell their version. They appear only with the option `--include-unknown`.
- Somebody may have **pinned** a program, which is winget's word for a hold. Such programs are left out of the general update.

You know both ideas from Linux: a list is only as good as its sources, and a hold is silent. **The option `--all` updates everything at once. Try it on a test computer first,** because it may close or change programs that somebody is using.

### Where do you begin?

Suppose that you find these four programs without an owner. The team has time for one deployment package this week, about 10 hours.

| Program | Computers | Last update | Opens files or pages from outside? |
|---|---|---|---|
| PDF reader | 300 | 14 months ago | Yes, every day |
| Program for the label printer | 3 | 4 years ago | No |
| Picture viewer | 210 | 2 years ago | Sometimes |
| Old video player | 180 | 5 years ago | Nobody remembers using it |

The oldest is the video player. Do not build a package for it: remove it. The PDF reader gets the 10 hours, because it opens files from strangers on 300 computers. The picture viewer: can Windows do the same without it? Then remove it as well, after a question to the users. The printer program is three visits by hand, with a name and a date.

One package and two removals, and 690 of the 693 installations have an answer. If you sort only by age, you begin with a program that nobody needs. For findings with a CVE, the bank's priority rule from Session 05 gives the class and the date. This small table helps you with a different question: which *way* fits each program.

### Remove with care

Removing sounds harmless. It is a change like any other.

1. Ask the owner of the service, not only the user of the computer.
2. Check that no running program uses the files. A second Java in an old folder may still belong to a job that runs once a month.
3. Remove it on one test computer, and wait for a normal working week.
4. Use the program's own uninstaller where one exists. **Do not simply delete folders on a server that people use.** Make sure that you have a backup or a snapshot first.

## 6. What a good record looks like

For Windows, one line for each computer is enough. For third-party software you need **one line for each copy**. Here is a small record for one server of an invented hotel:

| Host | Product | Folder | Version from | Used by | Who replaces it |
|---|---|---|---|---|---|
| hotel-srv-2 | Java | Normal folder | January | Booking program | Server team, by hand |
| hotel-srv-2 | Java | Inside the door-key program | Last July | Door-key service | Maker of the door-key program |
| hotel-srv-2 | Java | D:\backup\old | 2024 | Nothing found | Server team: remove |

One server, three copies, three different kinds of work. If the record had one line, "Java: updated", two of the three would be invisible. A server is finished when *every* line is finished.

Look at the third line. It says "nothing found" and not "not used". The person looked at the running programs at one moment. A job that runs once a month would not have been there. Good records say what you saw, and leave the conclusion to the next step.

## Worked example

### Finding

On Monday 1 February 2027, a scan reports an old .NET runtime on GMB-JMP02, one of the bank's four jump servers. A jump server is a computer that administrators sign in to first, before they can reach other servers. The rating is Medium. The Server team answers: "We updated .NET on this server in January. Please close the finding." The flaw is invented.

### Evidence

- `dotnet --list-runtimes` shows one runtime, and it is the newest one.
- The scanner names a file in the folder of a small program that shows server logs. The administrators use this program every day.
- The folder holds a complete .NET runtime. The version of the file is from last summer.
- The program is not in the list of installed programs. Somebody copied it.
- **Not confirmed:** whether the maker offers a newer version. **Next evidence:** the maker's download page, and the name of the person who copied the program.

### Decision

Both sides are right about different copies. The common runtime is new. The program is self-contained, and its private runtime is old. The finding stays open. Another update of .NET on this server would not change it.

### Action

The Server team asks the maker for a version with the current runtime, and tests it on a test server. Until then, the administrators can use the log viewer that belongs to Windows, so the team moves the old program away from the server after a backup of its folder. The team also looks for the same folder on the other three jump servers.

### Check

A new search of the disk finds no old runtime on the four jump servers. No program that is running uses one. The scan with a login on the next working day does not report the flaw.

## Knowledge check

1. A tool reports that a new browser version is installed on all 200 computers. Which two questions do you ask before you write "finished"?

Answer: On how many computers was the browser started again after the installation? And on how many is there another copy: for one user, copied by hand or inside another program?

2. The Server team installs the newest Java on a server. A payroll program on this server has its own Java folder. What must happen so that the payroll program gets the repair?

Answer: The private copy must be replaced too. The best way is a new version of the payroll program from its maker. The common Java does not change this folder.

3. An old video player is on 180 computers. Your team wants to build a deployment package for its newest version. What do you ask first?

Answer: Does anybody need it? If not, remove it. This closes the present flaws and the future ones, and it costs less than a package that needs work again next month.

## Key terms

- **Deployment package** — The installer, the settings and the test for one version of a program, ready for the company's tool.
- **Pin** — In winget: a mark that leaves a program out of the general update.
- **Private copy** — A copy of a runtime that belongs to one program and is not changed by the update of the common copy.
- **Runtime** — A program that other programs need in order to run, such as Java or .NET.
- **Self-contained** — Of a .NET program: it brings its own runtime with it.
- **Third-party software** — Programs that come neither from the maker of the operating system nor from your own company.

## Summary

- Count copies, not computers. A copy can be installed for all, installed for one user, inside another program, or copied by hand.
- Browsers update themselves, but the new version waits for a restart. Decide how long it may wait.
- Runtimes have a common copy and private copies. The common update does not change the private ones.
- For servers such as Tomcat, ask the service from which folder it runs.
- Give each program to one way of updating. Removing is often the best one.
- **At work this week:** choose one server and look for every copy of Java or .NET on its disk. How many lines does your record need?

## References

- *Manage Chrome updates: relaunch notifications*, Google: https://support.google.com/chrome/a/answer/7679871
- *Chrome moves to a two-week release cycle*, Google: https://developer.chrome.com/blog/chrome-two-week-release
- *Why should I uninstall older versions of Java from my system?*, Oracle: https://www.java.com/en/download/help/remove_olderversions.html
- *Critical Patch Updates, Security Alerts and Bulletins*, Oracle: https://www.oracle.com/security-alerts/
- *.NET application publishing overview*, Microsoft: https://learn.microsoft.com/en-us/dotnet/core/deploying/
- *upgrade command (winget)*, Microsoft: https://learn.microsoft.com/en-us/windows/package-manager/winget/upgrade
- *Running Apache Tomcat*, Apache Software Foundation: https://tomcat.apache.org/tomcat-10.1-doc/RUNNING.txt
