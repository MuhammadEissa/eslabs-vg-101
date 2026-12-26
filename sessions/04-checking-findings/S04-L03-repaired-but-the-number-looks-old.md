# S04-L03 — Repaired, but the number looks old

## Overview

Many Linux systems repair a flaw without changing the version number that everybody looks at. A scanner that knows only this number reports a flaw that was closed weeks ago. This lesson explains why that happens, how to check it in three steps, and which other situations produce findings that are not true.

## Learning objectives

- **VG101-S04-O3** Explain backported fixes and other common false positives
- **VG101-S04-O1** Read a finding critically: plugin output, version logic, evidence

## 1. Two servers, one number

A small company has two servers with Ubuntu 22.04. A scanner reports the same flaw for both. It is a real one, CVE-2026-86805, in the GNU C library. Nearly every program on a Linux system uses this **library**, a collection of ready-made functions that other programs share. The flaw may give a user of the server more rights than he should have.

The output is the same for both servers:

```text
Seen          : GNU C library 2.35
Repaired from : 2.45
```

35 is less than 45. So both servers have the flaw, and somebody must bring them to 2.45. The administrator looks for this version in Ubuntu 22.04, and it does not exist there. It will probably never exist there.

Here is what the package list of each server says:

| | Server A | Server B |
|---|---|---|
| Name of the package | libc6 | libc6 |
| Installed release | 2.35-0ubuntu3.15 | 2.35-0ubuntu3.18 |

Only the last number is different. Decide: do both have the flaw, or only one, or none? What do you need in order to know?

You need the page of the company that made *these* packages. Ubuntu's page for this CVE says that in Ubuntu 22.04 the flaw is repaired from **2.35-0ubuntu3.18**. Now it is easy. Server A has the flaw. Server B does not. The scanner saw "2.35" twice and could not see the difference. **For server B, the finding is false, and the number 2.35 will stay there for years.**

## 2. What a backport is

A Linux system such as Ubuntu, Debian or Red Hat Enterprise Linux is called a **distribution**. A distribution takes thousands of programs from other people, puts them into packages and makes sure that they work together. The original makers of a program are called **upstream**. Think of a river: the program is made higher up, and the distribution receives it further down.

When a flaw is found, upstream repairs it in its newest version. In our example this is 2.45. The distribution now has a choice:

1. Take the whole new version 2.45. It brings the repair, and with it all the other changes of several years. Some programs may stop working.
2. Take **only the repair**, and put it into the old version 2.35 that everybody uses.

Distributions with long support normally do the second thing. This is called **backporting**: a repair from a newer version is carried back into an older one. Red Hat describes it as taking a fix out of the newest upstream package "and applying that fix to an older version of the package we distribute".

Why is this good for you? Because a repair should be boring. The server gets one small change, and the program behaves as it did yesterday. Red Hat's own example is about the language PHP. Upstream had stopped looking after version 5.3, and a new flaw was repaired only in later versions. Customers could not all move to a later version, because their websites would have needed changes. So Red Hat put the repair into its 5.3 package.

The price is confusion. Red Hat says it plainly: "just looking at the version number of a package will not tell them if they are vulnerable or not." And about scanners that look only at this number: "This results in false positives as the tools do not take into account backported security fixes." Debian works in the same way: "Instead of upgrading to a new release we backport security fixes to the version that was shipped in the stable release."

## 3. How to read a package release

Look at the full text again. It has two parts.

```text
2.35 - 0ubuntu3.18
 |       |
 |       the distribution's own number: goes up with every repair
 the upstream version: normally does not change
```

The part before the dash comes from upstream. The part after it is the distribution's work, and this is where the repairs are counted. In this course we call the whole text the **package release**. If you cut off the second part, you throw away the only thing that you need.

You will see some other marks:

| Mark | Example | Meaning |
|---|---|---|
| A number and a colon at the front | 1:4.6-2 | A counter for rare corrections of the numbering. It is compared first |
| `ubuntu22.04` or `deb12u3` | 4.6-2+deb12u3 | Third security update of this package for Debian 12 |
| `el8` or `el9_9` | 2.34-290.el9_9 | Made for Red Hat Enterprise Linux 8, or for release 9.9 |

These marks lead to the most important rule of this lesson: **compare a package release only with the release that the same distribution names for the same version of its system.** Here are the four releases that repair this one flaw:

| System | Repaired from |
|---|---|
| Ubuntu 22.04 | 2.35-0ubuntu3.18 |
| Ubuntu 24.04 | 2.39-0ubuntu8.12 |
| Red Hat Enterprise Linux 8 | 2.28-251.el8_10.53 |
| Red Hat Enterprise Linux 9 | 2.34-290.el9_9 |

