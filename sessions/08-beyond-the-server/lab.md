# Lab 08 — Follow one library through images and cloud services

## Objectives

By the end of this lab you will be able to:

- **VG101-S08-O1** Divide patching duties with cloud and SaaS providers
- **VG101-S08-O2** Rebuild container images instead of patching running ones
- **VG101-S08-O4** Use an SBOM and VEX to find affected software

Time: 4 hours or a little more, in two sittings. No scanner is needed.

The first sitting is Tasks 1 to 3, about 1 hour and 45 minutes. The second is Tasks 4 to 7 and the writing, about 2 hours and 30 minutes. Task 3 ends with a good place to stop.

## Scenario

It is Thursday 14 January 2027 at Gulf Meridian Bank, a fictional bank in the UAE. On Monday 11 January the bank searched its first SBOMs (lists of what is inside its software) for one flaw in **Spring Framework**, a library that many Java programs use. The search found something, so the clock of this flaw started on 11 January.

Mariam Qasim leads vulnerability management. She writes to you:

> Everybody tells me something different. The registry shows a fixed image, the developers say "not affected", and one provider says we are done. Show me where this library really is, who must act in each place, and which entries I may cross out. Then give the Cloud team one plan that they can start today.

The flaw is real. Its score and its dates come from the snapshot of 25 December 2026. The images, the containers, the services and all messages are invented.

## Before you start

**Files.** All eight are attached to this lab.

| File | What it holds |
|---|---|
| `s08-flaw.txt` | The flaw in short: affected and fixed releases, when a program is at risk, the credits |
| `s08-containers.csv` | Every running container, with the digest of the build that it was started from |
| `s08-builds.csv` | The builds in the registry `gmb-images` |
| `s08-components.csv` | One line for each component in the SBOM of each build |
| `s08-sbom-doc-upload.json` | The full SBOM of one build, in the CycloneDX format. It also shows which component includes which |
| `s08-vex-bank.json` | The VEX statements of the bank's Cloud team about its own images |
| `s08-vex-supplier.json` | A VEX document of one of the bank's suppliers |
| `s08-services.csv` | The managed databases and SaaS applications of the bank, and the last message of each provider |

The component list is an extract. It holds language packages and supplied programs, and no operating system packages. Look for the one flaw of this lab only.

### The columns

| File | Columns |
|---|---|
| `s08-containers.csv` | `container` (its name), `image`, `digest` (of the build that runs), `started_at` |
| `s08-builds.csv` | `image`, `tag`, `digest`, `built_at`, `service_owner`, `exposure` (`internet` if a stranger on the internet can reach the service, otherwise `internal`), `service_rating` (how important the service is to the bank) |
| `s08-components.csv` | `image`, `tag`, `digest`, `component` (the name in the SBOM), `version`, `identifier` (a purl or a CPE name), `parts_listed` (`no` if a supplier delivered the component without a list of its own parts) |
| `s08-services.csv` | `service`, `kind`, `bank_host` (a server of the bank on which an add-on of this service is installed), `message_date`, `message` (empty if the provider has said nothing) |

Versions and tags start with a `v`, for example `v2.4.1`. Without it, some spreadsheets would read them as dates. The `v` is not part of the version.

### The names of one library

The same library has more than one name. Build tools for Java call its group `org.springframework`, and its packages `spring-core` or `spring-context`. The CPE dictionary calls it `spring_framework`, with the vendor name `vmware`. Read in `s08-flaw.txt` which package holds the flawed code.

### The bank's rules for this lab

**When does a VEX statement rule an entry out?** All five must be true:

1. The status is `not_affected`.
2. The statement is about the build that runs, or about the exact version of the supplied component in it.
3. It gives a reason, and the reason is also true for your own installation, with its settings and add-ons.
4. It does not contradict the SBOM.
5. It is the latest statement about this product.

In every other case the entry stays open and is treated as affected. An entry that is ruled out stays on the list with its statement. It is not deleted.

The Cloud team writes its statements about the bank's own images as they run at the bank, with their real settings. No add-ons are installed in these images. So a reason in `s08-vex-bank.json` speaks about your own installation, unless another file or a later statement shows that it is not true.

**Which class?** The bank's priority rule of Session 05 is used without a change. One service, with all the containers of one image, counts as one host. For this flaw the rule comes down to this:

- The score is 7.0 or more, and the flaw is not on the KEV list. So the start is P2 for a service that the internet can reach, and P3 for an internal one.
- The EPSS value is below 0.10. So the only reason for a raise is the rating `Critical`. P3 then becomes P2, and P2 stays P2.
- No control on the path counts for these services.

| Class | Fix within | Due date | An exception is approved by | Longest exception |
|---|---|---|---|---|
| P2 | 14 days | 25 January | CISO | 30 days from the due date |
| P3 | 30 days | 10 February | Service owner and vulnerability management lead | 90 days from the due date |

