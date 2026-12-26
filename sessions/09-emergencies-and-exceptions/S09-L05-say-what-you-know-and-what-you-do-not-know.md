# S09-L05 — Say what you know, and what you do not know

## Overview

In an emergency, people want answers before you have them. If you say nothing, they invent something. If you promise too much, you must take it back tomorrow. This lesson shows how to write a short message that is true today and that stays true when the facts change.

## Learning objectives

- **VG101-S09-O5** Communicate under uncertainty

## 1. Two messages at 11:00

A hotel group has a problem with its booking system. At 09:30 the team learned that the system has a flaw that is used in attacks. At 10:15 it closed the way from the internet. Nobody has looked at the logs yet. At 11:00 the director asks for a message to the 40 hotels. Two people have written one.

**Version 1.**

> Dear all, there was a security problem in the booking system, but it is solved. Guest data was never in danger. You can work as usual. We apologise for the inconvenience.

**Version 2.**

> The booking system has a flaw that attackers use at other companies. At 10:15 we closed the access from the internet. **Guests cannot book online at the moment. Please take bookings by phone, and use the paper form.** We do not know yet if anybody used the flaw against us. We are checking this now. The next message comes at 14:00, also if we have nothing new.

Which one do you send?

Version 1 is friendly and calm. It is also dangerous. "It is solved": the flaw is still there. "Never in danger": nobody has checked. "Work as usual": the online booking does not work, and in five minutes 40 hotels will call. If the team finds something in the logs at 15:00, the next message must begin with "This morning we told you something wrong". After that, nobody believes the third message.

Version 2 contains bad news and an open question. Still, it is easier to read, because it says what to do and when the next news comes.

## 2. Four parts

Nearly every message in an emergency can have the same four parts.

| Part | The question behind it | Example |
|---|---|---|
| **1. What we know** | What has happened, with a time? | "At 10:15 we closed the access from the internet" |
| **2. What we do not know** | What is still open, and who is checking it? | "We do not know yet if somebody used the flaw against us. The SOC is checking the logs" |
| **3. What to do** | What do *you*, the reader, do now? | "Take bookings by phone" |
| **4. When we speak again** | When does the next message come? | "At 14:00, also if we have nothing new" |

The order can change. For people who only need to act, part 3 comes first.

Part 2 feels uncomfortable. Many people leave it out, because they are afraid of looking weak. But think of the reader. If you do not say what is open, the reader does one of two things: he believes that nothing is open, or he asks you. Both are worse. An open question with a name and a time behind it sounds like somebody who has the situation in hand.

Part 4 is cheap, and it saves you many phone calls. If people know that news comes at 14:00, they do not call at 11:20, 11:40 and 12:05. Then keep the promise. At 14:00 you write, even if the message is: "Nothing new since 11:00. The check of the logs is half done. Next message at 17:00."

NIST expects this kind of plan too. Its guide to incident response, SP 800-61 Revision 3, recommends procedures that say "what must be reported to whom and at what times (e.g., initial notification, regular status updates)".

## 3. Words that promise too much

The most dangerous words in an emergency are short. Look at the difference between these sentences.

| What somebody writes | What is really known | An honest sentence |
|---|---|---|
| "No data was stolen." | Nobody has found a sign, and half of the logs are read | "So far we have found no sign that data was copied. We have checked two of four servers" |
| "We are not affected." | The product is not on the list of products | "We have not found the product so far. We are still checking the servers of our vendors" |
| "The problem is solved." | One way is closed | "The access from the internet is closed. The fix is not here yet" |
| "All systems are patched." | The tool reports 38 of 40 | "38 of 40 servers have the fix. The last two follow tonight" |
| "It will work again at 16:00." | Somebody hopes so | "We expect it to work again this evening. We confirm the time at 15:00" |

A simple rule helps: **for each sentence, ask "How do I know this?"** If the answer is a test, a record or a count, write the sentence, and add the number. If the answer is "it must be so", write that it is an assumption, or leave it out.

Three expressions have to be kept apart:

- **"No sign found"** says something about your *search*. It is worth as much as the search. So say where you looked, and since which day.
- **"Not affected"** says something about the *product*. You need the evidence that it is not there, or not in this version.
- **"Nothing happened"** says something about the *past*. You can almost never prove this. Do not write it.

Be careful in the other direction too. "Hackers have stolen everything" is also a claim without proof. Fear makes people do foolish things, such as switching off a computer whose memory you need.

