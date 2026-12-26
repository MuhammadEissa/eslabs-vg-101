# S07-L05 — Automation that knows when to stop

## Overview

A script can patch 300 servers in one night. It can also break 300 servers in one night. The difference is a few lines that say when to stop. In this lesson you plan such lines, you test them with small numbers, and you meet a stop rule that looks right and never stops.

## Learning objectives

- **VG101-S07-O5** Automate patching with safe stops

## 1. The rule that did not stop

A fictional online shop, Palm Market, has 40 web servers. A script updates them in groups of 10, one group after the other. Its author has built in a protection: *"Stop if more than 20 per cent of a group fail."*

One night the new package has a problem. On every fifth server, the shop page does not come back. The table shows the servers that failed.

| Group | Servers | Failed |
|---|---|---|
| 1 | 10 | 2 |
| 2 | 10 | 2 |
| 3 | 10 | 2 |
| 4 | 10 | 2 |

Does the script stop? How many servers are broken in the morning? And how many would be broken with the rule "stop if *one* server fails"?

Two of ten is exactly 20 per cent. The rule says *more than* 20. So the script does not stop, not after group 1 and not later. In the morning, 8 of 40 servers are broken, and the script reports: "Finished. No group went over the limit." Each line of this report is true.

With the rule "stop if one fails", the script ends after group 1. Two servers are broken, 8 are new, and 30 are untouched. A person looks at two servers in the morning, and the shop runs.

This is not an invented detail. Ansible, a widely used automation tool, has a setting with exactly this behaviour. Its documentation says that the percentage "must be exceeded, not equaled".

Two lessons before we begin. A stop rule must be tried with small numbers. And a limit is a decision about damage: *how many broken servers can we carry until somebody wakes up?*

## 2. What automation does, and what it does not

**Automation** here means that a tool runs the steps that a person would type: check, install, restart, look. It is faster, and it does not forget step 6 at 03:30. For 300 servers it is the only way.

But automation does not know what "working" means. A person who sees strange colours on the screen stops and thinks. A script goes on. It repeats good work and bad work with the same speed. So everything that a careful person would notice must be written down as a test before the night.

There are three kinds of steps, and they need different care:

| Step | If it fails | Can the script go on? |
|---|---|---|
| Reading: version, free space, last start | Nothing is broken | It leaves this server out and says so |
| Changing: install, restart | One server may be broken | Only within the limit |
| Judging: does the service work? | Perhaps all the next ones will be broken too | No. Stop at the first one, in every batch, and call a person |

The third kind is missing in most first scripts. They check whether the *installation* ended well. They do not check whether the *shop* works.

## 3. Safe stops

A **safe stop** is a point at which the automation ends by itself, leaves everything in a known state and tells a person. It has five parts. If one is missing, it is only a hope.

1. **A test before the change.** Is there enough free space? Is the backup from tonight? Is a restart still open from last time? Is the service healthy *now*? If a server is already sick, you do not want to be blamed for it, and you do not want to hide it.
2. **A small first batch.** A **batch** is the group of servers that is changed at the same time. Begin with one server. Then a few, then more. The first batch should cost little and show much.
3. **A test after the change.** The server is back within a fixed time, it runs the new version, and the service answers a real request.
4. **A limit.** How many may fail before everything stops. Write it as a number of servers, not only as a percentage.
5. **A name.** Who gets the message, who may start the run again, and who may decide to go back.

### How large is the first batch?

Think of the worst case: every server in the batch breaks. Can the service live without them? For four servers that share the work, where three can carry it, the batch is one. Not two.

A pattern that many teams use is 1, then 10 per cent, then larger steps. For 40 servers this could be 1, 4, 10, 25. If the first one fails, 39 are untouched. If a fault appears only in one of ten servers, the first batch may not show it. The second may. So early batches should not contain only simple servers. You learned about good test groups in Session 06.

### How long do you wait?

Some problems appear at once: the service does not start. Others need an hour: the memory fills slowly. Others need a morning, when 200 people sign in. A script with batches every ten minutes sees only the first kind. So put a longer pause after the first large step, at best one working day. The rings of Session 06 are nothing else than batches with a long pause and a person in between.

Rings and safe stops do not replace each other. The ring decides which servers go *this week*. The batches and stops work *inside* one night.

### What counts as a failure?

This question decides if your limit works. Count as failed:

- the installation ended with an error;
- the server did not come back within the fixed time;
- it came back with the old version;
- the service test failed;
- **the script could not reach the server or read the result.**

The last one is the most important. An unreachable server is easily dropped from the list, and then it is missing above and below the line, as in Lesson S07-L04. In Ansible, for example, an unreachable server is taken out of the list of active servers for the rest of the run, and the limit does not count it. So compare the number of results with the number of servers, after **every batch** and not only at the end. If you started with 40 and have results for 37, the run is not finished.

### After the stop

A stopped run is not a failure of the automation. It has done its job. Now somebody must know the state: which servers are new, which are old, which are broken. The script should print these three lists when it stops, because at 03:00 nobody wants to work them out.

Then three rules help:

- **Nobody raises the limit in the night.** "Let us try 30 per cent" at 03:15 is not a decision. It is tiredness.
- **Find the cause on one server** before the run starts again.
- **Start again at the batch that failed,** not at the beginning and not with all the rest.

A half-finished night is uncomfortable. Two versions run side by side. Ask before the project begins if the application can live with this for some days. If it cannot, you need another plan: two complete groups, and a switch between them.

## 4. Read a small example

You do not have to write scripts in this course. But you should be able to read one and find its stops. This is a shortened example for Ansible. A text like this is called a **playbook**: a list of steps and the servers that they are for. **Do not run it on real servers.** It is made for reading.

```text
- hosts: webservers
  become: true
  serial: [1, 4, 10]
  max_fail_percentage: 0
  tasks:
    - name: Update the web server package
      ansible.builtin.apt:
        name: nginx
        state: latest
        only_upgrade: true
        update_cache: true
    - name: Restart the server
      ansible.builtin.reboot:
        reboot_timeout: 900
    - name: Ask for the start page
      ansible.builtin.uri:
        url: "http://{{ inventory_hostname }}/"
        status_code: 200
    - name: Is every server still in the run?
      ansible.builtin.assert:
        that: ansible_play_hosts | length == ansible_play_hosts_all | length
```

Read it from the top:

- `become: true` means that the steps run with administrator rights. Without them, a normal account cannot install or restart.
- `serial` gives the batches: first 1 server, then 4, then groups of 10 until all are done.
- `max_fail_percentage: 0` means that the run ends if more than 0 per cent of a batch have a failed task. One failed task is enough. A server that Ansible cannot reach is not counted by this limit, and the run goes on.
- The first task updates one package. `only_upgrade` means that it is not installed on servers that do not have it.
- The second restarts the server and waits up to 900 seconds, which is 15 minutes. If the server is not back by then, this is a failed task, and the limit counts it.
- The third asks for the start page and expects the answer 200, the web's code for "OK".
- The last one closes the hole in the limit. At the end of each batch it compares two numbers: the servers that are still in the run, and all the servers at the start. If one has disappeared, the numbers differ, the step fails, and the run stops. Then the message names the *healthy* servers of the batch as failed. So you still have to make the three lists.

Now look for what is missing. Compare it with the five parts of a safe stop.

There is **no test before the change**: a server with a full disk fails in the middle, and not at the beginning. The test after the change is weak: a start page may appear although nobody can pay. And each web server asks *itself* for the page. This does not show that a customer outside can reach it. Nothing checks **which version is running**. And there is **no name**: if it stops at 02:20, who hears about it?

And one more. If the package is on hold, as in Lesson S07-L02, what happens? You must find out on a test server. Do not guess. A tool may stop with an error, or it may leave the package as it is and call the server "ok".

A script does not have to be perfect. But you must know its holes, and somebody must look at these places by hand.

**What we tested, and what we did not.** We checked the spelling of this example with Ansible's own syntax check. We tried the stops with 40 invented servers on one computer, with harmless steps in place of the update, the restart and the start page. With one failed task in the second batch, the run stopped after 5 servers. With one unreachable server in the second batch and without the last step, it went on and changed the other 39. With the last step, it stopped after 5. We did not run the example on real web servers.

### Try the run without changes

Most tools have a mode that shows what would happen and changes nothing. In Ansible it is the option `--check`, in `apt-get` it is `--simulate`, and in `unattended-upgrade` it is `--dry-run`. This is a good first step. It does not prove that the restart works, because nothing is restarted. A **dry run** checks your list and your spelling. Only a real change on a test server checks the change.

## 5. Automation that you already have

Many products bring their own automation. You do not write the steps, but you still choose the stops.

| Product | What you can set | What you must add |
|---|---|---|
| `unattended-upgrades` on Ubuntu | Which sources, a list of packages to leave alone, automatic restart and its hour | A look at the log; a rule for the open restarts |
| `dnf-automatic` on Red Hat | Only report, only download, or install; all updates or security only; restart never, when something changed, or when needed | The same |
| Windows Autopatch | Rings, days between them, pause | A person who watches the first ring, and a plan for computers that already have a bad update |
| Azure Update Manager | A schedule and a maintenance window | A test of the service after the window |
| A patch console | Groups, hours, often a limit | All five parts: read what the product really stops for |

Look at the last column. The products are good at installing. None of them knows your shop page, your payroll or your ward.

Also ask one question that sounds impolite: **what happens if the automation itself is wrong or in the wrong hands?** It can change every server. That makes it as powerful as the best administrator. Three simple rules follow. Few people may change its steps, and a second person reads each change. Its account has only the rights that it needs. And there is a known way to stop it at once, which somebody has tried.

### When not to automate

- **Three special servers.** The script costs two days, and the work by hand costs one hour a month.
- **A step that needs a judgement,** such as "the doctor on duty says that it is quiet".
- **A process that does not work by hand.** Automation makes a good process fast. It also makes a bad process fast. If nobody can say what "finished" means, begin there.

