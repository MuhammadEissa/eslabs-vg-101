# S10-L02 — One set of facts, three readers

## Overview

Engineers, executives and auditors ask different questions about the same facts. In this lesson you freeze one set of figures and turn it into a work list that a team can finish, a page on which a director can decide, and an answer that an auditor can check.

## Learning objectives

- **VG101-S10-O2** Report to engineers, executives and auditors

## 1. Nobody read the report

A hotel group with nine houses writes a security report every quarter. It has 14 pages: tables, charts and a list of 60 findings. The IT manager sends it to 11 people. In the last quarter she asked three of them what they had done with it.

- The **technical lead** said: "I looked for my hotels. I found them on pages 5, 8 and 12. I did not know what comes first, so I asked a colleague."
- The **managing director** said: "I read the first page. It had a green circle. So I thought that all is well." On page 11 stood a sentence about the door locks of two hotels. Their maker had stopped all updates.
- The **auditor** said: "I read '91 per cent' and asked where the number comes from. I got the same number again, in an e-mail."

What would you do? Make the report longer, so that everybody finds everything? Make it shorter, so that somebody reads it?

Neither helps, because the mistake is not the length. The report has no reader. It is a store of facts, and each of the three had to search for his own part. One text cannot do three jobs. But three texts from three different lists are worse: then the director has one number, the auditor has another, and the next meeting is about the difference.

The answer is **one set of facts and three products**.

## 2. Freeze the facts first

Before you write a word, make one small table and give it a date. We call it the **fact sheet** of the report. All products take their numbers from it, and from nowhere else.

| No. | Figure on 30 June | Value | Source | Known weakness |
|---|---|---|---|---|
| 1 | Computers in use | 410 | List of systems | Two hotels have not confirmed their list |
| 2 | Reached by the scan in June | 369 of 410 (90.0%) | Scan log | One hotel closed for renovation |
| 3 | Serious findings repaired in time | 48 of 80 (60.0%) | List of findings | None known |
| 4 | Serious findings open | 45 | List of findings | 7 wait for a maker |
| 5 | Systems without updates from the maker | 26 | List of systems | 18 are door lock controllers |

Three habits make this table worth its hour of work.

**One day for all figures.** If the scan is from 30 June and the list of findings from 6 July, a finding can be repaired in one and open in the other. Choose one day, export all lists on that day and keep the files.

**A figure is born with its weakness.** The last column goes with the number wherever it travels. If you add it only when somebody asks, it sounds like an excuse.

**A mistake is corrected in the table, not in the text.** If figure 3 is wrong, change it here, give the table a new version, and look which of the three products use it. The numbers in the first column help you to find them.

Your three products will be written in three languages. But a careful person who puts them side by side must find the same facts.

## 3. For the engineers: a list that can be finished

An engineer does not need a report. An engineer needs to know: *What do I do on Monday, when may I do it, and how do I know that I am done?*

A **work list** answers this. It does not contain all findings. It contains the jobs of the next few weeks, in order, and it ends where the hours end. Each line has six parts:

| Part | Example of the hotel group |
|---|---|
| The job, with the exact target | Update the booking program on 9 reception servers to version 6.4 or later |
| Why it stands here in the order | A stranger can reach the program from the internet |
| Who does it, and how many hours | Server team, 7 hours |
| When, and who must agree | Tuesday 6 July, 02:00 to 04:00. The night managers of all nine hotels, by Friday 2 July |
| What people do meanwhile | Reception uses the printed list of arrivals from midnight |
| What proves the end | Version read on all 9 servers, and the scan on Wednesday |

The fourth and the fifth part are often forgotten, because they are not technical. But they decide if the job happens. A reception without a list of arrivals at two in the morning calls the director, and then your next window is gone.

**Show what is not on the list.** The team will ask, and rightly: "What about the printers?" Write the waiting jobs under the line, with a reason and a date. A list without a line under it says "do everything", and this means that each person chooses alone.

**Count the hours in public.** "Jobs: 46 hours. You have 30. So the last three jobs are under the line." Now a team lead can say: "Two of my people are on holiday, I have 18." It is better to hear this on the first day than on the last.

**Leave out what does not help.** The engineer does not need the trend of the last four quarters, and no sentence such as "security is everybody's responsibility". Percentages belong in the next section.

## 4. For the executives: a page for a decision