### Numbers calm people

"Several servers" makes everybody ask: how many? "Three of our 40 servers" is better, even if three is not a small number. A number shows that somebody has counted. If the number is not final, say so: "at least three; we are still checking twelve".

## 4. One situation, four readers

One text for everybody is too long for each of them. Before you write, ask two questions: *what does this person have to decide or do? What does this person not need?*

| Reader | Needs | Does not need |
|---|---|---|
| **Decision maker**, such as the CISO or a director | The effect on the business, the choice that must be made, the price of each option, the open risk, the next time | Version numbers, names of files |
| **People who use the service** | What works and what does not, what they must do, whom they ask, when it is over | The name of the flaw, the history |
| **Technical teams** | Hosts, versions, ports, exact times with the time zone, who does what | A summary for managers |
| **People outside**: customers, partners, authorities, the press | A text that the responsible department has approved | Anything that you write on your own |

The last line is important for an analyst. You do not answer a journalist or a customer yourself. You also do not decide alone if an authority must be informed. The rules for that are different in each country and each industry, and some have short time limits. So tell the CISO early what you know, and let the people for law and communication do their part.

### The decision maker

Managers often get a page full of facts and no question. Then they ask: "And what do you want from me?" Start with that.

> We need your decision by 16:00. The server for supplier invoices has a flaw, and there is no fix until next week. **Option 1:** we keep it running, and only three computers can reach it. The rest of the risk: whoever controls one of the three can read the invoices. **Option 2:** we turn it off. Then accounting enters about 70 invoices a day by hand. We recommend option 1, because the protection was tested today at 13:00. We found no signs of an attack since 1 May. Older records do not exist.

This is short enough for a telephone. The reader can decide, and knows what is not known.

### The people who use the service

They read on a phone, between two other things. Say first what they must do. Use the name of the service that *they* use, and not the name of the product. One action for each line. If nothing changes for them, say so. If you ask for something unusual, such as a new password, tell them how they can check that the message is real. In an emergency, attackers also like to send messages. So never send a link to a page that asks for a password. Write instead: "Open the staff portal as you always do, and choose *Password*."

### How long?

Short messages are read. A good limit for users is about 100 words, and for a decision maker about 150. If you need more, you are writing for two readers at once.

### Rewrite one together

This message came from an IT team. It was meant for all 300 people in an office:

> Due to an RCE in the PDF component of DocFlow 7.2 (gateway node 2) we had to disable the upload endpoint. We are investigating potential IOCs. Sorry!

How would a person in the accounts department read it? She understands "we", "disable" and "sorry". She does not know that this is about her.

Go through the four parts. *What we know:* uploading documents to DocFlow is switched off since 09:20, because of a security problem. *What we do not know:* if anybody used the problem against us. *What to do:* keep your documents on the shared drive, and upload them later. *When we speak again:* 15:00.

> **Please do not upload documents to DocFlow today.** Keep them on the shared drive until we write again. We switched the upload off at 09:20 because of a security problem in the program. Reading and searching still work. We are checking if anybody used the problem against us, and we do not know this yet. Next message at 15:00.

The second text is longer, and it is easier. No word in it needs an explanation. The technical details are not lost: they are in the message to the technical teams.

### Before you send

Read your text once more with four questions. It takes one minute.

1. Is the first line the thing that this reader needs most?
2. Do I know how I know each sentence?
3. Is there a time for the next message, and will I be there?
4. If a stranger reads this text, does it help an attacker?

## 5. When you were wrong

You will be wrong. You work with early facts, and some of them will change. That is not the problem. The problem is a silent change: the old message says "two offices", the new one says "five", and nobody explains it. Readers then ask what else is wrong.

A good correction has three short parts:

1. **What we said, and when.** "At 11:00 we wrote that guests can pay by card as usual."
2. **What is true.** "This is wrong. The card payment has not worked since 10:15."
3. **What changes for you.** "Please take cash, or send the bill later, until we write again."

Do not hide it in the fourth paragraph. Do not write "as already mentioned" if it was not mentioned. And do not blame the maker or a colleague. Nobody can use this information. What went wrong is discussed later, with the log on the table.

You can make corrections easier on the first day. If you wrote "as far as we know at 11:00", the correction at 14:00 is simply an update. If you wrote "certainly not", it is an apology.

## 6. What you never write

