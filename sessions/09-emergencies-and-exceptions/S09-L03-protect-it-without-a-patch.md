# S09-L03 — Protect it without a patch

## Overview

The maker says: "We are working on a fix." Until it comes, the flaw stays, and you must protect the host in another way. Many controls sound good and do nothing against the flaw in front of you. In this lesson you learn to choose a control by looking at the way that the attacker must take, and to prove with a simple test that it works.

## Learning objectives

- **VG101-S09-O3** Choose and test compensating controls when no patch exists

## 1. Three offers, one afternoon

A school has a server for exam results. Teachers use it from the staff network. The program has a flaw: anybody who can open its web page can read all results, **without a password**. No fix exists. The head of IT has one afternoon and three offers:

- **Offer 1.** "We add a code from the phone to the sign-in page. Then a password alone is not enough."
- **Offer 2.** "We set the firewall so that only the staff network can open the page."
- **Offer 3.** "We install a program on the server that raises an alarm if something strange happens."

Each offer is a good thing to have. Which one do you buy for *this* flaw?

Offer 1 protects the sign-in. The attacker does not sign in. A stronger lock on the front door does not help if the attacker uses the garden door. Offer 3 tells you that somebody has read the results, after it happened. Offer 2 stands in the way: the 900 pupils on the school's guest network can no longer open the page. About 60 teachers still can.

So the head of IT takes offer 2 today. She also writes down what is left: anybody in the staff network can still use the flaw.

## 2. What is a compensating control?

You know the word **control**: anything that prevents an attack, makes it harder or shows it to you. A **compensating control** is a control that you use in place of the fix, because the fix is not possible yet. It makes the harm less likely or smaller. The vulnerability is still there. This is the meaning of the word **mitigation**, which you know from Session 01.

NIST describes the same idea for emergencies, in SP 800-40 Revision 4: an emergency mitigation is used "to temporarily mitigate vulnerabilities before a patch is available". It also names two ways: "Mitigations may require deactivating system functionality or isolating an asset from other assets".

There are four families. They are listed here from the strongest to the weakest, for most flaws.

| Family | Example | Effect | Usual price |
|---|---|---|---|
| **Turn it off** | Stop the program, or the one function with the flaw | The flaw cannot be used while it is off | People lose the function |
| **Close the way** | Firewall rule; take the host off the internet | An attacker cannot reach the flaw from there | Some users lose access |
| **Let fewer people in** | A list of addresses that may connect; fewer accounts | Fewer places from which an attack can start | Work to keep the list correct |
| **Watch it** | An alarm for one kind of event | You notice faster. Nothing is stopped | Somebody must be awake to react |

A strong plan often uses two: one that stops, and one that watches the part that is still open.

## 3. Draw the ways first

Do not start with the list of controls that you own. Start with the flaw. Take a piece of paper and draw every way to it. A **path** is the way that an attacker must use to reach one flaw.

Here is an invented example: a booking server with a flaw in its main service. No password is needed.

```text
Way 1: internet      -> web page, port 443   -> flaw
Way 2: office        -> web page, port 443   -> flaw
Way 3: partner's VPN -> data port, 7010      -> flaw
```

A VPN is a protected connection through the internet into a network. A port is a numbered entrance on a host.

Now put each possible control on the drawing.

| Control | Way 1 | Way 2 | Way 3 |
|---|---|---|---|
| A. Block port 443 from the internet | closed | open | open |
| B. Second factor at the sign-in | open | open | open |
| C. Allow port 7010 only from the partner's one server | open | open | smaller |
| D. Turn off the web page | closed | closed | open |

You can read three things from this table.

**Control B has "open" everywhere.** It is a good control for passwords. This flaw needs no password. It costs money and helps nothing here.

**No single control closes all three ways.** Control D and control C together do most of it. The rest is one server of the partner.

**The table is only as good as the drawing.** A way that is not on the paper is not closed by anybody. So keep the drawing. Show it to the people who run the server, and look at it again each time you learn something new.

### Five questions for each control

1. **Does it stand on the way?** On which ones?
2. **What stops working**, and for how many people?
3. **Who can do it, and how fast?** A control that needs a vendor and two weeks is not a control for today.
4. **Does it need a restart?** Then save the evidence first.
5. **How do we undo it?**

And there is a sixth question, which few people ask: *what is on the same side of the control as the host?* A firewall between two networks sees only the traffic that goes from one network to the other. Two servers in the same network talk to each other directly. The firewall never sees it. A gate at the street does not help against a neighbour inside the building. If this matters, the control must be on the host itself, for example in its own firewall.

### Quick today, better tomorrow