An **executive** is a person who leads the company or a large part of it, such as a director. Executives have little time. They also have something that you do not have: they can give money and people, stop a project, call the head of another company, or accept a risk. Your page exists so that they use this power, or decide not to.

So start at the end. Before you write, complete this sentence: *"After this page, the director should …"* If you find no ending, you do not need a page. Send two lines: "No decision is needed this quarter. Here are the three figures."

A good page has five blocks. Together they fit on one side.

**1. The answer.** Two sentences, first of all. Not "This report describes the status of", but: "Most of our computers are looked after well. The door locks of two hotels are not, and we need your decision about them by 20 July."

**2. What it could mean for the business.** Not "18 controllers with unsupported firmware". Write what a director can imagine: "If somebody uses a flaw in the locks, guests cannot enter their rooms, or a stranger can. We could not repair it, because the maker has stopped." Be exact about "could". You describe a possibility, and you do not know its probability. If you have no evidence of an attack, say that too.

**3. Up to four figures.** Each one with "of how many", and with one sentence that says if it is good or bad. "The scan reached 369 of 410 computers. The other 41 are in the hotel that is closed."

**4. What we do not know.** One or two sentences. "Two hotels have not confirmed their list of systems. There could be more old locks."

**5. The decision.** What you need, from whom, until when, what it costs, and what happens without it. If there are two ways, show both and say which one you recommend.

### Three things that destroy trust

**Colours without a rule.** A green circle says "do not read further". If you use colours, print the limits beside them: green from 90 per cent, red below 70. And never give one colour to the whole programme. The director of the hotels saw one green circle and no door locks.

**A chart that shouts.** A column that starts at 85 in place of 0 makes 91 look twice as high as 88. Start columns at zero. Write the number at the column. And use a chart only if the reader should *see* something: a trend, or one group that is different. For two numbers, a sentence is better.

**A big number without a sense.** "We blocked 2.3 million attacks." The director cannot do anything with it. Neither can you.

### If an earlier page was wrong

Sooner or later you find that an old figure was better than the truth. The new figure will look like a collapse. Many people now search for a way to explain it softly, on page 3.

Do the opposite. Put it at the top, in the director's words: "In March we reported 91 per cent. This figure counted only the hotels that had answered. For all nine hotels it was 58 per cent. Today it is 60. The situation did not get worse. Our earlier picture was too good." Four short sentences: what we said, why it was wrong, what is true, what this means now.

Leave out the name of the person who calculated it. The director does not need it, and everybody who reads the page would learn one thing only: never report a bad figure.

## 5. For the auditors: an answer that can be repeated

An auditor does not decide what you do next, and does not need to be convinced. An auditor checks if something was done as a rule says. For this work, your figure is only the beginning. The question is always: *How would I get the same number without you?*

So an answer to an auditor names the figure, the file, the way of counting and the limits:

> On 30 June 2027 the scan had reached 369 of 410 computers in use. Source: export `scan-june.csv`, column "last reached", all rows from 1 June, compared with the list of systems of the same day. The hotel that is closed for renovation has 41 computers. They were switched off. We did not test if they were really off.

Do not answer more than the question. Do not advertise. "Our excellent team" is no evidence. And do not promise: "This will be repaired in July" is a sentence for the plan. It says nothing about the period that the auditor checks. The next lesson is only about this reader.

## 6. The same fact, three times

Take one line of the fact sheet: 48 of 80 serious findings were repaired in time. Look what happens to it.

| Reader | Text |
|---|---|
| **Engineers** | "32 findings missed their date. 20 of them have the same reason: the backup program on the reception computers. Job 2 on the list closes all 20." |
| **Director** | "Of 80 serious flaws, we repaired 48 in the time that we had promised. That is too few. One program causes most of the delay, and we repair it in July." |
| **Auditor** | "48 of 80. The group is all serious findings whose 30 days ended from 1 April to 30 June. Source: findings export of 30 June, columns 'first seen' and 'proved on'. 32 were late or open. List attached." |

The number is the same. The engineers get the *next step*. The director gets the *judgement*. The auditor gets the *way back to the source*. If you find yourself copying a sentence from one product into another, stop and ask which reader you have forgotten.

### Before you send: a check with four questions