One flaw, four numbers, and none of them is 2.45. A server with Red Hat 8 and the release 2.28-251.el8_10.53 is repaired, although 2.28 is the smallest number in the table. A server with Ubuntu 24.04 and 2.39-0ubuntu8.10 is not repaired, although 2.39 is the largest. If you took the line of the wrong system, you would get both wrong.

## 4. The check in three steps

**Step 1. Read the installed release on the host.** On Ubuntu and Debian, `dpkg -l` lists the packages. On Red Hat, `rpm -q` with the name of the package does the same. Copy the whole text.

**Step 2. Open the page of the distribution for this CVE.** Every large distribution has one. Find the line for your version of the system. It says one of these things, in slightly different words:

- *Repaired*, with a release. Go to step 3.
- *Vulnerable* or *needs work*. No repair exists yet. The finding is true, and an update will not help today.
- *Not affected*. This package never had the flaw, for example because the distribution builds the program without the flawed part.

Do not decide this last point yourself from the notice of upstream. If upstream says "versions from 2.40 have the flaw", this counts for its own versions. The older package of a distribution can hold newer code that was carried back, and with it the flaw. If the distribution names a repaired release, its earlier releases had the flaw.

**Step 3. Compare, and look at what is running.** Is the installed release the same as the repaired one, or later? Then the repair is on the disk. Then ask the question of Lesson S04-L02: which came first, the installation or the start? For a library, the start of each program that uses it counts. For a kernel, the start of the whole server counts.

So the full sentence for server B is: "Package libc6 is 2.35-0ubuntu3.18. Ubuntu names this release as repaired for 22.04. The server was restarted after the installation." With two of these three facts you have a good guess. With all three you have a false positive.

### Judge four servers

All four are invented, and the flaw is the one in the GNU C library. Use the table in section 3. Write down a result for each before you read on.

| Server | System | Installed release | Installed on | Server last started |
|---|---|---|---|---|
| 1 | Ubuntu 22.04 | 2.35-0ubuntu3.19 | 9 December | 9 December, after the installation |
| 2 | Red Hat 8 | 2.28-251.el8_10.40 | 2 October | 4 October |
| 3 | Ubuntu 24.04 | 2.39-0ubuntu8.12 | 13 November | 30 October |
| 4 | Ubuntu 22.04 | "2.35", from a scan without a login | not known | not known |

**Server 1: false positive.** 19 is more than 18, and the server started after the installation.

**Server 2: confirmed.** 40 is less than 53. It does not matter that it was restarted. It was restarted with the old files.

**Server 3: confirmed.** The release on the disk is right. But the server started on 30 October, two weeks before the new files came. The programs that have been running since then still use the old library. What this server needs is a restart, and not an update.

**Server 4: cannot tell yet.** The part after the dash is missing. Ask for the full package release and the time of the last start.

### When there is no backport to hope for

An old number is not always harmless. Look carefully in three cases:

- **The program did not come from the distribution.** Somebody added another source of packages, or copied the program by hand. Then the distribution's page says nothing about it. Look at the maker of *this* package.
- **The support for the system has ended.** After this day, nobody carries repairs back any more. An old number is then really old.
- **An administrator stopped the updates for one package.** Package tools have a function for this. It is sometimes used before an important week, and then forgotten. New repairs exist, and this server does not get them.

"It is Linux, so it is a backport" is no better than "the scanner is always right". Both save you the look at the page.

## 5. Other findings that look true and are not

Backports are the best known reason, and not the only one. Here are the others that you will meet most often. The examples are invented.

| What the scanner saw | What is really the case | What proves it |
|---|---|---|
| "Update of March is missing" | The update of April is installed. Each new update of this product holds all earlier ones | The version that is running is higher than the one of March |
| A folder of a program in the program directory | The program was removed. Some text files were left behind | A search finds no program file |
| An old version of a server product | The flaw is in an optional part that was never installed on this server | The list of installed parts |
| A greeting that fits product X | It is product Y, which sends the same words | The name and the version in the program file |
| The old version on Saturday | The team installed the new one on Sunday | The new version and the start time, both later than the scan |

The first line is worth a closer look, because it is so frequent on Windows. The monthly updates are **cumulative**: each one holds the repairs of all the months before. After the update of April, nobody needs the update of March, and it may not appear in the list any more. A plugin that searches for the name of one single update finds nothing and reports a gap. The build number does not have this problem. It only goes up.

### Look-alikes that are true

Now the other side. These situations look like the ones above, and the flaw is really there.

| It looks harmless because… | But… |
|---|---|
| the package list shows the new release | the service started before the installation and still uses the old files |
| the program is not in the list of installed programs | a copy of the program file is in some other folder, and somebody starts it |
| the program was repaired | another program brought its own old copy of the same library |
| "we have a backport" | the installed release is one step before the repaired one |

The two tables use the same evidence. What differs is one detail: a program file or only text files; started before or after; release 17 or release 18. This is why "typical false positive" is never a reason. The detail is the reason.