You do not have to find the best control in the first hour. Often you choose twice.

In the example, control A needs 10 minutes of one person. It closes the way that most strangers would use. Control D is better, because it closes two ways, but the owner must first tell all users, and this takes until tomorrow. So you do A now and D tomorrow. When D works, somebody asks: do we still need A?

Two mistakes are common here. Some teams discuss for five hours which control is perfect, and all ways stay open in this time. Other teams do the quick one, feel better, and never come back for the rest. Write both into the log at the beginning: "A until 11:00 today, D until 12:00 tomorrow", each with a name.

A control that costs people their work needs one more thing: another way to do this work. If you close the web page, tell the users what they do meanwhile. Otherwise somebody will find a way around your control by lunchtime. It will be a helpful person, and you will not know about it.

## 4. Who may still come in?

"Allow only the people who need it" is easy to say. Then somebody has to write the list. If the list is too short, work stops on Monday. If it is too long, the control protects very little.

Do not write it from memory, and do not only ask the owner. Look at who really connected in the last weeks, in a record of the firewall or of the host. Then talk to the owner about each line. Here is an invented record of four weeks for port 7010:

| Source | Days used | The owner says |
|---|---|---|
| Partner's server | 20, each working day | "Yes, orders every hour" |
| Office computer of Ms. Lind | 2 | "She tried something in the first week" |
| Address of a consulting firm | 11, most evenings | "They finished in December. Why are they still here?" |

Three sources, three decisions.

- The partner's server stays on the list. Without it the work stops.
- The office computer goes. Nobody needs it.
- The consulting firm is the interesting one. It comes often, so the record alone makes it look important. Only the owner knows that the contract has ended. The address is closed today. Then somebody calls the firm, and the SOC gets the eleven evenings to look at.

And look at what a record of four weeks *cannot* show: everything that did not happen in these weeks. Ask the owner about this.

## 5. Prove it

A control that nobody has tested is a hope. At the bank, only a tested control counts while no fix exists. Testing a path is simple, and you do not need any attack. You only try to open a connection, and you see whether there is an answer.

### Write the result before you test

Make a table *before* the test. For each line, write what you want to see. Otherwise you will look at the result and find a reason why it is fine.

| From | To | I want | Result |
|---|---|---|---|
| A phone on a mobile network | web page, port 443 | no answer | no answer |
| Guest network | web page, port 443 | no answer | no answer |
| Partner's server | port 7010 | works | works |
| Office computer | port 7010 | no answer | **works** |
| Another server in the same network | port 7010 | no answer | no answer |

The fourth line is the reason why we test. The rule was written, the change was closed, and the way was still open.

A good test has three kinds of line:

- **Must fail:** each way that you closed, from a place where an attacker could be.
- **Must work:** the users who are allowed. Otherwise you find out from an angry phone call.
- **From nearby:** a neighbour in the same network.

### Three ways to fool yourself

**You test from the wrong place.** You sit in the office, and you test the way from the internet. Your connection may go another way, inside your network. Test from where the attacker would be.

**You test only one port.** The page on port 443 gives no answer, and everybody is happy. But your drawing shows three ways. Test each of them.

**"No answer" has another reason.** Perhaps the program was stopped at that moment, or you typed a wrong address. So test once *before* the change: the way must be open. Then test after it: now it must be closed. A test that was never able to succeed proves nothing.

### Who tests, and when again?

It is better if the test is done by a person who did not build the control. The builder tests what he had in mind.

Then test again. A control can disappear without any sign: somebody restores an old setting, somebody opens a rule "only for today", a server restarts. Repeat the test after each change on the host or on the firewall, and at fixed times until the fix is there. Five lines take ten minutes.

## 6. A control is a guest

Emergency controls like to stay. Two years later there is a firewall rule with the name "temp-ralf-do-not-delete", and nobody knows what it protects.

NIST says it plainly: "Organizations should plan to replace emergency mitigations with permanent fixes." And: "Schedules should be set and enforced for both patch deployment and mitigation removal." So on the day on which you switch a control on, write four things: why it exists, who owns it, when it is tested again, and **what must be true before it is removed**. A good condition is: "The fixed version runs on the host, and the check has shown it."

While the control is there, the finding stays open. The flaw still exists. If you close the finding because of a firewall rule, nobody waits for the fix any more. On the day when the rule disappears, nobody notices that either.

A control also changes nothing in the past. If an attacker came in on Friday, the rule of Monday stands behind him. The look for compromise from Lesson S09-L02 goes on.

