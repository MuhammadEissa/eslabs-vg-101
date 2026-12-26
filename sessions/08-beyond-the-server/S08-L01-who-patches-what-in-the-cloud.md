# S08-L01 — Who patches what in the cloud

## Overview

A hospital receives four messages about flaws in its cloud services on one morning. For some of them the provider has already done the work. For others nobody will do anything until the hospital acts. This lesson shows you how to find the line between the two, and how to write it down before the next message comes.

## Learning objectives

- **VG101-S08-O1** Divide patching duties with cloud and SaaS providers

## 1. Four messages on one morning

Al Noor Health is a fictional hospital group in Abu Dhabi. Its research office uses one account at a **cloud provider**, a company that rents out computers, storage and programs over the internet. On Tuesday 26 January 2027 Maha Idris, the IT operations manager, finds four messages on her desk. All flaws in them are invented.

| | Message | About |
|---|---|---|
| 1 | "A flaw in Ubuntu lets a stranger stop a server. A fixed package is out." | A virtual machine that the research office started itself |
| 2 | "A security update of your database engine is required. We will install it on Sunday at 04:00." | A database that the provider runs |
| 3 | "A flaw in a Java library. Our service was updated yesterday." | The website on which patients book a visit |
| 4 | "A flaw in the old phone app. Customers must block old versions in their settings." | The program with which staff report their expenses |

A colleague says: "It is all in the cloud, so the provider patches it. That is what we pay for." Another one says: "We do not trust them. We must patch everything ourselves." Both are wrong, and both mistakes are common. The first one leaves message 1 and message 4 open for ever. The second one wastes time, because nobody at the hospital can install anything in the service of message 3.

Maha has one hour of one person today. Which of the four needs it?

Before you read on, choose. The answer is at the end of section 2.

## 2. The line moves with the kind of service

In your own server room, everything is your work: the building, the machine, the operating system and the program. In the cloud, a part of this work moves to the provider. How big this part is depends on **what you rent**. There are three common kinds.

- **IaaS** (infrastructure as a service): you rent a computer. In most cases it is a virtual machine, a computer made of software that runs on the provider's hardware. You choose the operating system, and you look after it.
- **PaaS** (platform as a service): you rent a place in which your program or your data can run, for example a managed database. The provider looks after the operating system and often also after the engine, which is the database program itself.
- **SaaS** (software as a service): you rent a finished program and use it in a browser. Microsoft 365 is an example. The provider looks after the program.

The word for this division is **shared responsibility**. In short:

| Who must install the fix? | IaaS | PaaS | SaaS |
|---|---|---|---|
| Hardware and the provider's own network | Provider | Provider | Provider |
| Operating system | **You** | Provider | Provider |
| Engine, for example the database program | **You** | Provider, often at a time that you choose | Provider |
| Your own program and its libraries | **You** | **You** | There is none |
| Settings, accounts, your data | **You** | **You** | **You** |
| Add-ons on your own computers | **You** | **You** | **You** |

Look at the last two rows. They never leave you. No kind of service takes away your settings, your accounts and the software on your own computers.

Now the four messages:

- **Message 1** is IaaS. The hospital installs the package, or nobody does. This one needs the hour today.
- **Message 2** is PaaS. The provider installs the update. The hospital must know that the database stops for some minutes on Sunday, and must check on Monday that the study programs work.
- **Message 3** is SaaS, and the work is done. The hospital writes down the message with its date. There is nothing to install.
- **Message 4** is SaaS too, but the last step is a setting. The provider cannot do it, because the setting belongs to the customer. It takes ten minutes, if somebody knows that it is their job.

So the hour goes to message 1, and ten minutes go to message 4. The name "cloud" did not decide this. The kind of service and the kind of step did.

## 3. What the providers say themselves

You do not have to guess where the line is. The providers publish it. Read the page of *your* provider for *your* service, because the details are different.

Amazon Web Services (AWS) says it in one sentence about patching: "AWS is responsible for patching and fixing flaws within the infrastructure, but customers are responsible for patching their guest OS and applications." The *guest OS* is the operating system inside a virtual machine that you rent. The same page asks customers to choose services carefully, "as their responsibilities vary depending on the services used".

Microsoft publishes a table for its Azure cloud. For a rented machine, the operating system belongs to the customer. For PaaS and SaaS it belongs to Microsoft. For applications on PaaS and on SaaS, the table says "Shared". Data, accounts and settings belong to the customer in every column. Microsoft adds that the page is guidance and does not change a contract. Your contract counts.

### The same program can have two different lines