## 6. A plan on one page

For each automatic run, you should be able to fill in this table. Here it is for the 40 servers of Palm Market, after the bad night.

| Question | Answer |
|---|---|
| Before the change | Free space at least 10 GB; the start page and a test order work; backup is from today. If not: leave the server out and report it |
| Batches | 1, then 4, then 10, then the rest. After the first 5 servers: wait until noon |
| After the change | Back within 15 minutes; new version is running; start page and test order work |
| Stop | At the first failure in batches 1 and 2. Later: at 2 servers in one batch that do not install the update or do not come back. A failed test of the page or the order stops the run at once, in every batch. An unreachable server counts as not back |
| Who | Message to the engineer on call. Only the head of operations starts the run again |
| At the end | New + old + broken = 40, with names |

"At 2 servers" and "more than 2 servers" are different rules. You saw it in the first section. Write "at", try it with a small example, and ask a colleague what he would do with exactly two.

Will this plan find every problem? No. But count the damage in the bad night again. The fault hits every fifth server. If the first one is good by luck, the second batch of 4 probably has a bad one. Then the run stops with 5 changed servers in place of 40.

## Worked example

### Finding

A public library uses 80 identical computers for its visitors, in 10 branches with 8 computers each. A fictional administrator updates them every month with a script. In December, a bad update of the catalogue program left all 80 without a catalogue for a morning. The script had no stop. On 11 January 2027 he asks for a better plan.

### Evidence

- The script changes all 80 computers at the same time, at 06:00. The library opens at 09:00.
- It checks one thing: the installation program ended with code 0. In December, all 80 had code 0.
- The catalogue program did not open, because a setting was lost. Every visitor saw this at once. No script did.
- A branch can work with 6 of its 8 computers.
- **Not confirmed:** how long it takes to go back. **Next evidence:** try it once on one computer, with a clock.

### Decision

The limit was not the first problem, because there was no failure in the script's eyes. The test after the change was missing. So the first new line is a real test: open the catalogue and search for one known book. The second is the batch. If the update can break everything, then at most 2 computers of a branch may change at the same time.

### Action

On Tuesday, the script updates 1 computer in the main branch. On Wednesday, it updates 1 in every other branch. On Thursday and Friday it does the rest, 2 for each branch at once. After each batch it searches for the known book. At the first failure, it stops and sends a message to the administrator. Only he can start it again.

### Check

He tests the stop before he trusts it. On one computer he changes the setting on purpose, so that the search fails. The script must stop, print the three lists and send the message. If it does not, the plan is only a text.

## Knowledge check

1. A service has six servers and needs five of them. A colleague plans three batches of two, with the rule "stop at the first failure". Which part of the plan is good, and which part do you change?

Answer: The stop rule is good. The batch is too large: while two servers change, only four carry the work. Change one server at a time.

2. At 03:10 a run stops in its second batch, because one server failed. A colleague says: "Allow one more failure, only 25 servers are left." What do you do?

Answer: Nobody changes the limit in the night. Write down which servers are new, old and broken. Find the cause on the broken one. Then the person named in the plan decides when the run starts again.

3. Your colleague did a dry run without errors and wants to change all servers tonight. What did the dry run not show?

Answer: That the server comes back after a restart, that the new version runs and that the service works. A dry run changes nothing, so it cannot show the effect of the change. Use a real change on a test server and then a small first batch.

## Key terms

- **Automation** — In this lesson: a tool runs the steps of patching that a person would otherwise type.
- **Batch** — A group of servers that the automation changes at the same time.
- **Dry run** — A run that shows what would happen and changes nothing.
- **Playbook** — In Ansible: a text with a list of steps and the servers that they are for.
- **Safe stop** — A point at which the automation ends by itself, leaves everything in a known state and tells a person.

## Summary

- Automation repeats good and bad work at the same speed. Write down what a careful person would notice.
- A safe stop has five parts: a test before, a small first batch, a test after, a limit and a name.
- "More than 20 per cent" does not stop at 20 per cent. Try each limit with small numbers.
- A server without a result counts as failed. New, old and broken must add up to the number at the start.
- Test the stop itself, on purpose, before you need it.
- **At work this week:** find one automatic job in your company and ask: what makes it stop, and who hears about it?

## References

- *Error handling in playbooks*, Ansible documentation: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_error_handling.html
- *Special variables*, Ansible documentation: https://docs.ansible.com/ansible/latest/reference_appendices/special_variables.html
- *Controlling playbook execution: strategies and more*, Ansible documentation: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html
- *Automatic updates*, Ubuntu Server documentation: https://ubuntu.com/server/docs/how-to/software/automatic-updates/
- *DNF Automatic*, DNF documentation: https://dnf.readthedocs.io/en/latest/automatic.html
- *What is Azure Update Manager?*, Microsoft: https://learn.microsoft.com/en-us/azure/update-manager/overview
