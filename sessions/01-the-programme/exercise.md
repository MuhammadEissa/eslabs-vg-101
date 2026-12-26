# Exercise 01 — The five weakest statements of an old policy

## Objectives

By the end of this exercise you will be able to:

- **VG101-S01-O3** Assign roles between security, IT operations, application owners and risk owners
- **VG101-S01-O4** Write policy statements and service levels that can be measured

Time: about 1 hour.

## Scenario

Gulf Meridian Bank is a fictional bank in the UAE. Its vulnerability and patch management policy, GMB-POL-VM version 1, was signed on 5 March 2023. The bank is going to replace it.

Mariam Qasim leads vulnerability management. She has asked you to help. She does not want a completely new document yet. She wants to know which statements of the old policy cause the most trouble, and what should stand in their place. Her message to you is short:

> Twelve statements. Bring me the five weakest, and write me five better ones. I will take them to the CISO, so I need the reason for each change.

## Before you start

**Files.** Both are attached to this exercise. You can open them with a text editor or a spreadsheet.

| File | What it holds |
|---|---|
| `policy-v1.txt` | The twelve statements of the old policy, the same as below |
| `exercise-01-worksheet.csv` | For your own draft; do not submit it. A blank worksheet with one row for each of your five choices. Columns: `choice`, `statement_number`, `what_is_wrong`, `measurable_rewrite`, `role_that_owns_it`, `how_it_will_be_measured` |

**The policy.** These are the words of version 1. Judge the words, not what you think the author wanted to say.

1. This policy applies to all production systems and to the systems that support them.
2. The head of IT Infrastructure signs and dates the last page of this policy every March, even when nothing in it changes.
3. Security engineering scans every domain controller and every bank-managed member server once a week, with an account that can log in.
4. Security engineering opens a ticket for every finding rated Critical within 2 working days of the scan. The ticket names the team that must fix it.
5. Findings rated High or Critical are fixed within 14 days.
6. Urgent updates are installed as soon as the business allows it.
7. The Server team installs the monthly Windows updates on every bank-managed member server within 30 days of their release, and Directory services does the same on every domain controller. The installation date in the change record is the evidence.
8. At least 95 per cent of servers are up to date at the end of every month.
9. A service owner who does not like the date of a restart may refuse it once for each monthly update. The change manager writes the refusal and the new date in the change record.
10. The change manager approves every change to a server before it starts. The approval time and the start time in the change record are the evidence.
11. No server runs software with a known flaw for more than 30 days. The patching tool's list of installed updates is the evidence.
12. An exception to this policy needs the signature of the head of the department that asks for it. The signed paper form is kept in a binder at Security engineering.

**The selection test.** Use this meaning of "weakest", and no other:

> Weakest means: two strangers with the same records could not agree whether it was met, or whether it applies.

The strangers know only the words of the statement. They may open the bank's normal records, such as scan reports, tickets and change records. When a statement names a record as its evidence, only that record counts as proof.

Nearly every statement here could be improved. That does not make it one of the five weakest. Judge by this test, and by nothing else.

**Facts about the bank.** You may use these in your rewrites. They are true on 31 December 2026.

| Subject | Fact |
|---|---|
| Severity ratings | The scanner gives every finding one of four ratings: Low, Medium, High or Critical. Critical is the highest. The rating is in the scan report |
| Working days | Monday to Friday |
| Change record | One for each change. It holds the servers, the approval and its time, the start time of the change, the time of installation on each server, and any date that a service owner refused |
| Computers and devices | 6 domain controllers (the servers that check every staff sign-in), 420 member servers (other Windows servers in the bank's domain), 1,850 workstations, 38 Linux servers, 21 network and security appliances |
| Who manages the member servers | The bank manages 300. Vendors manage 120 under contract |
| Cloud | 12 container images (packaged applications) and several cloud services |
| Normal monthly Windows server run | Goes in groups. The last check is complete 27 days after the release, when everything goes well |

| Role | What it does |
|---|---|
| CISO | The most senior person responsible for security |
| Head of IT Infrastructure | Leads the department that runs the bank's servers. Signed version 1 of the policy |
| Security engineering | Scans, checks findings, opens tickets and reports. The vulnerability management lead, Mariam Qasim, works here |
| Patching teams | Server, Endpoint (workstations), Linux, Network security (appliances), Directory services (domain controllers), Cloud |
| Service owner | The department that answers for a service, for example Digital Channels for internet banking. Agrees downtime |
| Change manager | Approves changes and keeps the change calendar |
| Vendor | Patches the servers that it manages, by contract |

**Your own numbers.** You must choose some numbers, such as days. There is no single right number. Choose one that you can defend, and give the reason in a few words. You may use the facts above and the outside numbers in the optional box of Lesson S01-L04.

## Tasks

1. Read all twelve statements once without judging. Then put the selection test to each one. Would the two strangers agree? Write yes or no, and a reason of a few words. These notes are for you. You do not submit them.
2. Choose the **five weakest** statements. If you have more than five candidates, keep those for which the strangers would have least chance of agreeing.
3. For each of the five, explain **what is wrong**. Name the missing or unclear decision. "It is vague" is not enough: say which word or gap causes the problem, and what could go wrong at the bank because of it.
4. For each of the five, write a **measurable rewrite**. Use the five questions from Lesson S01-L04: who, does what, to which things, by when or how often, shown by what. One to three sentences are enough. If you would delete the statement, write what stands in its place.
5. For each of the five, name the **role that owns it**: the one role that answers for the result. When your new rule is not met, this is the role that must explain why. If several teams do the work, name the role that stands above them, or write "the lead of the patching team for that host", because each host has only one. For a server that a vendor manages, write the service owner. If a different role does the work or makes the check, name it as well and say which is which.
6. For each of the five, write **how it will be measured**: which record you would open, what you would count or compare, and how often.
7. Test your five rewrites. Read them beside the seven statements that you kept. Do any two of them give different answers to the same question? Correct your rewrites if they do. If the gap is in a statement that you kept, you do not have to repair it: name it in one line under NOTES in the template.

## What to submit

Submit the exercise of this session before you open the next session. Later sessions show results of earlier labs.

**The limit.** One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Text beyond that is lost, and you may see no warning. Keep yours under 18,000. A complete answer needs far less.

Submit everything as text in the **Exercise 01 deliverable** practical, with the template there. For each of your five statements give:

- its number;
- what is wrong with it;
- your measurable rewrite, with the reason for any number that you chose;
- the role that owns it;
- how it will be measured.

The last line of the template, NOTES, is optional. It is for a gap that you found in a statement you kept, in task 7. It carries no marks of its own.

You do not need to submit your notes from task 1 or the worksheet. Use only the fictional bank. Do not include the name, the policy or the data of a real employer.

## References

- Lessons S01-L03 (Who finds, who fixes, who decides) and S01-L04 (Policy rules that can be measured) in this session.
- *Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology*, NIST SP 800-40 Rev. 4 (April 2022), National Institute of Standards and Technology: https://csrc.nist.gov/pubs/sp/800/40/r4/final