One example shows why you must look at the exact service. A **container** is a program that is packed together with everything it needs, so that it runs in the same way on every computer. The next lesson explains containers in detail. For now, only this: a container needs a computer on which it runs.

With Amazon's container service you can choose who looks after that computer:

| | Your containers run on machines that you rent | Your containers run on "Fargate", where you see no machine |
|---|---|---|
| Hardware | AWS | AWS |
| Operating system of the machine | **You** | AWS |
| The files inside your container | **You** | **You** |

It is the same provider and the same program, with a different line. Somebody ticked one box when the service was set up, perhaps two years ago. If you do not know which box it was, you do not know who patches.

And the last row is the same on both sides. The provider keeps the *place* for your container healthy. What is *inside* your container is always your work.

## 4. Four places where work gets lost

The line is clear on paper. In real life, work gets lost at four places. All four have the same cause: each side believes that the other one acts.

### "Available" is not "installed"

A managed database gets updates from the provider. But not every update is installed for you. AWS, for example, shows a state for each update of its database service. *Required* means that it will be installed, and you can only move the time a little. *Available* means that it is ready and waits for you. The AWS documentation says that such an update "will not be applied to the resource automatically".

So an "available" update can wait for a year, and everybody believes that the provider looks after the database. The provider does. It made the update, told you, and waits for your click.

### The big version is yours

A provider keeps your database healthy *inside* the version that you chose. Moving to the next main version can break your program, so the provider leaves it to you. One day the old main version reaches its **end of support**, the date after which the maker no longer publishes security updates for a version. Then the provider writes to you, sets a date, and may move you by force. If the first person who reads that message is on holiday, the hospital learns about it when the program stops.

### Add-ons and connectors

Many SaaS programs come with a small piece that you install yourself: an app on a phone, an add-on in a browser, or a **connector**. A connector is a program on your own server that passes data between your network and the service. The provider updates the service in one night. The piece on your side stays as it is. It often contains the same libraries with the same flaw.

When a SaaS provider writes "we have fixed it", ask one question: **"Is any part of your product installed on our side?"**

### Things that nobody remembers

A virtual machine for a test. An account at a second provider, paid with a credit card. A service that one department bought. None of them is on your list, so no message about them reaches you. Session 02 showed how to find such machines. The bill of the cloud provider is a very good list: people forget to tell you about a machine, but the provider never forgets to charge for it.

## 5. How to read a provider's message

A message of a provider is not evidence like a line from your own scan. You cannot look inside the service. But you can read the message well. Ask five questions:

1. **Is it about something that we use?** The same provider may have twenty products.
2. **Does it say what the provider has done, and on which date?** "We are working on it" is not done.
3. **Does it leave a step for the customer?** Look for words such as "customers must", "we recommend", "from version … on" and "in your settings".
4. **Does it speak about parts on our side?** Apps, add-ons, connectors.
5. **Does it give a reason when it says "not affected"?** "We do not use this library" is a reason. "Our service is safe" is not.

If the answers are good, keep the message, write its date into your list and close the entry **for the provider's part**. If something is missing, write back with one clear question and a date. What if a provider writes nothing? Silence is not an answer. One rule is enough for all services. If a provider has said nothing about a flaw, ask, with a date, unless a fact shows that the service cannot hold the flaw. A fact is, for example, that the service is built without the library. "We think it is not there" is not a fact. Write the fact into your list, and nobody will ask again next week.

Can you force a SaaS provider to answer? Only if the contract says so. This is the reason why vulnerability management must speak with the people who buy software. Four lines in a contract help more than ten angry messages later:

- within how many days the provider tells you about a serious flaw;
- within how many days the provider fixes it;
- which parts on your side it will name;
- a contact person or address for security questions.

### What you cannot check

Do not scan a provider's service to test an answer. It is not your system. Providers publish rules about which tests a customer may run, and against what. Session 03 gave the rule for this course: you need a written permission of the owner. For a SaaS service the owner is the provider.

You can check your own side: the version of your connector, your settings, the state of your database in the provider's console, and the operating system of your virtual machines. This is where most of the lost work is.

### Whose clock runs?

Your service levels, the days in which you must fix a flaw, count for your own steps in the cloud as for any other host. If the open step belongs to the provider, you cannot fix it, but the risk is still yours: your data is in the service. So the entry stays on your list with the name of the provider, the date of your question and the date of the promised answer. If the promise is broken, your management decides: wait, protect the data in another way, or stop using the service for some days.

## 6. Write the line down

A list of duties for each service saves you on the morning with four messages. It is short. One row for each service is enough:

