# S06-L01 — Where patches come from, and when they stop

## Overview

A patching team does not choose the day on which a patch appears. The maker does. In this lesson you learn who publishes patches, on which days, and what to do when a maker stops. At the end you can put a year of patches on one page.

## Learning objectives

- **VG101-S06-O1** Identify patch sources, release cycles and end of support

## 1. Four messages on one morning

It is Monday 1 February 2027, 08:30, at Gulf Meridian Bank. Mariam Qasim, who leads vulnerability management, has a planning meeting at 09:30. Four messages arrived since Friday. All four notices are invented. They are an exercise for this lesson only. The labs of Sessions 06 and 07 do not use them.

| Message | From | What it says | Computers |
|---|---|---|---|
| 1 | Microsoft | A new update for Windows Server, published on Friday 29 January, outside the usual day. It closes one flaw rated High | 426 servers |
| 2 | Microsoft | A preview of next month's Windows 11 update. No security content | 1,790 workstations |
| 3 | Ubuntu | A security notice for one package. Rated Medium | 24 web servers |
| 4 | The maker of a label-printing program | "Support for version 6 ends on 30 April 2027" | 4 workstations |

One of the four needs a decision today. One can be used for a test and may otherwise wait. One goes into the normal plan. And one looks like nothing, although it needs the longest preparation of all.

Which is which? The number of computers does not tell you. You need to know three things about each message: **who is speaking, what kind of release it is, and what happens if you do nothing.** Decide for yourself now. You will find the answers at the end of section 4.

## 2. Who publishes patches

A **patch source** is the organisation that makes and publishes the patches for a product, together with the place where it announces them. A bank with a few thousand hosts has many. It helps to sort them into four kinds.

| Kind of source | Examples at the bank | Where the news appears | Who installs |
|---|---|---|---|
| Maker of an operating system | Microsoft | Monthly release notes and update guide | The bank's teams |
| Linux distribution | Ubuntu, Debian, Red Hat | A security notice for each package | The bank's Linux team |
| Maker of one program or one device | Browser, Java, VPN gateway, router | The maker's own security page or mailing list | Different teams, often by hand |
| A supplier who runs the system for you | The 120 vendor-managed servers | A letter or a report from the supplier | The supplier |

A Linux **distribution** is a complete Linux system from one publisher, with its own packages. This has a practical effect. If the web server program on an Ubuntu host has a flaw, the patch normally comes from Ubuntu, and not from the people who write the web server program. Ubuntu explains it in one line: its developers "issue an Ubuntu Security Notice when a security issue is fixed in an official Ubuntu package". A program that somebody installed in another way is not covered. Then you must follow its maker yourself.

A **security advisory** is the maker's public text about one or more flaws: which versions are affected, and which version has the repair. Makers use different names for it: notice, bulletin, alert. Red Hat, for example, publishes three kinds of texts about its updates: one kind for security, one for ordinary errors, and one for improvements. A team that reads only the word "update" will mix them.

### Two rules for every source

**Get the patch from the maker's own channel.** A friendly website that offers the "same" file is not a source. The US guide for patch management, NIST SP 800-40, says that a patch's "authenticity and integrity should be confirmed" before it is tested or installed. In plain words: it comes from the maker, and nobody has changed it. Good patching tools check the maker's digital signature for you. When somebody copies a file by hand, somebody must do this check by hand too.

**Have a named reader for every source.** The bank's large sources reach its tools automatically. The small ones do not. For each program without a tool, write down one person who reads the maker's page, and how often. A source that nobody reads is the same as no source. Name a deputy too, because makers also publish during your holidays.

## 3. The day of the release

A **release cycle** is the rhythm in which a maker publishes. Some makers have fixed days, and some publish whenever a repair is ready.

| Source | Rhythm |
|---|---|
| Microsoft, Windows | Monthly security update: second Tuesday of the month. Optional preview: fourth week. Extra releases when needed |
| Ubuntu, Debian, Red Hat | On any day, one notice at a time |
| Oracle (databases, Java) | Large update four times a year: the third Tuesday of January, April, July and October. Since May 2026 also a smaller security update in the other months |
| Google Chrome, stable channel | A new main version every two weeks, with a refresh every week |
| VPN gateways, firewalls, routers | Different for each maker. Often no fixed day |

You met the second Tuesday in Session 01, as Patch Tuesday. Be careful when you work out the date. The second Tuesday is not always "the Tuesday of the second week". In June 2027 the first day of the month is a Tuesday, so Patch Tuesday is already on 8 June. In January it was the 12th.

Look at the hour as well. Microsoft typically publishes at 10:00 in the morning, Pacific Time. In the Gulf this is 22:00 in winter and 21:00 in summer, on the same Tuesday. So nobody in Abu Dhabi can install a new update in the office hours of Patch Tuesday. The first possible working day is Wednesday. The bank calls the Tuesday **day 0**: the day from which it counts the time for a fix.

### Three Microsoft releases that people mix up