1. **Numbers.** Does each figure in the three products stand in the fact sheet with the same value and the same date?
2. **First line.** Is it the thing that this reader needs most?
3. **Harm.** Could the text help an attacker if it left the building? A list of open flaws with computer names belongs in the ticket system and not in an e-mail to 11 people.
4. **A stranger.** Give the director's page to somebody outside IT for one minute. Then take it away and ask: "What do they want from the director?" If the answer is wrong, the page is not finished.

## Worked example

The hotel group and its numbers are invented.

### Finding

On Friday 2 July 2027 the IT manager must send the page for the managing director. This is her first draft: "In Q2 the vulnerability remediation rate was 60% (Q1: 91%). 26 EoL assets were identified, incl. 18 door lock controllers (vendor discontinued). Overall status: yellow. We are working on improvements."

### Evidence

- The 91 per cent of the first quarter counted only hotels that had sent an answer. For all nine hotels it was 58.
- The 18 controllers are in two hotels with 260 rooms together. The maker stopped all updates in May.
- The controllers stand in the same network as the computers of the reception.
- A new system for both hotels costs about 90,000 dirhams, says the supplier. A separate network costs two working days and nothing else.
- **Not confirmed:** if the locks open without the controllers. The supplier says yes. Nobody has tried it.

### Decision

The draft has a wrong comparison, two abbreviations, a colour without a rule and no question. The IT manager decides what the director should do after reading: agree to replace the locks, and until then to a separate network. She writes the page again around this.

### Action

> **Our computers are in better order than our door locks. We need your decision about the locks of two hotels by 20 July.**
>
> The maker of the locks in the hotels at the harbour and at the airport has stopped all updates. If somebody finds a flaw in them, nobody can repair it. Guests could be locked out, or a stranger could open a door. We have no sign that this has happened.
>
> In July we put the locks into a network of their own. Then only two computers can reach them. This makes an attack harder, and it does not solve the problem. **We ask you for 90,000 dirhams for new locks this year.** Without them, 260 rooms will depend on a product that nobody maintains.
>
> One correction: in April we wrote that we repair 91 per cent of the serious flaws in time. This counted only some of the hotels. For all nine it was 58 per cent. Now it is 60 per cent, or 48 of 80. One program causes most of the delay, and we repair it in July.
>
> What we do not know: if the doors open when the controllers fail. We test this in one hotel on 14 July.

### Check

The page has about 200 words. The head of the kitchen reads it for one minute and says: "You want 90,000 for new locks, and before that you do something with the network." That is right. On 14 July the test shows that a door can be opened with a key when the controller is off. This answer goes into the next page, because the director was told that it was open.

## Knowledge check

1. An engineer says about your work list: "You forgot eleven findings." You left them out because the hours are full. What was missing in your list?

Answer: The part under the line. Jobs that wait belong on the list with a reason and a date on which somebody looks at them again. Otherwise nobody can see if they were forgotten or decided.

2. A director reads: "Status green. 97% of the critical assets are covered by the EDR." Name three things that you would change.

Answer: Explain or remove the abbreviation, give the number as "so many of so many" and say which systems are missing, and take away the colour or print its limits. Then add what the director should decide, or say that no decision is needed.

3. The auditor's number and the director's number are different, and both are right. How can this happen, and how do you prevent it?

Answer: The two numbers were taken on different days or count different groups. Freeze one fact sheet with one date, and take every figure from it. If two ways of counting are necessary, name both of them in both texts.

## Key terms

- **Executive** — A person who leads an organisation or a large part of it and can give money, people or permission.
- **Executive page** — One page that gives the answer first and asks an executive for a decision.
- **Fact sheet** — A small dated table from which all products of one report take their figures.
- **Work list** — The jobs of the next few weeks in order, which ends where the hours of the team end.

## Summary

- One report for everybody has no reader. One set of facts can serve three products.
- Engineers need jobs in order, with a time, an agreement and a proof, and a line where the hours end.
- An executive needs the answer first, the harm in plain words, what is unknown, and a decision with a date.
- An auditor needs the way back to the source, with the limits of the evidence.
- **At work this week:** take the last report that you sent, and complete the sentence "After this page, the reader should …" for each person on the list. Delete one page that has no ending.

## References

- *SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning*, section 3.6, on metrics for different audiences, National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *SP 800-55 Vol. 1, Measurement Guide for Information Security: Identifying and Selecting Measures*, section 3.1.2, National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/55/v1/final