Can a control change the urgency? In a good rule, yes, if it changes the facts that the rule uses. The American directive BOD 26-04 gives an example. Its table asks whether an asset is exposed to the public. It says that "one valid mitigation is to remove the system from the internet; that action changes the value of 'Publicly Exposed' from Yes to No". At the bank, the answer is simpler: while no fix exists, a tested control *together with* a written exception keeps the promise of the class. The next lesson is about this exception.

## Worked example

The program and its flaw are invented.

### Finding

It is Monday 22 February 2027 at Gulf Meridian Bank. Print Courier is a program on the two print servers, GMB-PRN01 and GMB-PRN02. A flaw in its web page lets anybody who can open the page read the documents that wait for printing. The maker promises a fix for Friday 5 March. No attacks are reported. The finding is P3. The team does not want to leave the documents open for two weeks.

### Evidence

- The web page answers on port 8181 from all offices and branches.
- Printing itself uses another port and does not go through the page.
- In the last four weeks, six computers of the IT Service Desk opened the page on 18 days, and nobody else did.
- The maker says that the page cannot be turned off without stopping the program.
- **Not confirmed:** whether a branch opens the page once in a while to delete a blocked document. The IT Service Desk asks the 14 branches.

### Decision

Turning the page off is not possible. A program that raises an alarm would show who reads a document, and it would not stop anybody. So the team closes the way: the internal firewall allows port 8181 only from the six computers of the IT Service Desk. Printing is not affected. Staff who need a blocked document deleted call the IT Service Desk.

### Action

Dina Khoury, the change manager, and the service owner approve the rule on Monday as a normal change. Network security writes it on Friday 26 February, after the 3 working days. Before the change, an office computer in the head office can open the page. This is written down as the "before" test. The rule has an owner, the lead of the IT Service Desk, and an end: it is removed when the fixed version runs on both servers.

### Check

A colleague from Security engineering tests on Friday afternoon. She has written the wanted results before.

| From | To port 8181 of GMB-PRN01 and GMB-PRN02 | Wanted | Result |
|---|---|---|---|
| Service Desk computer | both | works | works |
| Office computer, Dubai | both | no answer | no answer |
| Office computer, Abu Dhabi | both | no answer | **works** |
| Branch computer | both | no answer | no answer |
| Another server in the network of GMB-PRN01, and one in the network of GMB-PRN02 | the print server beside it | an answer, because this traffic does not pass the firewall | answers |

One line is wrong. An old rule, "allow everything from the head office", stands above the new one, and the firewall uses the first rule that fits. Network security moves the new rule up. The second test, at 16:30, gives the wanted result on each line.

The last line is no surprise, and it is still a weakness. She writes it down: "**Still open:** the other servers in the two networks can open the page. We accept this until 5 March. The Server team reports each unknown sign-in on these servers."

She repeats the five lines on Monday 1 March, and once more after the fix. The finding stays open until the scan shows the fixed version.

## Knowledge check

1. A flaw can be used without signing in. A manager proposes stronger passwords as the control until the fix comes. What do you answer?

Answer: The attacker does not use the sign-in, so passwords do not stand on the way to this flaw. Stronger passwords are useful for other reasons. For this flaw, look for a control that closes the way, turns the function off or limits who can reach it.

2. After a new firewall rule, you test from your desk and get no answer. Name two more tests that you want before you say "it works".

Answer: For example: a test from an allowed user, which must work; a test from another server in the same network, because the firewall may not see this traffic; the same test before the change, to know that the way was open. Also good: each other port that leads to the flaw.

3. A control has protected a server for six weeks. The fix is installed today. What happens with the control?

Answer: First check that the fixed version really runs. Then the owner removes it as planned, or decides with a reason that it stays as a normal, permanent rule. Nobody leaves it there only because nobody asked.

## Key terms

- **Allow list** — A list of the sources that may connect; all others are refused.
- **Compensating control** — A control that you use in place of a fix, because the fix is not possible yet.
- **Control** — Anything that prevents an attack, makes it harder or shows it to you.
- **Mitigation** — An action that makes the harm less likely or smaller while the vulnerability is still there.
- **Path** — The way that an attacker must use to reach one flaw, such as a web request or a remote session.
- **Port** — A numbered entrance on a host through which one program can receive messages.

## Summary

- Draw every way to the flaw. A control helps only if it stands on one of them.
- Turning off and closing the way stop an attack. Watching only shows it to you.
- Build the list of allowed users from records, and ask the owner about each line.
- Write the wanted results first. Then test: what must fail, what must work, and from nearby. Repeat after each change.
- **At work this week:** find one temporary firewall rule or setting. Ask who owns it and what must happen before it can be removed.

## References

- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *BOD 26-04: Prioritizing Security Updates Based on Risk* (June 2026), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
