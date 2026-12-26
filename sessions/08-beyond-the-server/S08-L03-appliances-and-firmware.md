# S08-L03 — Appliances and firmware

## Overview

A firewall must get new firmware by tomorrow. The new version closes the flaw, and one important question stays open: was somebody already inside? This lesson shows you what is different when the host is a sealed device: how to prepare the change, what to check after it, and what to do when the maker gives no more firmware.

## Learning objectives

- **VG101-S08-O3** Patch network and security appliances and firmware safely

## 1. Two firewalls, and one day left

It is Thursday 7 January 2027 at Gulf Meridian Bank. The two firewalls at the border to the internet, fw-01 and fw-02, run FortiOS 7.4.6 from the maker Fortinet. A real flaw affects this version. These are its facts in the snapshot of 25 December 2026:

| Fact | Value |
|---|---|
| CVE ID | CVE-2025-68686 |
| Score | 5.9, CVSS v3.1: `AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| EPSS | 0.29499 |
| On the KEV list | since 27 July 2026 |
| Fixed in | FortiOS 7.4.7 or later |

The score looks harmless. But the flaw is on the KEV list, and the firewalls stand on the internet. By the bank's rule this is P1, and it is due on Friday 8 January.

Now read the maker's page. It says something unusual: "An attacker would need first to have compromised the product via another vulnerability, at filesystem level." In plain words: somebody first broke into such a device through an older flaw. That person left a hidden link in the files. The device was updated later, and the older flaw was closed. The link stayed. Through it, a stranger could still read files on the device. The new flaw is about this leftover.

A junior engineer says: "Good, we install 7.4.7 or later tonight, and tomorrow we close the ticket." The engineer is half right. What is missing?

Two things. First, an upgrade of a firewall is not an installation on a server. If it fails, the bank has no connection to the world, and you may not even reach the device to repair it. Second, the new version closes a hole. It does not tell you whether somebody used it, and it does not take back what that person has read. For devices at the border, the patch is the first half of the work.

## 2. What is different in a sealed device

An **appliance** is a device that a maker delivers complete: the hardware, the operating system and the program are one product. Firewalls, VPN gateways, web proxies, routers and storage systems are appliances. The software of such a device is called **firmware**: software that the maker of a device delivers for it as one piece.

You already know how the bank patches servers. Compare:

| | Server | Appliance |
|---|---|---|
| What you install | Single updates | One firmware for the whole device |
| Who can look inside | You | In most cases only the maker |
| Your scanner | Logs in and reads everything | Often sees only a version number, or guesses |
| Your EDR agent | Watches the programs | Cannot be installed |
| Your deployment tool | Installs on hundreds of hosts | Does not know the device; a person works by hand |
| If the change fails | One service stops | Everything behind the device stops |
| Who can reach it | Often only the inside | Often the whole internet: that is its job |

Read the right column again, as an attacker. The device is reachable from everywhere. It sees all traffic and often checks the passwords. No program watches it. The owner updates it rarely, because everybody is afraid of the downtime. So it is an attractive target. The US agency CISA writes of "widespread exploitation campaigns" against such border devices when their support has ended.

Firmware is not only in network devices. Every server has some too. One example is the **BIOS**, the software that starts the hardware before the operating system runs. Another is the **management controller**: a small computer inside a server with its own network connection, with which administrators can switch the server on and off from far away. Your monthly updates do not touch them. Ask who looks after them. In many companies the answer is "the person who bought the server", and that was four years ago.

## 3. Before the change: six things on the table

Most failed firmware upgrades fail before the first click. Collect six things, and do not start without one of them.

**1. The maker's advisory, read to its end.** Which versions are affected, and which one is fixed? Is a special setting or a feature needed for the attack? For our example, the page says that products that never had one feature, the SSL-VPN, switched on are not affected. The SSL-VPN lets staff reach the company network from outside through the firewall, over an encrypted web connection. *Never* is a strong word. "It is off today" is not enough, and the bank has no record of the first years. So the bank treats both firewalls as affected.

Look also at the day of the last change of the page. Our page was last changed in March 2026, and it says that the flaw is not known to be exploited. The KEV list says since July that it was exploited. Both were true on their day. The newer fact counts.

**2. The upgrade path.** Some devices cannot jump from any old version to the newest one. They need one or two steps between. The **upgrade path** is the list of versions that you must install one after the other. Makers publish it or offer a tool for it. Fortinet's page says: "Follow the recommended upgrade path using our tool". If you skip a step, the device may start with an empty or broken configuration.

**3. The right file, from the right place.** Fetch the firmware only from the maker's own site, for exactly this model. Then compare the **checksum**: a long value that is computed from the content of the file, like the digest of an image. The maker shows the value on its page. You compute it from your file. If the two are different, the file is broken or somebody has changed it, and you do not install it. Many devices also check a signature of the maker by themselves. Do not switch this check off, also not "only for tonight".

**4. The configuration, saved outside the device.** The **configuration** holds all settings and rules. For a firewall it may be the work of ten years. Save it, copy it to a safe place outside the device, and open the copy: is it complete? It holds secrets, so protect it like a password list.

**5. A way in that does not go through the device.** If the firewall does not start, the network behind it is gone, and so is your remote session. You need a person on site, or a separate management connection that works without the firewall. Test it *before* the change. Also have the contract number and the phone number of the maker's support on paper. A page on a server that you cannot reach does not help you.

**6. A window, a way back and a decision time.** Session 06 taught them: the time needed for the way back, the point of no return, and the pair of devices that is changed one after the other. This lesson does not repeat them. Only one difference: read in the maker's notes whether the way back is possible at all. Some new versions change the form of the configuration, and the old version cannot read it. Then your way back is the *saved* configuration together with the old firmware, and not only a click on "previous version".

## 4. During the change: one of the pair, and the active version

Important devices often come as a pair. One works, and the other waits or shares the work. The maker's guide tells you the order. Read it. The guide for NetScaler, the product behind the bank's VPN gateways, says: "Upgrade the secondary node first and then the primary node." The *secondary node* is the one that waits. So the working device stays in service while the first one is changed.

Between the two devices, stop and test. Can staff sign in? Does internet banking answer from outside? Does the device write its logs? If the first one is not healthy, the second one stays as it is, and you still have a working service.

For a short time the two devices run different versions. Do not leave them like this over a weekend "because it works". Some functions of a pair need the same version on both. A pair in which one half is old also has the flaw on one half, and nobody can say which half will work tomorrow.

### Installed is not active

Many devices have two places for firmware. The new version goes into the free place, and the device starts from it later. This is good for the way back. It is also a trap: the console says "new version installed", and the device still runs the old version from the other place.

So the bank takes its evidence for an appliance from the **device's own status page**, after the restart. It must show a version that is at least the fixed one, and it must show this version as **active**. Do it for each device. A file name, a ticket or the maker's e-mail is not evidence.

## 5. After the change: look for an earlier break-in

Now the second half. Between the day on which attackers began and the day of your patch, the flaw was open. For a device at the border, on the KEV list, you must ask: **did somebody use it?**

New firmware does not answer the question. In our example it is the whole story: devices were patched, and the attacker's link stayed. You check four things. They need no special skill, and they need the saved configuration from step 4.

1. **Accounts.** Is there an administrator account that nobody knows? Was one changed on a day without a change record?
2. **Rules and settings.** Compare the current configuration with a saved one from before. Is there a new rule, a new VPN user, a new address to which logs are sent?
3. **Logs.** Did somebody sign in at an unusual hour or from an unusual address? Are there days without any log? The logs must be on another system, because an attacker on the device can delete the ones there.
4. **The maker's advice.** For serious flaws, makers publish what to look for, and sometimes a check tool. Use it.

If you find something, or if you cannot exclude it, this is no longer a patch task. Call the team for security incidents, and do not restart or clean the device before they say so: you would destroy the traces. Session 09 goes through such a case hour by hour.

**Change what the device knew.** A firewall or VPN gateway knows secrets: passwords of administrators, keys, sometimes the account with which it asks the directory. If a stranger could read files, the patch does not make them secret again. New passwords and keys are part of the fix. List them before you start, because one forgotten service account can stop the sign-in of a whole company on the next morning.

So the honest text of the ticket for fw-01 and fw-02 has three lines and not one: firmware active on both; check for an earlier break-in done, with result; secrets changed. The first line is P1 and due on 8 January. It is a mistake to hold back the patch until the other two are finished. It is also a mistake to close the ticket after the first.

## 6. When the maker gives no more firmware

The bank has 14 routers in its branches, model BR-2, from an invented maker. Their support ended on 30 September 2026. They work well. Nothing on them is broken. And no future flaw in them will ever be repaired.

For a server without support you sometimes find a way to wait. For a device at the border, waiting is worse: it stands on the internet, and nothing stands before it. The US agency CISA wrote an order about this, BOD 26-02. It binds only federal civilian agencies in the United States, not a bank in Dubai. Its steps are a useful picture of what careful people do:

| Within | The agencies must |
|---|---|
| At once | Update devices that still have support but run software without support |
| 3 months | Report which devices of CISA's list they have |
| 12 months | Remove the listed devices whose support has ended by then; report all others without support |
| 18 months | Remove all identified devices at the border without support |
| 24 months | Have a process that finds such devices all the time |

You see an order: **know, replace, keep watching**. For a device whose own support has ended, "patch" does not appear, because there is no patch.

What can the bank do until the new routers arrive? Make the target smaller. The page with which administrators control the router should answer only the bank's own management network, and never the internet. Functions that nobody uses are switched off. The logs go to another system. All this lowers the risk. It does not close the finding, and it needs an **exception**: a written permission not to follow a rule in one named case, with a reason, a name and an end date. And the replacement is a project with money and a date, not a wish.

The best moment for this problem is the day of the purchase. Ask the maker three questions: until which date will you give security updates for this model? How do you tell us about flaws? How do you deliver firmware, and can we check it? A cheap device whose support ends in two years is not cheap.

## Worked example

The flaw and the product in this example are invented.

### Finding

On Monday 18 January 2027 a server maker publishes a flaw in the management controller of its servers. Somebody who can reach the controller over the network can switch the server off without a password. The bank's three backup servers, GMB-BKP01 to GMB-BKP03, are this model. The score is 8.6, v3.1. EPSS is 0.01, and the flaw is not on the KEV list.

### Evidence

- The server scan reports nothing. It reads Windows and does not see the controller. The Server team finds the version by hand, on the status page of each controller. All three are older than the fixed one.
- The controllers have their own addresses in the data centre network. A test shows that any server there can open their sign-in page.
- The hosts are internal and rated Critical. High and internal gives P3, and Critical raises it to P2: due on 1 February.
- The maker's notes: the controller restarts for five minutes, and Windows goes on running. No step between the versions is needed.
- **Not confirmed:** whether other servers have the same controller. The list of hosts does not hold this fact.

### Decision

The firmware goes in on Tuesday night, 26 January, one server after the other, when no backup is running. On Friday 22 January, after the 3 working days of a normal change, the network team already limits the sign-in pages to the computers of the administrators. This does not change the class. It helps against this flaw and against the next one.

### Action

The Server team fetches the file from the maker and compares its checksum. It saves the settings of each controller. It installs the firmware on GMB-BKP03, checks it, and then does the other two. One person stands in the data centre, because a failed controller cannot be repaired from outside. Way back: the earlier firmware, which the maker allows for this version.

### Check

The status page of each controller shows the fixed version as active. The next night's backup is complete on all three servers. From another server, the sign-in page does not open any more. The list of hosts gets a new column, "management controller", and the Server team fills it until the end of February. If the column shows more servers of this model, each one is a new finding.

## Knowledge check

1. The console of a VPN gateway shows "new version installed". Why can you not close the finding yet?

Answer: Many devices have two places for firmware. The device may still run the old version from the other place. The proof is the device's own status page after the restart: the fixed version is there and is shown as active, on each device of the pair.

2. A flaw in your firewall was attacked for three weeks before you installed the fixed firmware. Which two tasks remain after the upgrade?

Answer: Look for signs of an earlier break-in: unknown accounts, changed rules, strange sign-ins, missing logs. And change the secrets that the device knew, because new firmware does not make a stolen password secret again.

3. A router gets no more firmware from its maker. The network team has limited its management page to the internal network. Is the finding closed?

Answer: No. The step makes an attack harder, but future flaws in the router will never be repaired. The finding needs an exception with an owner and an end date, and a dated plan for the replacement.

## Key terms

- **Appliance** — A device that a maker delivers complete, with hardware, operating system and program as one product.
- **Firmware** — Software that the maker of a device delivers for it as one piece.
- **BIOS** — The software that starts the hardware of a computer before the operating system runs.
- **Management controller** — A small computer inside a server with its own network connection, with which administrators control the server from far away.
- **Upgrade path** — The list of versions that you must install one after the other to reach the newest one.
- **Checksum** — A value computed from the content of a file, which shows whether the file was changed.
- **Configuration** — All settings and rules of a device or a program.

## Summary

- An appliance is one sealed product. No agent watches it, and people update it by hand.
- Before the change: the advisory, the upgrade path, the checked file, the saved configuration, a second way in, and a way back.
- "Installed" is not "active". Read the status page of each device after its restart.
- For a border device on the KEV list, also look for an earlier break-in, and change the secrets that it knew.
- This week: write down the model, the version and the end of support of every device between your company and the internet.

## References

- *SSL-VPN Symlink Persistence Patch Bypass* (FG-IR-25-934), Fortinet: https://fortiguard.fortinet.com/psirt/FG-IR-25-934
- *Upgrade a high availability pair*, NetScaler: https://docs.netscaler.com/us/en/citrix-adc/current-release/upgrade-downgrade-citrix-adc-appliance/upgrade-downgrade-ha-pair.html
- *BOD 26-02: Mitigating Risk From End-of-Support Edge Devices*, Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices
- *Platform Firmware Resiliency Guidelines* (SP 800-193), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/193/final

Credits: CVSS is owned by FIRST and used by permission. EPSS is published by the EPSS Special Interest Group at FIRST. This product uses the NVD API but is not endorsed or certified by the NVD. CISA does not endorse this course.