## 6. Write it down so that it stays true

A false positive comes back. The next scan runs, the same plugin reads the same number, and the same finding is in the list again. If you wrote down nothing, somebody checks it again from the beginning.

Most scanners can hide a finding. Use this carefully, with four rules:

1. **One host and one flaw at a time.** The same finding can be false on server B and true on server A. A rule such as "ignore this CVE everywhere" hides both.
2. **Write the reason as a fact.** "Backport" is a word. "libc6 2.35-0ubuntu3.18 installed, repaired from 3.18, restarted on 13 November" is a reason.
3. **Write what would make it true.** For example: "if an older image of this server is restored".
4. **Give it an end date.** Look again after some months, or when the system changes.

There is a better way than hiding: let the scanner sign in, and it can read the package release itself. Many scanners use the data of the distributions, and then this kind of finding does not appear. If you see 30 false positives of the same sort, do not write 30 notes. Ask why the scan had to guess.

## Worked example

The web server program and its flaw in this example are invented. The way of numbering is that of Debian.

### Finding

On Monday 11 January 2027 an online shop, a small customer of the same scanning provider, gets a report about its server shop-02 with Debian 12: "PageServer 4.6 has a serious flaw. Repaired from 5.0.3." The owner reads the word "serious" and wants to turn the shop off.

### Evidence

- **Seen:** the greeting "PageServer/4.6", read from the internet without a login.
- **Compared with:** 5.0.3, the number of the program's maker.
- **Installed on the host:** package release 4.6-2+deb12u4, from the package list.
- **Debian's page for this flaw:** repaired in Debian 12 from 4.6-2+deb12u3.
- **Running:** the service was started on 7 January at 03:10. The package was installed on 7 January at 03:09.
- **Source of the package:** the normal archive of Debian. No other source is set on this server.

### Decision

False positive. The installed release `u4` is later than `u3`, from the same distribution and for the same system. The service started after the installation. The greeting shows only the upstream number, and that will be 4.6 as long as this server runs Debian 12.

### Action

The analyst sends the owner three sentences: the shop can stay open; the flaw was repaired in the night of 7 January; the report compared the number of the maker with a package of Debian. She adds the two releases, so that the owner can show them to the provider.

### Check

She asks the provider for a scan with a login for the next month. She also notes what would make the finding true: a package from another source, or a restored copy of the server from before 7 January. Then she looks at shop-01, which got the same report. Its release is `u2`. There the same words describe a real problem, and it is on the list for tonight.

## Knowledge check

1. A server with Red Hat Enterprise Linux 9 has the GNU C library 2.34-290.el9_9. A colleague compares it with "2.39-0ubuntu8.12" and says that it is older and must be updated. What is his mistake?

Answer: He compares releases of two distributions. For Red Hat Enterprise Linux 9, the repaired release of this flaw is 2.34-290.el9_9, and the server has exactly this one. If it was restarted after the installation, the finding is false.

2. A program folder is on the disk, and the program is not in the list of installed programs. Is the finding false?

Answer: You cannot know yet. Look for the program file itself. If only text files are left, the finding is false. If the program file is there, it can be started, and the finding is true.

3. Why is "hide this CVE on all servers, it is a backport" dangerous, even if you checked one server well?

Answer: The other servers can have an earlier release, a package from another source or an old copy that still runs. Hiding the CVE everywhere hides the true findings too.

## Key terms

- **Backporting** — Putting a fix from a newer version into an older one, without changing the older version's main number.
- **Cumulative update** — An update that holds all earlier updates of the same product, so that only the newest one is needed.
- **Distribution** — A complete Linux system from one publisher, such as Ubuntu, Debian or Red Hat Enterprise Linux, with its own packages.
- **Library** — A collection of ready-made functions that several programs share.
- **Package release** — The full version text of a package: the upstream version and the distribution's own number after it.
- **Upstream** — The original makers of a program that a distribution puts into its packages.

## Summary

- Distributions carry repairs back into old versions. The upstream number stays, and the last part of the package release goes up.
- Compare a release only with the one that the same distribution names for the same system version.
- Then ask what is running. A new library or kernel on the disk is only half of the proof.
- "Typical false positive" is not a reason. A program file, a release number or a start time is one.
- **At work this week:** find one Linux finding that compares with an upstream version. Open the page of the distribution and compare again.

## References

- *Backporting Security Fixes*, Red Hat: https://access.redhat.com/security/updates/backporting
- *Debian security FAQ*, Debian: https://www.debian.org/security/faq
- *CVE-2026-86805*, Ubuntu security: https://ubuntu.com/security/CVE-2026-86805
- *Debian Policy Manual* (chapter 5, on version numbers), Debian: https://www.debian.org/doc/debian-policy/ch-controlfields.html
- *Update release cycle for Windows clients*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle
