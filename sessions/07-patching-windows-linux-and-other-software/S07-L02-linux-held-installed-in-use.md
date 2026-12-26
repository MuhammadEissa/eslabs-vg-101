# S07-L02 — Linux: held, installed, in use

## Overview

On Linux, one command can update everything. That is why people trust it too quickly. A package can stay old because somebody locked it, and a new package can do nothing because an old program is still running. In this lesson you patch a Linux server step by step, and you find both cases before an attacker does.

## Learning objectives

- **VG101-S07-O2** Patch Linux through package managers, including held packages and restarts

## 1. Twenty-five minutes, three servers

It is 03:00 at night at a fictional parcel company, Falcon Parcels. The update command has run on three Ubuntu servers, and each ended without an error. The window closes at 04:00. The last moment to start something new is 03:25. You are alone, so you do one thing after the other.

| Server | What you see now | Time to finish it |
|---|---|---|
| A | One package was "kept back" and is still old | Unknown |
| B | A new kernel is installed; the server was last started in October | A restart: 10 minutes |
| C | A library is new; four services started before it and still use the old one | 2 minutes for each service, or a restart of the server: 10 minutes |

A **library** is a collection of ready-made functions that several programs share. The **kernel** is the central part of the system. You met both in Session 04.

What do you do in the next 25 minutes, and what do you write for the morning?

B needs 10 minutes. C needs 8 minutes if you restart the four services, and 10 if you restart the server. Together this is 18 or 20 minutes, so both fit. A does not. You do not know *why* the package was kept back. Somebody may have had a good reason, and to force it at 03:20 is a bad experiment. So you finish B and C, and for A you write: which package, which version, who locked it, and who decides tomorrow.

And if you had stopped at "each ended without an error"? Then all three servers would still have an open flaw, and the record would say "done".

The rest of the lesson is about these three servers: how to see the difference, and what to do.

## 2. Ask the server what is missing

A **package** is a program with its files and its version, in a form that the system can install and remove. A **package manager** is the tool that does this. Ubuntu and Debian use `apt`. Red Hat Enterprise Linux uses `dnf`. A **repository** is a place on a server from which the package manager gets packages.

First comes the question that changes nothing. In the table, the left column is a purpose, and the other two are the commands.

| Purpose | Ubuntu and Debian | Red Hat Enterprise Linux |
|---|---|---|
| Get the newest list of packages | `sudo apt update` | Done by the next command when needed |
| Show what could be updated | `apt list --upgradeable` | `dnf check-update` |
| Show what would happen | `apt-get --simulate upgrade` | `dnf upgrade --assumeno` |
| Show security notices that concern this server | – | `dnf updateinfo list --security` |

Three details save you from mistakes.

**An old list gives an old answer.** On Ubuntu and Debian, if nobody has run `apt update`, the server compares itself with last month's list. It then says that all is well. The word "update" is confusing: this command renews only the *list*. The command `apt upgrade` installs.

**The server knows only its own repositories.** If a program came from another place, such as a file that somebody downloaded, no command in this table mentions it.

**"Available" is not the same as "will be installed".** The DNF documentation says this openly about its own check: that a version is available "does not imply that subsequent `dnf upgrade` will install it". One reason is a lock.

`dnf check-update` also talks to scripts. It ends with the exit code 100 if updates are available, with 0 if there are none, and with 1 if there was an error. A script that treats every number except 0 as an error will report a perfectly normal server as broken.

### Install

The commands below change a server. **Try them on a test server first, and use them on others only in an approved window, with a backup and a way back.**

```text
Ubuntu and Debian:   sudo apt update
                     sudo apt upgrade
Red Hat:             sudo dnf upgrade
```

On Ubuntu and Debian this brings all packages to the newest version, not only the security updates. The Red Hat command does the same. If you may install only the security updates on Red Hat, `sudo dnf upgrade --security` does this. Read the list that the command shows before you say yes. If the list wants to *remove* a package, stop and find out why.

This is also why `apt-get dist-upgrade` and `apt full-upgrade` need more care than `apt upgrade`. They may remove packages to finish their work. On a database server at 03:00, that is not a surprise that you want.

## 3. The package that stays old

You ran the update, and one package is still old. On Ubuntu you may see a line that says "The following packages have been kept back". On Red Hat you may see nothing at all. There are four common reasons, and each has a different answer. The command `dnf versionlock` is an addition to `dnf`, a plugin. If the server does not know the command, the plugin must be installed first.

| Reason | How you see it | What to do |
|---|---|---|
| Somebody locked it | `apt-mark showhold`, or `dnf versionlock list` | Ask who and why; see below |
| The new version needs other packages to change | The simulation names them | Read what would change; test it |
| Ubuntu gives the update to servers in steps | The package is not locked, and it is not a security update | Wait some days |
| Its repository is switched off or unreachable | Errors in `apt update`; the repository is missing from `dnf repolist` | Repair the source, and ask since when |

The third reason is easy to misunderstand. Ubuntu calls it **phased updates**: an ordinary update first goes to a small part of all computers. Security updates are not treated in this way. So if a *security* update is missing, do not write "phased, will come later". Look for another reason.

### A hold is a decision

A **hold** is a mark that tells the package manager not to change a package. On Red Hat the same idea is called a **version lock**. People set it for a reason. Typical reasons: the new version once broke the application; the maker of the application supports only one version; a restart of this service needs an agreement.

The reason may be excellent on the day of the hold. The problem is time. The hold does not end by itself, it sends no message, and it stops *all* new versions, also those that close a flaw. After half a year the person has moved to another job, and the server still holds the package.

So a hold needs the same facts as every exception: **who, why, until when.** Without them, it is only a forgotten switch.

There is a second trap, in the other direction. A package on hold is not always an *old* package. If the distribution has published nothing newer, the hold costs nothing today. Do not count holds. Count packages that are older than the newest one for this distribution. The hold is the possible reason, and not the flaw.

### How to release it

Work in this order:

1. Find the date and the person: the change records, the team, the owner of the service.
2. Ask if the reason still exists. Perhaps the application had a new version in spring.
3. Test the newest package on a test server with the same application.
4. Plan it as a change with a way back. In the window: release, update, start, test.
5. If the lock is still needed afterwards, set it again at the *new* version, with a date for the next look.

These are the commands for steps 4 and 5. **They change the server. Use them on a test server first.** The package `nginx`, a web server program, is only an example.

```text
Ubuntu and Debian:   sudo apt-mark unhold nginx
                     sudo apt-get install --only-upgrade nginx
                     sudo apt-mark hold nginx
Red Hat:             sudo dnf versionlock delete nginx
                     sudo dnf upgrade nginx
                     sudo dnf versionlock add nginx
```

On the internet you will find the advice to use `--allow-change-held-packages`. The Debian manual calls this a "dangerous option" and warns that it can potentially destroy your system. The slow way with a question to a colleague is shorter than the repair.

And if the owner says no? Then the flaw stays, and the package needs a real exception, with a reason, an end date and something that protects the server until then.

## 4. New on the disk, old in the memory

Session 04 showed you how to compare the time of an installation with the time of a start. Here you need the next step: **what exactly must start again, and how do you find it on a busy server?**

### The kernel

A new kernel is installed *beside* the old one. It is used after the next restart of the server. Until then, all commands of the package manager say that the newest kernel is there, and they are right: it is there.

- On Ubuntu and Debian, the file `/var/run/reboot-required` appears when a package asks for a restart. If it exists, plan one. If it does not exist, this is not a full proof, because not every program knows this file.
- On Red Hat, `dnf needs-restarting -r` answers the question for the whole host.

Do not rely on `uname -r` alone on Ubuntu. It shows a shortened form of the version. Session 04 explained where to find the full one.

By default, Ubuntu's automatic updates do not restart the server. The setting `Automatic-Reboot` is "false" until somebody changes it. This is a wise default for a server that must not disappear at noon. It also means that a server can install every kernel for a year and use none of them.

### Libraries

A library has no "start" of its own. Programs load it when they start. If ten programs use it, ten programs have the old copy. This is the most common hidden gap on Linux, because a small update of a library mentions no service at all.

| Question | Ubuntu and Debian | Red Hat |
|---|---|---|
| Which services use old files? | `sudo needrestart -r l` | `sudo dnf needs-restarting -s` |
| Must the whole server restart? | `sudo needrestart -k`, and the file above | `sudo dnf needs-restarting -r` |

Both tools may have to be installed first. The letter `l` in `needrestart -r l` means "list". With `a`, the tool restarts services automatically. **Do not try `a` on a server that people use.** From Ubuntu 24.04 on, the tool restarts most affected services by itself after an update, except for a list of services that it leaves alone. This is helpful, and it brings two new questions. May this service restart at this hour? And which services are on the list and still old? Two servers with different Ubuntu versions can behave differently after the same command.

The exit code is a trap here as well. `needs-restarting -r` ends with 1 if a restart *is* needed and with 0 if not. A script that reads 1 as "the check failed" hides exactly the servers that you are looking for.

### Restart a service or the whole server?

Restarting the services is quicker and stops less. Restarting the server is simpler and leaves nothing behind. Three questions decide:

1. Was the kernel updated? Then only a restart of the server brings it into use, except for the special case in section 5.
2. Is the library used by nearly everything, such as the central C library or the encryption library? Red Hat recommends a restart of the system after such updates. If this is not possible, restart every service that uses it.
3. Can another server do the work in the meantime? Then the restart costs little, so take the simple way.

If you restart only services, look at the list of old users again afterwards. It must be empty. A service that somebody forgot is exactly the one that nobody will think of tomorrow.

## 5. Live patching: a bridge for the kernel

Can Linux change a running kernel, as hotpatching does on Windows? Yes. It is called **live patching**. Ubuntu's service is *Livepatch*, and Red Hat's is *kpatch*. The idea is the same: the running kernel gets a small correction in memory.

Read the limits before you promise anything.

- It covers **selected** flaws of the kernel. Ubuntu says critical and high ones, and Red Hat says selected ones with the ratings Important and Critical.
- It does **not** cover libraries or services. Server C from the beginning gets no help from it.
- It works for a limited time for each kernel version, and it needs the service of the distribution.
- Ubuntu says it in one sentence: Livepatch "is not a replacement for rebooting".

So live patching is a bridge. It protects you from Tuesday, when the kernel flaw is published, until Sunday, when the server may restart. It is not made to replace the restarts of a whole year.

It also makes your evidence harder. The kernel version still looks old, and one flaw is closed in memory. Then the version number is not enough. Ask the live patching tool which corrections are active, and compare them with the CVE that you care about.

## 6. One server, one window

Put the pieces together. This is a good order for one Linux server:

1. **Before the window:** renew the list, simulate, read what will change. List the holds. Look for a restart that is still open from last time.
2. **Check the way back:** the backup or the snapshot is there, and the disk has free space. A **snapshot** is a saved state of a virtual server or a disk, to which you can return.
3. **Take the server out of use** if another one can do its work.
4. **Install,** and read the last lines of the output. Was something kept back? Was there an error?
5. **Restart** the server or the affected services.
6. **Look again:** nothing uses old files, the running kernel is the installed one, and the service answers a real request.
7. **Write down** what is still open, with a name for tomorrow.

Step 1 has a pleasant side effect. If you find the hold on Monday morning, you can talk to a person. If you find it at 03:00, there is nobody to ask.

A final word about *automatic* updates. Ubuntu can install security updates every day by itself with `unattended-upgrades`. On many small servers this is the best choice, because an automatic update today is better than a perfect plan for next month. It has a list of packages that it must not touch, and it writes its results into `/var/log/unattended-upgrades`. At the bank, this automatic is switched off on the web servers, because the ring decides the day. This choice has a price: if the ring does not run, nothing comes.

## Worked example

### Finding

Falcon Parcels has a server with the name `label-02`. It runs Debian 12 and prints the address labels. On 18 January 2027 a scan reports a flaw in the image library, rated High. The administrator answers: "I updated all packages on Thursday. False alarm." The flaw is invented.

### Evidence

- `apt-mark showhold` prints nothing. No package is on hold.
- The version of the library's package on the disk is the one from Debian's security notice.
- `needrestart -r l` names one service that still uses the old library: the label program. It was started on 2 December 2026.
- The library was installed on Thursday 14 January at 22:10.
- **Not confirmed:** whether a scan with a login looks at the disk or at the running program. **Next evidence:** the text of the scanner's result for this host.

### Decision

The finding is right, and the administrator is half right. The new library is on the disk. The label program started six weeks earlier, so it still works with the old one. Nothing has to be installed. One service must start again.

### Action

Labels are needed from 05:00 to 23:00. On Tuesday 19 January at 23:30, the administrator restarts the label program and prints one test label. If the test fails twice, he goes back to the package from before Thursday, with the shift leader's agreement. For the future, step 6 goes into his checklist: *look for programs with old files after every update*.

### Check

After the restart, the list of services with old files is empty. The start time of the label program is later than 14 January, 22:10. The scan on Wednesday no longer reports the flaw.

## Knowledge check

1. On an Ubuntu server, `apt list --upgradeable` shows nothing. Your colleague says that the server is up to date. Which two facts do you want to know first?

Answer: When the list of packages was last renewed with `apt update`, and whether all the repositories that the server needs answered. An old or incomplete list also shows nothing. After that, ask for software that did not come from these repositories.

2. A script checks 50 Red Hat servers with `dnf needs-restarting -r` and reports: "44 servers fine, check failed on 6 servers with code 1." What does this really mean?

Answer: Code 1 means that a restart is needed. The check worked. Six servers wait for a restart, and the script gives the result a wrong name.

3. A database package has been on hold since March. The newest package from the distribution has the same version as the one on the server. Is there a flaw to report today?

Answer: No. The installed package is the newest one, so the hold stops nothing today. But the hold has no owner, reason or end date yet, and it will stop the next security update. Ask for these three facts now.

## Key terms

- **Hold** — A mark that tells the package manager not to change a package; on Red Hat systems it is called a version lock.
- **Kernel** — The central part of an operating system, which controls the hardware and all other programs.
- **Library** — A collection of ready-made functions that several programs share.
- **Live patching** — Correcting a running Linux kernel in memory, for selected flaws and a limited time, until the server can restart.
- **Package** — A program with its files and its version, in a form that the system can install and remove.
- **Package manager** — The tool that installs, updates and removes packages, such as `apt` or `dnf`.
- **Phased update** — On Ubuntu: an ordinary update that goes to a small part of all computers first; security updates are not phased.
- **Repository** — A place from which the package manager gets packages.

## Summary

- Renew the list before you believe the answer. The server knows only its own repositories.
- A hold is a decision with a date. Ask who, why and until when. A hold on the newest version costs nothing today.
- A new kernel needs a restart of the server. A new library needs a restart of everything that uses it.
- Learn the exit codes: 100 from `dnf check-update` and 1 from `needs-restarting -r` are results, not errors.
- Live patching is a bridge until the next restart. It does not cover libraries or services.
- **At work this week:** on one Linux test server, list the holds and the services that still use old files. Can you name a reason for each line?

## References

- *Automatic updates*, Ubuntu Server documentation: https://ubuntu.com/server/docs/how-to/software/automatic-updates/
- *apt-mark*, Debian manual pages: https://manpages.debian.org/trixie/apt/apt-mark.8.en.html
- *DNF command reference*, DNF documentation: https://dnf.readthedocs.io/en/latest/command_ref.html
- *DNF needs-restarting plugin*, dnf-plugins-core documentation: https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html
- *DNF versionlock plugin*, dnf-plugins-core documentation: https://dnf-plugins-core.readthedocs.io/en/latest/versionlock.html
- *Canonical Livepatch*, Ubuntu: https://ubuntu.com/security/livepatch