The CISO is the most senior person responsible for security in the bank.

**Who does what?**

- The Cloud team builds and redeploys every image. The service owner agrees the time and owns the risk. No maintenance window is needed: the containers are replaced one after the other, in office hours.
- Work: 3 hours to rebuild, test and redeploy one image. 1 hour to redeploy an image that is already rebuilt.
- The Cloud team has 4 free hours today and 4 on Friday 15 January. In each later week it has 24, and not more than 5 on one day. Work on one image may go over two days.
- A P2 change should be finished within two working days of the decision, and a P3 change within five. Three kinds of work are allowed to take longer: work that waits for a supplier, work that needs new code first, and work on a server that has a fixed window. For these, the change is made at the first possible time. The due date counts for all.
- `s08-flaw.txt` says when the code of a service must change first. In this case its developers need six working days before the rebuild. They belong to the service owner's department and can start on Friday 15 January.
- An older release of a supplied program is not a way out. The suppliers support only the newest release at the bank, and an older one cannot read the data that the newer one has stored.
- The core application servers are GMB-APP01 to GMB-APP12. They are internal, and their rating is High. IT Infrastructure owns them and agrees the time. The Server team installs add-ons on them by hand: 4 hours for the fix and 1 hour for the server. Their next window is the night of Tuesday 2 February. A change needs three working days of notice.
- For cloud services, the Cloud team looks after the managed databases, and IT Collaboration looks after the settings, the accounts and the contacts of the SaaS applications.
- If a provider has said nothing about a flaw, ask, with a date, unless a fact shows that the service cannot hold the flaw.
- The engine of the managed databases is not written in Java, and the provider runs nothing else on them. So they cannot hold a Java library. Nobody at the bank knows how the SaaS applications are written.
- Working days are Monday to Friday.

**What proves that a container is fixed?** Two facts, read from the running container: its digest is the digest of the fixed build, **and** it was started after that build was made.

## Tasks

### Task 1. Put the three tables together

1. Make a new workbook, for example `lab08.xlsx`, with three sheets named `containers`, `builds` and `components`.
2. Open `s08-containers.csv`, copy all its cells and paste them into cell A1 of the sheet `containers`. Do the same with the other two files. If a window asks about the separator, choose the comma. **Do not save over the CSV files.**
3. Look at the first sheet. If everything is in column A, the commas were not read as separators. Then close the CSV without saving, and open it with the import function: in Excel "Data", "From Text/CSV", with the comma as delimiter.
4. In the sheet `components`, type the word `jackson` into cell K1. It is only a test word.
5. Add these columns. Type the heading in row 1 and the formula in row 2, and copy the formula down to the last row. If your spreadsheet uses semicolons between the parts of a formula, replace each comma with a semicolon.

| Sheet | Column | Heading | Formula in row 2 |
|---|---|---|---|
| `containers` | E | `tag` | `=INDEX(builds!B:B,MATCH(C2,builds!C:C,0))` |
| `containers` | F | `built_at` | `=INDEX(builds!D:D,MATCH(C2,builds!C:C,0))` |
| `builds` | H | `running` | `=COUNTIF(containers!C:C,C2)` |
| `components` | H | `found` | `=IF(K$1="",0,IF(ISNUMBER(SEARCH(K$1,D2&" "&F2)),1,0))` |
| `components` | I | `running` | `=COUNTIF(containers!C:C,C2)` |

6. Type `=SUM(H2:H16)` into cell J1 of `builds`, and `=SUM(H2:H68)` into cell K2 of `components`.

Column F of `containers` may show a number such as 46000. It is a date: give the column a date format.

**Checkpoint.** Compare these numbers before you go on:

| Sheet | Rows without the heading | Other check |
|---|---|---|
| `containers` | 36 | No error in columns E and F |
| `builds` | 15 | J1 gives 36 |
| `components` | 67 | With `jackson` in K1, K2 gives 10 |

The word `jackson` is another library. If a sum is wrong, look for a formula that was not copied to the last row, or for a space after a digest.

### Task 2. Find the library

1. Now type a search word for our library into K1 of the sheet `components`. Column H shows 1 for each line that holds this word in its name or its identifier, and K2 counts them. Capital letters make no difference.
2. Try at least two different words. For each one, write down how many lines it finds. What does it miss, and what does it find that is not our library?
3. Work out which builds hold Spring Framework, and in which release. Compare each release with `s08-flaw.txt`.
4. Now go to the running containers. For each of the 12 images, write down the release in the running containers and the number of containers with an affected release. Use column I of `components`, and columns E and F of `containers`.
5. Which builds hold an affected release, although no container runs them? What should happen to them?