- **Details that help an attacker.** To a wide group, do not write which hosts are still open, or which way is not closed.
- **Phone numbers, passwords or codes.** Use the normal contact page.
- **The name of a person who made a mistake.**
- **A date that nobody has promised.** "The maker says next week" is a fact. "It will be fixed on Tuesday" is a promise in your name.
- **The same news in five channels with five texts.** Choose one place for the official state. In all other channels, point to it.

And think about the channel. If the mail system may be affected, do not use it to talk about the emergency. Agree on a second way before you need it.

## Worked example

You know this case from Lesson S09-L02. The program and its flaw are invented.

### Finding

It is Tuesday 23 February 2027, 13:50, at Al Noor Health. The web page of the duty rosters was closed at 13:45. Around 40 ward managers will notice this at the change of shift. Maha Idris must write to them. At 13:30 a colleague has sent a first message without asking: "Rota Desk is down for a short update. It will work again at 16:00."

### Evidence

- The page is closed for everybody except three ward planners.
- The copies of memory and log need until about 15:00. After that comes the installation. Nobody has promised a time.
- The rosters of this week can be printed by the planners.
- It is not known if anybody used the flaw. The check has just begun.
- **Not confirmed:** the time of 16:00. The colleague guessed it.

### Decision

The first message contains two things that are not true. It is not a normal update, and 16:00 is a guess. Maha corrects both now. She does not wait for the evening. She sends one text to the ward managers and another one to the director.

### Action

To the ward managers:

> **Please print the roster of your ward today.** Send an e-mail to the ward planners, and they send you the file. Rota Desk is closed because of a security problem in the program. At 13:30 we wrote that it works again at 16:00. This was wrong. We expect it back this evening, and we cannot promise a time yet. You do not have to change your password now. If this changes, we write to you. The next message comes at 17:00, also if we have nothing new.

To the director:

> Rota Desk has a flaw that attackers use at other customers of the maker. At 13:45 we closed it for everybody except three planners. The wards work with printed rosters. Two wards have confirmed that this works. **We do not know yet if somebody used the flaw against us.** The first known attack elsewhere was on 14 February, and we are checking the time since 9 February. There is nothing to decide now. If we find signs, I call you at once. Next message at 17:00.

### Check

At 17:00 Maha writes, as promised: "The fix is being installed. Next message at 19:00." At 18:40 the wards can work again, and she writes earlier than announced. One day later she asks two ward managers what they understood from her text. Both say: "Print the roster, and wait for 17:00." That was the purpose of the message.

She also asks the colleague who wrote at 13:30. He wanted to help. Now the hospital has a rule: in an emergency, one named person sends the messages.

## Knowledge check

1. The team has looked at the logs of three of five servers and found nothing. A director wants to write: "We can confirm that no customer data was stolen." What sentence do you offer?

Answer: For example: "We have checked three of five servers, and so far we have found no sign that customer data was copied. We tell you the result for the last two tomorrow at 10:00." It says how much was checked, what is open and when the next news comes.

2. It is 14:00. You promised a message, and there is nothing new. What do you do?

Answer: You write at 14:00, as promised: nothing new since the last message, what is being done now, and the time of the next message. If you stay silent, people think that you forgot them or that something bad has happened.

3. Yesterday you wrote that two offices are affected. Today you know that there are five. How does today's message begin?

Answer: With the correction: "Yesterday we wrote that two offices are affected. It is five." Then you name what the people in the three new offices must do. Do not put the new number silently into the text.

## Key terms

- **Assumption** — Something that you treat as true although nobody has shown it yet; you write it down so that somebody can check it.
- **CISO** — Chief information security officer: the most senior person responsible for security in an organisation.
- **Compromise** — An attacker has already had control of a system, or has read or changed something in it.
- **SOC** — Security operations centre: the team that watches for attacks and responds to them.
- **Status update** — A short message at a promised time that says what is known, what is open, what to do and when the next one comes.

## Summary

- Four parts: what we know, what we do not know, what you do now, when we speak again.
- Ask "How do I know this?" for each sentence. "No sign found" is worth as much as the search.
- Write one text for each kind of reader. The decision maker gets a choice, and the user gets an action.
- Correct mistakes at the top of the next message: what we said, what is true, what changes.
- **At work this week:** find the last message about a problem that your organisation sent to its staff. Mark the four parts. Which one is missing?

## References

- *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, NIST SP 800-61 Rev. 3 (April 2025), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/61/r3/final
