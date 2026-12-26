# S02-L02 — One machine or two?

## Overview

Two lists show two names, and you must decide whether there is one server or two. If you decide wrongly, a real server disappears from the list or a server that does not exist stays on it. This lesson gives you a method: clean the names, match by evidence, decide who is alive, and choose a source for each fact.

## Learning objectives

- **VG101-S02-O2** Reconcile conflicting inventories into one list

## 1. The server that was not there

It is Tuesday at Gulf Meridian Bank. The Server team will replace the disks in one storage cabinet tonight. Every server that uses the cabinet must be switched off first. The team has two lists of these servers, from two colleagues.

| List A, from the platform | List B, from last year's plan |
|---|---|
| GMB-SRV131 | gmb-srv131 |
| GMB-SRV134 | GMB_SRV134 |
| GMB-SRV138 | GMB-SRV 138 |
| GMB-SRV140 | GMB-SRV149 |

Faisal Darwish, who leads the team, counts. List A has four servers. A small script that compares letter by letter says that *no* name is the same on both lists. So, eight servers?

Of course not. The first three pairs are the same names, written differently. The fourth pair is the problem. Is GMB-SRV149 a typing mistake for GMB-SRV140? Or is it a fifth server that uses the cabinet and that nobody will switch off tonight?

If Faisal calls it a mistake and is wrong, a running server loses its disks this evening. If he calls it a fifth server and is wrong, his team loses an hour searching. Which mistake is cheaper? The second one. So he starts with the assumption that there are five, and he looks for evidence that there are four.

What evidence would settle it? A name cannot, because the name is the thing in doubt. He needs something that belongs to the machine and that nobody types by hand. The platform that runs the servers shows a serial number for each one. GMB-SRV140 and GMB-SRV149 have different numbers, and both are running. Then Faisal finds the two reasons for the difference. List A leaves out the servers that use the cabinet only for their backup copies, and GMB-SRV149 is one of them. List B is last year's plan, and GMB-SRV140 has used the cabinet only since spring.

So there are five servers. Of the four differences, three were only ways of writing, and one was a real machine.

The work that Faisal did in his head is called **reconciliation**: comparing several lists of the same things, explaining each difference, and making one list that you can defend. We will now do it in four steps, so that it also works for four hundred rows.

## 2. Step one: clean the names, and change nothing else

A computer compares text letter by letter. `GMB-SRV131` and `gmb-srv131` are equal for you and different for many programs. So the first step is to bring all names into one form. The cleaned name is called the **key**, because you use it to match the rows.

| What people and systems do | Example | The rule for the key |
|---|---|---|
| Different size of letters | gmb-srv131 | Write everything in capital letters |
| Another separator | GMB_SRV131 | Turn the underscore into a hyphen |
| Extra spaces | GMB-SRV 131 | Remove all spaces |
| The full network name | gmb-srv131.gmb.example.com | Cut off everything after the first point |

Two rules make this step safe.

**Keep the original.** Put the key into a new column. The name as the source wrote it is evidence. You will need it when somebody asks: "Where did you find this?"

**Clean only the form, never the meaning.** All four rules in the table change how a name is written. None of them guesses. It is tempting to add a fifth rule, such as "remove the hyphen before the number" or "ignore the last digit". Do not do it. A rule that repairs one name may join two different machines somewhere else in the list, and you will not see it. A name that is still different after the four rules needs a person and evidence.

After this step, count the different keys, and write the number down. It is the number of different names, and not yet the number of machines. The next step can lower it, when two names belong to one machine. It can also raise it, when two machines have used the same name.

## 3. Step two: match by evidence

Now some keys stay alone. To decide whether two of them are one machine, look for an **identifier**: a value that belongs to one machine only. Identifiers are not equally strong.

| Identifier | Strength | How it can mislead |
|---|---|---|
| Serial number, read from the machine | Strong | Some machines have none, and report a text such as "to be filled by the maker" |
| Serial number from an invoice | Good | Somebody typed it, or a repair replaced the part that holds it |
| Host name | Medium | Names are typed, changed and used again |
| Network address | Weak | An address can move to another machine overnight |
| Operating system, place, owner | None | Hundreds of machines share the same value |

Three situations come back again and again. Each one shows why a single value is not enough.

**One machine, two names.** A server gets a new name, and one source keeps the old one. The serial number is the same in both rows. This is one machine. Which name stays? Take the name that the machine itself uses today: the one from the newest direct reading.