- The **monthly security update** is cumulative: it contains the earlier repairs as well. If a server missed two months, you install only the newest one.
- The **preview update** comes in the fourth week. It is optional and has no security content. Microsoft offers it so that companies can try next month's other changes early.
- An **out-of-band update** comes outside the calendar, because a problem cannot wait. It is also cumulative. It may close a flaw, but it may also repair something that the last monthly update broke. Read which of the two it is, because this changes the hurry.

Out-of-band updates are not as rare as their name suggests. For Windows Server 2025, Microsoft published them in September, October, November and December 2026. A yearly plan without free space for them is only a wish.

### Read three things in the notes of an update

The notes of an update are often long. For planning, you need only three places in them.

1. **What it closes.** The list of flaws, each with its rating. This gives you the class.
2. **What is known to go wrong.** Makers publish a list of known problems, and they add to it in the days after the release. Look again on the day before your first large group.
3. **What must be there before.** Some updates need an earlier one, more free space on the disk, or a certain version. If you find this out at 02:00, the night is lost.

Write the three answers in the plan, one line for each. The people who install the update will thank you.

### What the rhythm does to your work

A fixed day lets you prepare: people, test systems, dates. This is a real advantage. A source without a fixed day needs another habit. The bank's Linux team looks at new notices every working day, and starts from the priority class of Session 05.

The class then chooses one of three **runs**. A run is the way in which one update travels through the bank.

| Class of the update | Fix verified within | Run at the bank |
|---|---|---|
| P1 | 3 days | Emergency run: nights and weekends, by phone |
| P2 | 14 days | Fast run: two nights a week |
| P3 and P4 | 30 and 90 days | Standard run: one planned window a week for each group |

One update can have different classes on different hosts. The bank does not divide an update. It takes the highest class that the update has on any host, and the whole update travels with this class. This is the bank's choice. It moves some hosts faster than necessary, and it keeps the plan simple.

So the release cycle tells you *when a patch appears*, and the class tells you *how fast it travels*. A High flaw in an out-of-band update is not automatically an emergency. A Medium flaw in a monthly update is not automatically slow.

## 4. The day on which patches stop

Every product has an **end of support**: the date after which the maker no longer publishes security updates for a version. The host works on the next morning exactly as before. Nothing on the screen changes. But new flaws are still found, and nobody repairs them.

### Read the date for your version and your edition

Here are some dates from the makers' own pages, for systems that the bank has.

| Product | Security updates end | Remark |
|---|---|---|
| Windows Server 2016 | 12 January 2027 | Already past. Three more years can be bought |
| Ubuntu 22.04 LTS | May 2027 | Standard support. Longer coverage can be bought |
| Windows 11 24H2, Enterprise | 12 October 2027 | The Pro edition of the same version ended on 13 October 2026 |
| Debian 12 | 30 June 2028 | Now in long-term support, by a separate team |
| Windows Server 2019 | 9 January 2029 | In its last phase: security updates only |
| Red Hat Enterprise Linux 8 | 31 May 2029 | Red Hat says that its future dates may change |

Three things in this table surprise people:

1. **The edition counts.** Two laptops show "Windows 11 24H2". One is Enterprise and still gets updates. The other is Pro and does not. The inventory needs a column for the edition.
2. **"Extended" is not "ended".** Many Microsoft products have a first phase, called mainstream support, and then a phase of extended support. In the extended phase, security updates still come. Windows Server 2019 is in this phase.
3. **Paid support has an end too.** Microsoft sells **Extended Security Updates** for some old products: security updates after the end of support, for a price and for at most three years. This buys time. It does not solve the problem.

### Count backwards

An end date is useful only if you turn it into a start date. Take the bank's 16 web servers with Ubuntu 22.04. Standard updates end in May 2027. Suppose that the Linux team wants to finish by 30 April. It needs:

- 4 weeks to test the internet banking application on the new version;
- 4 weeks to change the servers, 4 each week;
- 3 weeks of reserve, because something always goes wrong.

That is 11 weeks. Eleven weeks before Friday 30 April is **Friday 12 February**. The end date sounds far away in January. The start date is almost here. If the team cannot start, it must ask now for the money for longer coverage, and not in May.

The bank uses this simple rule: *twelve months before an end date, the service owner gets a letter, and the letter asks for a decision and a date.* The number twelve is the bank's choice.

### Back to the four messages

- **Message 1 needs a decision today.** It is an out-of-band update with a High flaw, and day 0 was Friday. Mariam must find the class on the most important hosts. On a host that is rated Critical, it is P2. So the update goes in a fast run.
- **Message 2 may be used for a test.** It is a preview without security content. The 40 people of the IT pilot can try it. The other workstations wait for the monthly update.
- **Message 3 goes into the normal plan.** A Medium flaw on web servers that are rated Critical is P3, because no control stands on the path to it. The next standard run is fast enough.
- **Message 4 needs the longest preparation.** Nothing is broken, and the notice has no severity. But after 30 April nobody repairs this program. A replacement must be chosen, bought, tested and installed.

## 5. One page for the whole year

You do not need a special tool for this. The bank has one table, with one line for each source.

| Column | Example: monthly Windows update | Example: VPN gateway |
|---|---|---|
| Source and channel | Microsoft; the patching console | The maker; security page and mailing list |
| Named reader | Server team lead | Network security, one named person and a deputy |
| Rhythm | Second Tuesday; extra releases possible | No fixed day |
| Who installs, and with what | Server team, patching console | Network security, by hand |
| End of support | One date for each version | One date for each model |
| Last looked at | Date | Date |

The last column is the most honest one. If nobody has looked at a source for four months, the table shows it.

What does **not** belong on this page? How the tools download and install the updates. This is the subject of Session 07, for Windows, for Linux and for other programs. Here you decide what must be moved, when and by whom.

## Worked example

### Finding

Message 4: support for version 6 of a label-printing program ends on 30 April 2027. The program is on four workstations in the mail room of the Abu Dhabi office. No scanner reports a flaw in it today.

### Evidence

- The maker's letter gives the date and says that version 7 needs a new licence.
- The software list shows four installations. The mail room prints about 300 labels a day.
- No update tool at the bank covers the program. The maker's last security update came in September 2026.
- **Not confirmed:** whether version 7 works with the mail room's label printers. The letter does not say it. **Next evidence:** a test of version 7 with one printer, and the maker's list of printers.

### Decision

This is not a finding with a priority class, because there is no flaw yet. It is a planned replacement with a fixed end. The owner of the mail room must choose before the date: version 7, another program, or no program.

### Action

Mariam writes to the service owner on 1 February. She names the date, the four computers and the three choices, and asks for a decision by Friday 26 February. The Endpoint team gets a request for one test.

### Check

On 26 February, Mariam looks for a decision with a name and a date. On 3 May, the first working day after the end date, the software list must show no installation of version 6. If one remains, it needs an approved exception and protection.

## Knowledge check

1. A colleague says: "We patched every Windows server in January, so the update of Friday 29 January can wait until Patch Tuesday in February. It will be included there anyway." What is right in this sentence, and what is missing?

Answer: It is right that updates are cumulative, so the February update will include the repair. What is missing is the reason for the extra release. If it closes a flaw that is P2 on some hosts, the 14 days started on 29 January and end on 12 February. The update of 9 February would leave only three days for all rings.

2. Two servers run the same web server program. On one it came with Ubuntu; on the other a developer installed it from the program's own website. Why does the bank need two lines in its source table?

Answer: Because two different publishers repair them. Ubuntu's notices and updates cover only the package from Ubuntu. For the other server, somebody must follow the program's own website and install the new version, or replace it with Ubuntu's package.

3. A manager reads "extended support until 2031" and asks if the system must be replaced this year. What do you say?

Answer: Not for this reason. Security updates still come in extended support. Write the end date into the table and count backwards from it, so that the replacement starts in time.

## Key terms

- **Cumulative update** — An update that holds all earlier updates of the same product, so that only the newest one is needed.
- **Day 0** — The day from which the bank counts the time for a fix; for a monthly Microsoft update it is Patch Tuesday.
- **Distribution** — A complete Linux system from one publisher, such as Ubuntu, Debian or Red Hat Enterprise Linux, with its own packages.
- **End of support** — The date after which the maker no longer publishes security updates for a version.
- **Extended Security Updates** — Security updates that Microsoft sells for some products after the end of support, for a limited time.
- **Out-of-band update** — An extra update that a maker publishes outside its normal calendar because a problem cannot wait.
- **Patch source** — The organisation that makes and publishes the patches for a product, together with the place where it announces them.
- **Preview update** — An optional update without security content that lets companies try next month's other changes early.
- **Release cycle** — The rhythm in which a maker publishes its updates.
- **Run** — The way in which one update travels through the bank: standard, fast or emergency.
- **Security advisory** — A maker's public text about one or more flaws, with the affected versions and the version that has the repair.

## Summary

- Sort your sources into four kinds, and give each source a named reader.
- Learn the rhythm of each source, and keep free space for extra releases.
- The release cycle says when a patch appears. The priority class says how fast it travels.
- Turn every end of support into a start date by counting backwards.
- **At work this week:** choose one program that no tool updates. Find its maker's security page, its last security update and its end of support.

## References

- *Update release cycle for Windows clients*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle
- *Windows Server release information*, Microsoft Learn: https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info
- *Ubuntu Security Notices*, Canonical: https://ubuntu.com/security/notices
- *Ubuntu release cycle*, Canonical: https://ubuntu.com/about/release-cycle
- *Critical Patch Updates, Critical Security Patch Updates, Security Alerts and Bulletins*, Oracle: https://www.oracle.com/security-alerts/
- *Guide to Enterprise Patch Management Planning*, NIST SP 800-40 Rev. 4: https://csrc.nist.gov/pubs/sp/800/40/r4/final