Open `s08-sbom-doc-upload.json` in a text editor or a web browser. Look at the part `dependencies`. Each entry says: this component (`ref`) needs these ones (`dependsOn`). Follow the lines from the image down. Does this image hold our library? If yes, which component brings it in?

### Task 3. Read the VEX statements

Open both VEX files in a text editor or a web browser. Each entry under `statements` holds:

| Field | Meaning |
|---|---|
| `vulnerability` | The flaw |
| `timestamp` | When the statement was made |
| `products` | What the statement is about. For an image, the purl holds the digest and the tag. In the digest, `%3A` stands for a colon |
| `subcomponents` | The component inside the product that has the flaw |
| `status` | `not_affected`, `affected`, `fixed` or `under_investigation` |
| `justification`, `impact_statement`, `status_notes`, `action_statement` | The reason, or what to do |

There are nine statements in the two files together. For **each** one, write one line: what it is about, and whether it rules an entry out by the bank's five conditions. If it does not, say which condition fails, or what the statement tells you instead. An example for an invented image: "stock-list v2.2.0, fixed. Rules nothing out: the status is another one. It tells me that this build holds the fix, so I check where it runs."

Then name every image that holds an affected release and for which **no** statement speaks about the build that runs.

**This is a good place to stop.** Save the workbook, and write Parts 1 and 2 of your answer.

### Task 4. Decide the result of each image

Give each of the 12 images one of these results:

- **Not present:** the SBOM shows that the library is not in the running build.
- **Fixed:** the library is there, and every running container holds a fixed release.
- **Ruled out:** an affected release is there, and a VEX statement meets all five conditions.
- **Cannot tell yet:** the SBOM does not say enough.
- **Must be changed:** everything else.

For every image that must be changed, give the class and the due date. For every "cannot tell yet", write the question and the person or organisation that you ask.

### Task 5. Divide the work with the providers

Go through the nine rows of `s08-services.csv`. For each one, answer two questions:

1. **Who does the next step:** the provider, or which team of the bank? "Nobody" is possible, if you can say why.
2. **What is the next step?** Say whether it is about our library or about another matter.

Look also for places under the bank's own care, apart from the images, that hold an affected release. If you find one, treat it like a finding: give its host, class, due date and the team that makes the change. If you find none, write "none".

### Task 6. Write the plan

Make one table for everything that must be changed. The first part holds what the Cloud team can start by itself, in the order in which it starts. The second part holds the work that must wait for somebody else first, with the earliest due date first. For each line give:

- the image or host, and the number of containers that change;
- the kind of work: rebuild and redeploy, redeploy only, change the code first, or wait for somebody outside the bank;
- who does it, and who agrees the time;
- the hours, and the day on which it will be finished.

Look at the free hours of the Cloud team. A higher class goes first. If two lines are equal, use the next rule: a service that the internet can reach goes first; then the work with fewer hours; then the higher rating; then the name in the order of the alphabet. In the second part, use these rules for lines with the same due date.

Under the table, answer two questions:

1. Which exact facts will show that a change of containers is finished? If a fixed build is already in the registry, give the values that you can write down today: the first eight characters of the digest after `sha256:`, the time of the build and the number of containers. Which of the facts proves nothing alone? Give one container from the files as an example.
2. For the work that depends on somebody outside the bank: what do you ask for today, and what happens on the due date if no fix has arrived? Name who approves it and until when. Propose one way to protect the service until then.

### Task 7. Answer two messages

1. A developer of `mobile-api` writes: *"I can open a session in each running container this afternoon and replace the library file. It takes thirty minutes. Then the scan is green and you can skip the rebuild."* What do you answer?
2. A service owner writes: *"There is a statement that we are not affected, and you accepted it. Please remove us from this list for ever."* Suppose that all five conditions are true. What do you answer? Name two events after which the entry must be checked again.

## What to submit

Submit the lab of this session before you open the next session. Later sessions show results of earlier labs.

Copy the template from "Lab 08 deliverable" into your answer and fill in every line. It has five parts:

1. Where the library is, from Tasks 2 and 4.
2. The nine VEX statements, from Task 3.
3. The nine cloud services, from Task 5.
4. The plan, from Task 6.
5. The two messages, from Task 7. At most 120 words each.

One answer holds at most 20,000 characters, counting spaces and line ends, and no attachment. Keep yours under 18,000. Do not paste the tables of the workbook, and do not submit the workbook.

## References

- *CVE-2026-59374: Spring Framework*, VMware Spring: https://spring.io/security/cve-2026-59374
- *OpenVEX Specification v0.2.0*, OpenVEX: https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md
- *CycloneDX Bill of Materials specification*, OWASP and Ecma International: https://cyclonedx.org/specification/overview/

Credits for the data: CVSS is owned by FIRST and used by permission. EPSS is published by the EPSS Special Interest Group at FIRST. This product uses the NVD API but is not endorsed or certified by the NVD. CISA does not endorse this course.