**Two machines, one name.** An old server is replaced by a new one, and the new one gets the same name, so that nobody has to change the programs that use it. Two serial numbers stand beside one name. They are two machines, one after the other. Only one of them is alive.

**Two machines, one "serial number".** On some machines, the maker never stored a real number. The field then holds a standard text, and this text is the same on all of them. If you match without looking, you join machines that have nothing to do with each other. So look at the *value* before you trust the *column*. A real identifier looks like a number of this maker, and it does not appear on ten machines.

The last situation also gives you a good test. Before you use any column for matching, count how often each value appears. Blank cells and standard texts come to the top of the count at once.

### Count it once by hand

Here are six rows from three sources. The names are already clean, and the serial numbers are short to make reading easy.

| Row | Source | Key | Serial number |
|---|---|---|---|
| 1 | Agent | GMB-SRV160 | SN-A1 |
| 2 | Register | GMB-SRV160 | SN-A1 |
| 3 | Register | GMB-SRV166 | SN-B7 |
| 4 | Scanner | GMB-SRV161 | SN-B7 |
| 5 | Scanner | GMB-SRV162 | NOT SET |
| 6 | Register | GMB-SRV163 | NOT SET |

How many different keys are there, and how many machines?

There are five keys: 160, 161, 162, 163 and 166. Rows 3 and 4 share a real serial number, so 161 and 166 are one machine. The scanner read the name from the network, and the name in the register was typed, so GMB-SRV161 stays. Rows 5 and 6 share only a standard text. They have different names and nothing else in common, so they stay two machines. The result is four machines: 160, 161, 162 and 163.

Six rows, five keys, four machines. These are three different numbers, and only the last one answers the question "how many servers?"

### Write each match down

Do not write over the wrong name in the source. Make a small table with three columns: *other name*, *host*, *reason*. One line says, for example: "GMB-SRV31 is GMB-SRV131; same serial number in the agent and on the invoice."

This table is worth more than it seems. Next quarter the same four systems will send the same wrong names again. With the table, you settle them in a minute. Without it, somebody does the whole search again and may decide differently.

## 4. Step three: decide who is alive

You now have one row for each machine. Some of the machines have been gone for a long time. Which ones belong on the list?

This is a decision, and an organisation should take it once, in writing. Here is the choice of the bank:

> A machine is on the list if the directory, the agent or the scanner saw it in the last month. The purchase register alone never puts a machine on the list, and it never takes one off.

Look at what the bank has chosen here. The three technical sources had contact with the machine itself, and the register did not. A machine that finance has closed may still run under a desk. A machine that finance shows as "in use" may have been broken in spring.

You could choose differently. Two months would keep more laptops of people on long leave. One week would be too strict, because it would remove every laptop whose user is on holiday. Take a period, write it down, and use it for all hosts.

What happens to a machine that nobody saw? Do not simply delete it. Divide these machines into two groups:

- **Retired.** A record explains the silence: the machine was sold, destroyed or replaced, on a date that fits the last contact. You can close it.
- **To confirm.** Nothing explains the silence. A question goes to a named team, with a date for the answer. The list says "to confirm" until the answer comes.

A list with six open questions is more honest than a list without any. The reader sees what you know, and what you do not. Give each question an end date too. If nobody answers in time, ask the manager of that team. A question that stays open for a year has become a decision that nobody took.

## 5. Step four: choose a source for each fact

The machine is on the list. Now you fill its row, and the sources disagree again. The agent says that it runs one system, and the register says another.

The common mistake is to choose one "best" source and to copy everything from it. No source is best at everything. Choose a source **for each fact**, and take the one that is closest to it.

| Fact | Who is closest? | Why |
|---|---|---|
| Operating system | A reading from the machine itself: a scan that logged in, or the agent | It shows what is installed now. A purchase record shows what was ordered |
| Name | The machine itself | Everybody else repeats it |
| Owner | The field that owners check regularly | Whoever once paid may have nothing to do with the service today |
| Address | The scanner | It received an answer there |

Then add the second choice for each fact, in case the first source is silent. An order such as "the scan with login, then the agent, then the directory" is called an **order of sources**. Write it down *before* you look at the conflicts. If you decide while you look, you will choose the source whose answer you like.

### Fresh or close?

What if the closest source is old? The agent on a server has been silent since summer. In summer it read version 1 of a system. Last week the directory noted version 2. The agent is closer to the machine, but its reading is five months old, and a server can be upgraded in one night.

A good order therefore has two tests. The source must be close to the fact, **and** its reading must be fresh enough. The bank uses the same month as in step three. An old reading does not take part in the comparison, whatever its source.

And a guess stays a guess. A scan without login may report "probably Windows Server". If this is all you have, write it with the word "likely". A reader must be able to see the difference between a fact and a guess, three months from now, without asking you.

## 6. The list is a product

The result of the four steps is a table with one row for each machine. Beside the facts it needs columns that people often forget:

- **Seen by:** which sources showed the host, and when.
- **Settled:** for each conflict, which source won.
- **Open:** what is still a question, and who will answer.

Then somebody else can check your work without you. That is the real test of a reconciliation. If a colleague asks "Why is this server on the list?" and the row itself gives the answer, you are finished.

How often must you do this? The first time is slow. A few hundred hosts can take a day. After this, the table of other names and the order of sources do most of the work. Many organisations buy a tool that repeats the steps every night. The tool needs the same decisions as you do: which form the names take, what counts as the same machine, how long a silent host stays, and which source wins. If nobody in your organisation can say these four rules, the tool uses the rules of its maker, and you do not know what they are.

## Worked example

The events in this example are invented for the lesson.

### Finding

Mariam Qasim leads vulnerability management at the bank. On Thursday 7 January 2027 she compares two exports for the general servers. The key `GMB-SRV207` is in the agent's export. The key `GMB-SRV702` is only in the purchase register. Is a server missing from the agent, or is one name wrong?

### Evidence

- The agent on GMB-SRV207 made contact this morning. It read the serial number, which starts with SN-, and the system Windows Server 2022.
- The register's line for GMB-SRV702 shows the same serial number. The name was typed by hand.
- The register has no line for GMB-SRV207.
- The bank's general servers are numbered from 001 to 213, so no server has the number 702.
- The register says that the machine was bought with Windows Server 2019.
- **Not confirmed:** when the server was upgraded. No change record was found yet.

### Decision

It is one machine. The serial number was read from the machine by one source and copied from the delivery papers by the other, and both agree. The two names hold the same digits in another order, which fits a typing mistake, but this alone would not be enough. The name GMB-SRV207 stays, because the machine uses it today. The system is Windows Server 2022, because the agent read it this morning.

### Action

Mariam adds one line to the table of other names: "GMB-SRV702 is GMB-SRV207; same serial number in the agent and in the register." She asks finance to correct the name in the register. She asks the Server team for the change record of the upgrade.

### Check

In the next export from finance, the name is corrected, and the line in the table is no longer needed. The number of different keys goes down by one, and the number of hosts on the list stays the same. If the number of hosts also changed, the correction touched something else.

## Knowledge check

1. After cleaning, two keys are left: GMB-SRV055 and GMB-SRV55. A colleague wants a new rule that removes zeros from all names. What is your answer?

Answer: No new rule. It could join other machines without anybody noticing. Look for an identifier, such as the serial number. If it is the same, write one line in the table of other names.

2. Two laptops have the same value in the serial number column: "System Serial Number". Are they one machine?

Answer: The value is a standard text, and not a number of one machine. It proves nothing. Use another identifier, or keep them as two machines until you have evidence.

3. A colleague compares all conflicts first. Then he says: "The directory looks best to me, so let it win everywhere." Name two problems.

Answer: He chose after he had seen the conflicts, so he may have chosen the answers that he likes. And one source for every fact is not enough: the directory may be good for the owner, and still be further from the operating system than a scan that logged in.

## Key terms

- **Identifier** — A value that belongs to one machine only, such as a real serial number.
- **Key** — The cleaned form of a name that you use to match rows from different lists.
- **Order of sources** — The written rule that says, for each fact, which source is used first and which one next.
- **Reconciliation** — Comparing several lists of the same things, explaining each difference, and making one list that you can defend.
- **Retired** — Of a host: a record explains why it is gone, and the date fits its last contact.

## Summary

- Clean only the form of a name. A name that still differs needs evidence and a person.
- Match by an identifier, and look at its values first. A standard text is not a serial number.
- Machines that nobody saw are either retired, with a record, or a question for a named team.
- Choose a source for each fact, close and fresh, and write the order down before you see the conflicts.
- **At work this week:** take five names from two lists that do not match, and find out what each difference really is.

## References

- *SP 800-40r4: Guide to Enterprise Patch Management Planning*, section 3.2, NIST: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- *CIS Critical Security Control 1: Inventory and Control of Enterprise Assets*, Center for Internet Security: https://cas.docs.cisecurity.org/en/latest/source/Controls1/
