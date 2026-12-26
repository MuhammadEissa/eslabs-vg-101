# S01-L02 — The lifecycle and its handovers

## Overview

A ticket is waiting in front of Mariam Qasim at Gulf Meridian Bank. The patching tool says "Installed", and the Server team asks her to close it. Should she? The answer depends on what each stage of the work must hand to the next, and that is the subject of this lesson.

## Learning objectives

- **VG101-S01-O2** Describe the lifecycle and what each stage hands to the next

## 1. "Installed" is not "finished"

Faisal Darwish and his Server team have worked late. The console of their patching tool, the screen from which they control it, shows a green tick beside a file server. Faisal writes in the ticket: "Update installed. Please close." He is honest, and he is tired. He has many other servers to do.

Mariam can click "Close". The number of open tickets goes down, and the monthly report looks better. Or she can ask one question: "Has the server restarted since the installation?"

If she asks, she may look like a person who does not trust her colleagues. If she does not ask, the bank may believe that a flaw is gone when it is not.

A good programme takes this choice away from her. It does not depend on how brave Mariam feels on a Wednesday morning. It says in advance: *the fixing team hands over this evidence, and the checking team closes the ticket when it has seen that evidence.* Then the question is not an insult. It is step six.

That is what a lifecycle is for. The **vulnerability management lifecycle** is the repeated cycle of stages that takes a vulnerability from unknown to proven fixed. You will meet other drawings of it, with more or fewer stages. This course uses six stages of its own, because each one ends with something that you can hold in your hand.

## 2. Six stages

| Stage | The question it answers | What it hands to the next stage |
|---|---|---|
| 1. Know | What do we own, and who answers for it? | A list of hosts with owner, importance and exposure |
| 2. Find | What may be wrong with it? | Findings, and an honest note of what was not looked at |
| 3. Check | Is the finding true here? | Confirmed findings with evidence, grouped by the fix they need |
| 4. Decide | What do we do, and what comes first? | A decision, a priority, an owner and a due date |
| 5. Fix | How do we change it safely? | A completed change, with the evidence that it happened |
| 6. Prove | Is it really gone? | A closed finding, or a finding that goes back |

After stage 6, the cycle starts again. New hosts arrive, new flaws are published, and yesterday's true answer becomes old.

**1. Know.** An **asset** is anything the organisation owns or uses that has value and needs protection: a host, an application, a cloud service. An **asset inventory** is the list of those assets, with the facts you need to look after them. If a server is on no list, nobody plans to scan it, and nobody knows whom to ask for a restart. Every later stage inherits the mistakes of this one. Session 02 builds this list.

**2. Find.** Most findings in this course come from a scanner. Others come from a vendor's notice, a test, a supplier or a colleague. This stage must hand over two things, and people often remember only one. The first is the list of findings. The second is the list of gaps: hosts that did not answer, logins that failed, networks that nobody scanned. "No findings" and "not looked at" look the same in a report, unless somebody writes the difference down. Session 03 teaches this. And the rule from the first lesson stands: scan only machines you own or are authorised in writing to test.

**3. Check.** **Validation** is the work of confirming or rejecting a finding from evidence. A scanner compares signs, such as a version number, with a list of known problems. Signs can mislead. A finding that says something is wrong when it is not is a **false positive**. If you send false positives to an administrator, the first one costs an hour. The tenth one costs you their trust. This stage also groups the work. Two hundred findings may need one single update. An administrator wants to receive one request, not two hundred. Session 04 is about this stage.

**4. Decide.** The first lesson named the possible answers: remove the vulnerability, reduce the harm, or knowingly keep the risk. Somebody must choose one, give it a priority and set a date. The **due date** is the last day on which the work can be finished and still be in time. A decision that has no date is only an opinion. A decision to wait is also a decision. It needs a name and a reason in the same way. Session 05 gives you a rule for this.

**5. Fix.** The team that runs the system makes the change. It tests the change first, installs it at an agreed time and has a plan to go back. The way back is called a **rollback**: the prepared steps that return a system to its earlier working state if a change fails. Sessions 06 to 08 cover this stage, because it is the largest and has the most ways to go wrong.

**6. Prove.** **Verification** is the check, after a change, that the vulnerability is really gone. A second scan can show it. So can facts read from the host itself: the version it runs now, and the time it last started. This check should not rest on the word of the person who made the change. The reason is not distrust. A person who has just finished a job expects that it worked, and is not looking for signs that it failed.

**What makes it a cycle.** Three different things start the work again:

- **The calendar.** Scans and updates come at regular times. Microsoft, for example, publishes its monthly security update on the second Tuesday of each month. People call that day **Patch Tuesday**.
- **An event.** A vendor publishes an urgent fix on a Friday. A warning says that a flaw is being used in attacks. Nobody can wait for the next planned scan.
- **A return.** Stage 6 finds that a fix did not work, and the finding goes back to an earlier stage.