| Service | What we rent | The provider does | We do, and who | Parts on our side | Where messages arrive |
|---|---|---|---|---|---|
| Study database | Managed database | Installs required updates | Research office: chooses the time for available updates and the main version | None | shared mailbox of IT operations |
| Booking website | SaaS | Everything in the service | Clinical applications team: accounts and settings | None | shared mailbox of IT operations |
| Expenses | SaaS | Everything in the service | Collaboration team: accounts, settings, allowed app versions | Phone app | one employee's own mailbox: **to be changed** |

Three things make such a list useful.

**A name or a team in every "we do" cell.** "The customer" is not a person. If the cell says "IT", nobody will read the next message.

**A shared mailbox.** Messages to one employee are lost on the day on which that person leaves.

**A date on which you read the list again.** Somebody will change a service, tick another box or add a connector. Once a year, and at every new service, you read the row again.

You may know the RACI table of Session 01: it says for each task who does the work and who answers for it. This list does the same for cloud services, in a smaller form. The new idea is only that one of the parties is outside your organisation.

## Worked example

The service, the flaw and the message in this example are invented.

### Finding

On Wednesday 27 January 2027 the provider of the study database writes: "Main version 14 of the engine reaches its end of support on 30 April 2027. After this date we stop giving security fixes for it. From 1 June we will move remaining databases to version 15."

### Evidence

- The provider's console shows that the study database runs version 14. It also shows one update with the state *available* since 9 November.
- The contract says that the provider patches the engine. It says nothing about main versions.
- The research office owns the study program. Its developer says: "We have never tested it with version 15."
- **Not confirmed:** whether anybody read the message of November. It went to an employee who left the hospital in December.

### Decision

These are two separate steps for the hospital, and none for the provider. The available update is a small one inside version 14. It can go in at once. The move to version 15 is a change with a test. It must be finished by 30 April. To wait for the forced move on 1 June is too late, because in May the database would run without fixes.

### Action

The research office installs the available update on Sunday 31 January and accepts ten minutes without the database. Its developer tests the study program on a copy with version 15 until the end of February. The move is planned for a Sunday in March. If the test fails, four weeks are left to repair the program. Maha changes the address for provider messages to the shared mailbox.

### Check

On Monday 1 February the console shows no waiting update, and the study program opens and saves a record. In March the console shows version 15. The next message of the provider arrives in the shared mailbox: Maha asks the provider to send a test message, and does not wait for a real one.

## Knowledge check

1. A company runs its web shop on virtual machines that it rents at a cloud provider. A flaw in the operating system becomes known. Who installs the fix, and why?

Answer: The company. It rents a computer (IaaS), so the operating system inside the virtual machine is its own work. The provider patches the hardware and the software below the virtual machine.

2. A provider's console shows an update for your managed database with the state "available". The provider's page says that it patches the engine. Is there anything to do?

Answer: Yes. "Available" means that the update is ready and waits for you. Somebody on your side must choose a time and start it. A "required" update would be installed by the provider at a time that you can only move a little.

3. A SaaS provider writes: "The flaw is fixed in our service since yesterday." Which question do you ask before you close the entry?

Answer: Whether any part of the product is installed on your side, for example an app, an add-on or a connector. Such a part keeps the old library until you update it.

## Key terms

- **Cloud provider** — A company that rents out computers, storage and programs over the internet.
- **IaaS** — Infrastructure as a service: you rent a computer, and you look after its operating system and programs.
- **PaaS** — Platform as a service: you rent a place in which your program or your data runs, and the provider looks after the operating system.
- **SaaS** — Software as a service: you rent a finished program and use it over the internet, and the provider looks after the program.
- **Shared responsibility** — The division of security work between a cloud provider and its customer, which depends on the kind of service.
- **Connector** — A program on your own server that passes data between your network and a cloud service.
- **Container** — A program that is packed together with everything it needs, so that it runs in the same way on every computer.

## Summary

- The line between you and the provider moves with the kind of service: IaaS, PaaS or SaaS.
- Settings, accounts, your data and the parts on your own computers always stay your work.
- "Available" means that an update waits for you. The main version is your choice too.
- A provider's message is complete when it says what was done, when, and what is left for you.
- This week: choose three cloud services that you use, and write one row for each: who patches, what you do, who reads the messages.

## References

- *Shared Responsibility Model*, Amazon Web Services: https://aws.amazon.com/compliance/shared-responsibility-model/
- *Shared responsibility in the cloud*, Microsoft: https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
- *Amazon ECS shared responsibility model*, Amazon Web Services: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security-shared-model.html
- *Maintaining a DB instance*, Amazon Web Services: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