A programme that follows only the calendar is too slow in an emergency. A programme that follows only events is always in an emergency.

## 3. The handover is the weak point

Inside one stage, one team does what it knows. Between two stages, work passes from one team to another. That is where it gets lost. A **handover** is the moment when one stage gives its result to the next, with everything that the next stage needs to continue.

You can test a handover with one question: **can the receiver start work without asking anything?** If the receiver must write back "which server?" or "by when?", the handover failed.

Here is the same handover from *Decide* to *Fix*, written twice.

```text
Version A
To: Server team
Subject: Critical vulnerabilities
Please see the attached scan report (214 pages) and patch.

Version B
To: Server team
Subject: GMB-APP07: install update UPD-2026-12-B by Friday 8 January 2027
Why:       The server runs a version with a flaw rated High.
Confirmed: Version read from the host on Monday 14 December 2026.
Do:        Install the update. A restart is needed.
Agreed:    The service owner accepts up to 60 minutes of downtime.
Done when: The new version is shown on the host, and the last start
           time is later than the install time.
Questions: Mariam Qasim
```

Version A took one minute to write. The Server team may need half a day just to find out what it asks for. Version B took ten minutes. The team can put it in the plan immediately. Look at the line "Done when". It tells the team, before they begin, what evidence stage 6 will want. Nobody will feel insulted when Mariam asks for it later.

These handovers break in ways that you can learn to recognise:

| Between | What goes wrong | What you see later |
|---|---|---|
| Know and Find | A new network is never given to the scanning team | Clean reports, and a server that nobody has ever scanned |
| Find and Check | Failed scans are not reported | "We have no findings on that server", because nobody could log in to it |
| Check and Decide | Findings arrive without their asset's importance | A test server is fixed before the payments server |
| Decide and Fix | No fix, no owner or no date | Tickets that everybody has seen and nobody has started |
| Fix and Prove | "Done", with no evidence | The same finding returns in the next scan |
| Prove and Know | A replaced server stays on the list | Work is planned for a machine that no longer exists |

Read the third column again. In every row, the problem becomes visible after the stage that caused it. If the same finding keeps coming back, people blame the Fix team. The real cause may be a missing line in a handover. So when something fails, look one stage earlier before you look for a person.

## 4. How the cycle meets a normal patch month

The last lesson said that vulnerability management and patch management meet at the request, the change and the proof. Those are the last three stages: *Decide* sends the request, *Fix* makes the change and *Prove* gives the proof.

But patch management does not wait for a list. When a maker publishes its monthly updates, the patching team starts its plan for every server that needs them. Nobody has to find each missing update first. This is **routine patching**: installing regular updates on a fixed plan, before anyone asks for them.

Routine patching helps a vulnerability programme more than any other habit. It removes ordinary findings before anybody has to discuss them. If the monthly plan works, the lifecycle can spend its attention on the special cases:

- the host where the routine update failed,
- the flaw that cannot wait for the plan,
- the system that has no fix at all,
- the software that is not in the plan.

If the monthly plan does not work, all of its failures arrive in the vulnerability list as separate findings. Then people try to solve a planning problem with tickets, one host at a time. When you see an enormous list, first ask how many of the findings are simply last month's updates.

NIST's patching guide suggests that you prepare for several situations before they happen. Its examples are routine patching, emergency patching, emergency mitigation, and assets that cannot be patched. The six stages of this course fit all four. What changes is the speed, and who must be on the telephone.

## 5. See the cycle in your own organisation

You do not need new software to use this lesson. You need one finished ticket and thirty minutes. This tracing works in any organisation:

1. Pick one finding that was closed last month.
2. Write the six stage names on a page.
3. Beside each one, write who did it, on which date, and what they handed over.
4. Mark every place where you have to guess.

The guesses are your answer. Look first at *Check*, *Decide* and *Prove*. Tools do part of *Find* and *Fix*, and tools leave records. The other three stages happen in people's heads. Somebody did decide, but perhaps nobody wrote it down. Somebody may have looked, but there is no evidence.

Then measure one more thing: the days between the stages. Suppose that a finding took 40 days from the first scan to closure. You may discover that the installation took 2 days, the approval took 3, the checks took 5, and the ticket waited 30 days before anyone owned it. If you had only asked the patching team to work faster, you would have worked on 2 days out of 40.

**Three shortcuts to refuse.** People under pressure will suggest each of these. Each removes a stage and hides the damage.

- *"Send every finding straight to the administrators."* This skips *Check* and *Decide*. The administrators then do that work without the information that you have, or they do not do it at all.
- *"Close the ticket when the tool says installed. We will see it again if it failed."* This skips *Prove*. The next scan may well show the finding again. But it will look like a new one, with a new start date, and the bank will believe that it was safe in between.
- *"We will build the inventory later. Let us scan first."* This postpones *Know*. You can scan before the inventory is perfect, and you should. But if you never return to stage 1, you have results without owners.

A small team can run all six stages with a spreadsheet. A large team can fail with excellent tools. What decides is whether each stage knows what it must hand over.

## Worked example

This example follows one finding through the stages. The event is invented. The deadline in it, 21 days from the first scan that shows the finding, was chosen for this lesson. It is not the bank's rule.

### Finding

On Saturday 12 December 2026 the weekly server scan reports that GMB-FS12 does not have the update UPD-2026-12-A. The scan could log in, so it read the version from the server itself. The report rates the flaw High. At this point it is a report, not yet a fact that anybody has checked.

### Evidence

- **Know:** the inventory shows GMB-FS12 as a file server in the head office, running Windows Server 2019. It is rated High for importance, because file servers hold confidential records. (Importance and severity use the same words, from Low to Critical, but they are two scales. Importance describes a system. Severity describes a flaw.) Its exposure is internal. The IT Infrastructure department answers for it, and the Server team patches it.
- **Check:** the patching console shows a version lower than the one in the update's record. Two sources agree, so the finding is confirmed.
- **Not confirmed:** whether the backup software on this server works with the update. Nobody has tested it.

### Decision

Install the update on the next planned night for the head office servers, Tuesday 22 December. Day 0 is 12 December, so the due date is 2 January 2027 (12 December plus 21 days). The planned night is day 10, well inside the limit. An extra night this week is rejected: the server cannot be reached from the internet, and the open question about the backup software should be answered first.

### Action

- The update has run on the test servers since Wednesday 9 December. By Friday 18 December the Server team runs one backup and one restore on one of them. Both work.
- On Tuesday 22 December the evening backup of GMB-FS12 finishes well before the change starts. The team also takes a snapshot, which is a saved copy of the server's state. Then it installs the update in the night window. If file sharing fails, the rollback is to return to the snapshot.
- The console shows "Installed". Faisal hands over the ticket with the console status, the version on the disk and the last start time.

### Check

On Wednesday 23 December Mariam's team reads the evidence. The console says "Installed". But the last start time of the server is 24 November. It is **earlier** than the installation. The update is on the disk, and the old version is still running. The finding stays open and goes back to stage 5.

The Server team restarts the server on the next planned night, Tuesday 29 December, after a good backup. On Wednesday 30 December, day 18, the team checks again. The running version is the one in the update's record, the start time is later than the install time, and a new scan does not show the finding. The finding is closed 3 days before the due date.

What would open it again? A later scan that shows the old version, for example after somebody restores the server from an old backup.

The example has a second lesson. The missing restart cost seven days, from 23 to 30 December. The plan had room for those days, because the first attempt was on day 10 and not on day 20. A plan that needs everything to go right the first time is not a plan. It is a hope.

## Knowledge check

1. The weekly scan shows no findings for a group of 20 servers. Which question should you ask before you tell anybody the good news?

Answer: "Did the scan reach these servers, and could it log in to all of them?" A server that was not reached, or not read properly, also shows no findings. The Find stage must hand over its gaps, not only its findings.

2. An administrator receives a ticket and replies: "Which update is this about, and by when?" Which handover failed?

Answer: The handover from Decide to Fix. It must give the fix, the host, the owner and the due date, so that the receiver can start without asking anything.

3. Why should the proof not rest only on the word of the person who installed the fix?

Answer: That person expects that the change worked, and is not looking for signs that it failed. Evidence from the host, or from a new scan, does not depend on that belief. The rule is about good evidence, not about distrust.

## Key terms

- **Asset** — Anything the organisation owns or uses that has value and needs protection, such as a host, an application or a cloud service.
- **Asset inventory** — The list of an organisation's assets, with the facts needed to look after them.
- **Due date** — The last day on which the work can be finished and still be in time.
- **False positive** — A finding that says something is wrong when it is not.
- **Handover** — The moment when one stage gives its result to the next, with everything the next stage needs to continue.
- **Patch Tuesday** — The second Tuesday of each month, when Microsoft publishes its monthly security update.
- **Rollback** — The prepared steps that return a system to its earlier working state if a change fails.
- **Routine patching** — Installing regular updates on a fixed plan, before anyone asks for them.
- **Validation** — The work of confirming or rejecting a finding from evidence.
- **Verification** — The check, after a change, that the vulnerability is really gone.
- **Vulnerability management lifecycle** — The repeated cycle of stages that takes a vulnerability from unknown to proven fixed; this course uses Know, Find, Check, Decide, Fix and Prove.

## Summary

- This course uses six stages: Know, Find, Check, Decide, Fix, Prove. The names are ours. The order of the work is what matters.
- Each stage must hand over something that the next stage can use without asking a question.
- The Find stage hands over its gaps as well as its findings.
- "Installed" ends the Fix stage. Only evidence from the host or a new scan ends the cycle.
- **At work this week:** trace one closed ticket through the six stages and mark every place where you have to guess.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology, section 3.3 for the four situations: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- *Update release cycle for Windows clients* (page read December 2026), Microsoft Learn: https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle
