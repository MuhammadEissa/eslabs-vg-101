# S08-L04 — What is inside: SBOM and VEX

## Overview

A flaw becomes known in a library that no list of your company names. The library may be hidden inside twenty programs. This lesson shows you two documents that answer the question "Do we have it, and does it matter?": the list of what is inside a program, and the maker's word about one flaw in it. It also shows you when you must not believe them.

## Learning objectives

- **VG101-S08-O4** Use an SBOM and VEX to find affected software

## 1. "Do we have it?"

On Sunday evening a flaw becomes known in a library with the name QuickParse. The library, the programs and the companies in this lesson are invented. QuickParse reads files in one common format. A stranger can send a crafted file and take over the program that reads it. The flaw is rated Critical. A fixed release, 2.8.1, is out.

On Monday morning the head of IT operations asks you one question: "Do we have it?" You look at three lists:

| Where you look | What you find |
|---|---|
| The list of installed programs | Nothing with this name |
| The report of the network scan | Nothing |
| The list of bought software | 140 names, and QuickParse is not one of them |

May you answer "No"?

You may not. A **library** is a collection of ready-made functions that several programs share. Developers build it into their programs. Nobody installs it, so it stands on no list of installed programs. Nobody buys it, so it stands on no invoice. It is inside a file of another program. In December 2021 many companies had this experience with Log4j, a library for writing logs: the flaw was public in one day, and the search inside their own programs took much longer.

So your honest answer on Monday is: "I cannot tell yet." To do better, you need a list of what is *inside* each program, before the bad Sunday comes.

## 2. A list of ingredients

A **software bill of materials**, or **SBOM**, is this list. CISA, the US agency, calls it "a list of ingredients that make up software components". You know such a list from food. You read on a packet that a cake contains nuts. The baker did not make the nuts. You still want to know.

An SBOM is a file, made for programs to read. Two formats are common: **CycloneDX** and **SPDX**. A small extract in the CycloneDX format looks like this:

```text
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.7",
  "metadata": { "component": { "type": "application", "name": "InvoiceDesk", "version": "5.2.0" } },
  "components": [
    { "type": "library", "bom-ref": "a", "name": "report-maker", "version": "3.0.4" },
    { "type": "library", "bom-ref": "b", "name": "quickparse",   "version": "2.6.0" }
  ],
  "dependencies": [
    { "ref": "a", "dependsOn": [ "b" ] }
  ]
}
```

Read it from the top. The file describes InvoiceDesk 5.2.0. It has two **components**, which are the parts that the list names. The last part, `dependencies`, says how the parts belong together. Each part has a `bom-ref`, a short name that is used only inside this file. `a` needs `b`. So report-maker uses quickparse.

This last part is worth your attention. The developers of InvoiceDesk chose report-maker. They may never have heard of quickparse. It came with report-maker, and nobody told them. A component that comes only because another one needs it is an **indirect dependency**. Most components of a modern program are of this kind, and most surprises too.

It also tells you who can repair it. The developers of InvoiceDesk cannot simply write "quickparse 2.8.1" into their program and hope. Report-maker must work with the new release. If report-maker is a product of another company, that company must deliver.

A good SBOM belongs to **one** version of a program. When the program changes, the list changes. In 2026, CISA and offices of many other countries published which facts an SBOM must hold at least. Among them are the name, the version and the identifiers of each component, how the components depend on each other, and the time at which the list was made. The same document says that a new build should bring a new SBOM.

## 3. One thing, many names

You have the lists of 40 programs now. You search them all for "QuickParse". You find it in five. Are you finished?

Not yet. Computers compare letters, and people give names. The same library may be written `quickparse`, `quick-parse`, `QuickParse Core` or `org.quickparse:qp-core`. So an SBOM should not hold only a name. It should also hold an **identifier**, a name with a fixed form. You will meet two kinds.

**The purl** (package URL) says where a package comes from. The form is always the same: the kind of store, the group, the name, the version.

```text
pkg:maven/org.quickparse/qp-core@2.6.0
```

`maven` is the usual store for Java. For a Python package you would see `pkg:pypi/…`, and for JavaScript `pkg:npm/…`. A purl names one package exactly.

**The CPE** is older. It is used by the NVD, the US database of vulnerabilities. It names the vendor, the product and the version:

```text
cpe:2.3:a:quickparse:quickparse:2.6.0:*:*:*:*:*:*:*
```

A CPE names the product as a whole. One product can have ten packages. So one flaw may be published for the CPE of the *product*, while your SBOM lists *packages* with their purls. A program that compares only one kind finds only half.

Three things go wrong when you search, and you should expect all three:

| What goes wrong | Example | What you do |
|---|---|---|
| You find too little | The SBOM of one supplier uses only the CPE name | Search with more than one name |
| You find too much | `quickparse-icons` is a set of pictures by another author | Read each hit: same maker, same package? |
| You count twice | One tool wrote the package once with a purl and once with a CPE | Count programs, not lines |

The third one is harmless for safety and harmful for trust. If you tell a team "you have two flaws" and they see one library, they will not believe your next list.

## 4. What the list does not say

An SBOM answers one question: what is inside? People expect more from it. It does **not** say these four things.

**It does not say whether the list is complete.** The tool that made it may have missed a part. A supplier may have delivered a component without a list of its own. A good SBOM says openly what it does not know. "Not on the list" and "not in the program" are two different sentences. If the list has a hole, the honest result is again "cannot tell yet", and the next step is a question to the supplier.

**It does not say whether this version is running.** You may hold the SBOM of version 5.3 while the server runs 5.2. Before you use a list, connect it with what really runs. For a container image, this is the job of the digest from the second lesson.

**It does not say whether the flawed code is used.** This is the hard one. InvoiceDesk contains quickparse. But perhaps it uses the library only to *write* files, and the flaw is in the code that *reads* them. Then the flawed code is present and a stranger cannot reach it. Such code is called **not reachable**: no path leads from the attacker's data to the flawed part.

**It does not say that everything is fine.** An SBOM is a list. It is not a certificate.

Why not simply update everything that contains the library? You should, over time. But on Monday morning you have five programs, three of them from suppliers, and people for two. The third question, "is it used?", decides the order. You cannot answer it from the list. Somebody who knows the code must answer, and must sign the answer.

## 5. The maker's word about one flaw

This signed answer has a common form. You met it in Session 04: **VEX**, the Vulnerability Exploitability eXchange. It is a small document in which a maker says whether its product is affected by a known flaw. Session 04 named the four statuses. Here is what each one means for your work:

| Status | The maker says | You do |
|---|---|---|
| `affected` | The flaw matters in this product | Follow the action in the statement |
| `not_affected` | The flaw does not matter here, and this is why | Check the statement, as below |
| `fixed` | This version contains the fix | Check that you *run* this version |
| `under_investigation` | We do not know yet | Treat it as affected, and ask for a date |

A statement in OpenVEX, one of the formats for VEX, has a few fields: the flaw, the product with its exact version, the status, a time, and a reason. For `not_affected` the format demands a reason. Five short words are allowed for it, called **justifications**. These are the three that you will see most:

| Justification | In plain words | A question that tests it |
|---|---|---|
| `component_not_present` | The library is not in this product | Does the SBOM say the same? |
| `vulnerable_code_not_present` | The library is there, but the flawed part was left out | Which part is missing? |
| `vulnerable_code_not_in_execute_path` | The flawed part is there, and our program never calls it | Is this also true for add-ons and settings? |

The other two say that an attacker cannot control the flawed code, or that a protection is built in that nobody can switch off.

### Five conditions before you cross out an entry

A `not_affected` can save a team a week. It can also hide an open door for a year. So the bank has a rule. A VEX statement rules an entry out only if **all five** are true:

1. The status is `not_affected`.
2. The statement is about the build that runs, or about the exact version of the supplied component in it.
3. It gives a reason, and the reason is also true for your own installation, with its settings and add-ons.
4. It does not contradict the SBOM.
5. It is the latest statement about this product.

In every other case the entry stays open and is treated as affected. This rule is the bank's own choice. It is strict on purpose, and it costs some work that turns out to be unnecessary.

Condition 3 has two halves. The maker writes the first one, the reason. The second half is your own work, because the maker knows the product as it was delivered and not what you did with it. Ask the person who looks after the program two questions: what did we switch on, and what did we add?

Condition 2 fails most often. A maker checks version 8.1 and says "not affected". You run version 8.3. Perhaps the answer is the same. But between the two versions the maker added a function, and nobody has looked again. Ask, as you would ask a silent provider.

Condition 5 is easy to forget, because a wrong old statement is not deleted. The OpenVEX format is made so that a later statement about the same product and flaw takes the place of the earlier one. So collect all, and sort by time.

And an entry that is ruled out is **not deleted**. It stays on the list with the statement next to it. The next version of the program, a new setting or a new add-on can make the reason untrue. Then you look again.

One more word about honesty. A VEX statement is a claim of a person. It is as good as the person's work. If your own developers write it, they should write down what they checked: "searched all calls of the function, none found" is a reason that a colleague can repeat. "We think it is fine" is not.

## 6. What to ask for

You cannot write SBOMs for programs that you bought. The maker can. So ask for them when you have the strongest position: before you sign.

- An SBOM for each version, in CycloneDX or SPDX, with identifiers and not only names.
- The place where you find the new one after an update.
- A VEX statement, or a plain letter with the same facts, within a number of days after a serious flaw becomes known.
- An honest note about parts whose content the supplier does not know.

For your own programs, let the build make the SBOM automatically, and store it next to the image or the installation file. A list that somebody writes by hand once a year is wrong in the second month.

Then the next Monday looks different. You search 40 lists with two or three names. You find five programs. You connect them with what runs, and one falls away, because it was retired. You read the VEX statements, and one entry is ruled out with a good reason. Three are left, with owners. It is ten o'clock, and your answer is: "Yes, in three places, and here is who is working on them."

## Worked example

The products, the flaw and the makers in this example are invented.

### Finding

On Monday 1 February 2027 the bank searches its SBOMs for QuickParse, releases before 2.8.1. The program ScanFlow, which sorts scanned letters on GMB-SRV060, contains `qp-core` 2.7.0.

### Evidence

- The SBOM belongs to ScanFlow 8.3. The file version on the server is also 8.3, so the list fits.
- The part `dependencies` shows: ScanFlow needs "Letter Reader", and Letter Reader needs qp-core. Both are products of the same maker.
- The maker has published a VEX statement of 27 January: `not_affected`, `vulnerable_code_not_in_execute_path`, product ScanFlow **8.1**. The text says: "ScanFlow 8.1 reads only pictures."
- The release notes of 8.3 say: "New: letters can now also arrive as QuickParse files."
- **Not confirmed:** whether the bank has switched the new function on.

### Decision

The statement does not rule the entry out. It is about another version (condition 2), and the release notes give a good reason to believe that it is no longer true. The entry is treated as affected. The host is internal and rated Medium, the flaw is Critical and not on the KEV list, and its EPSS value is missing: P3, due on 3 March.

### Action

The Server team looks into the settings on the same day: the new function is on, and no department uses it. The service owner agrees to switch it off until the fix comes, until 3 March at the latest. Mariam Qasim asks the maker two questions, with an answer by Friday 5 February: is 8.3 affected, and when does a version with qp-core 2.8.1 arrive?

### Check

A test letter in the new format is refused. The entry stays open, because a switched-off function is a mitigation and not a fix. When the maker delivers 8.4, the team checks its SBOM before the installation: qp-core must be 2.8.1 or later. After the installation, the function may be switched on again.

## Case

Al Noor Health is a fictional hospital group. Its laboratory uses a program with the name LabTrack, which prints labels for blood samples. The program and all documents are invented. LabTrack runs on a server that its supplier looks after. On Tuesday 2 February 2027 Maha Idris asks you whether the QuickParse flaw is in it. You have these facts:

- The supplier sent an SBOM for LabTrack 4.4. The server runs LabTrack 4.4.
- A search for "quickparse" in the SBOM finds nothing.
- The SBOM lists 61 components. One of them is "PrintBridge 2.0", with the note: "third-party component, no information about its parts".
- The supplier's website shows a VEX statement of 28 January for LabTrack 4.4: `not_affected`. The fields for the reason are empty.
- A nurse tells you that the label program "can also read lists that the ward sends as a file".

1. May you tell Maha "We do not have it"? Say what the SBOM shows and what it does not show.
2. Does the VEX statement rule the entry out by the bank's five conditions? Which condition decides?
3. Write the message to the supplier. It must be short enough to be read, and a clear answer must be possible.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. Not yet.** The SBOM fits the running version, and that is good. It shows no QuickParse in 60 of the 61 components. About the parts of PrintBridge it says openly that it knows nothing. So the right words are: "Not found, with one hole. Cannot tell yet." The remark of the nurse makes the hole more important, because the program reads files that come from somewhere else. It does not prove anything.

**2. No.** Conditions 1 and 2 are true: the status is `not_affected`, and the statement is about version 4.4. Condition 3 fails: there is no reason, so you cannot check either whether it is true for your own installation. In OpenVEX, a statement with this status is not even complete without a reason. Condition 4 is not broken, because the SBOM does not say the opposite, and you know of no later statement (condition 5). One failed condition is enough: the entry stays open and is treated as affected.

**3. The message.** Many texts are good. This one has everything it needs: "We run LabTrack 4.4. Your SBOM lists PrintBridge 2.0 without its parts. Please answer until Friday 5 February: (a) Does PrintBridge 2.0 contain QuickParse, and in which release? (b) If yes, can a file from a ward reach it? (c) If LabTrack is affected, when will you deliver a fixed version, and what do you recommend until then? Please also add the reason to your VEX statement of 28 January." A message that only says "Are you affected?" will get the answer "No", and you know as much as before. Do not change anything on the server yourself. It is a system of the supplier in a laboratory, and the next lesson explains why this matters.

## Knowledge check

1. You search all SBOMs for the name of a library and find nothing. Name two reasons why the library may still be there.

Answer: The SBOM may use another name or another kind of identifier, for example a CPE and not a purl. Or the list has a hole: a supplied component came without a list of its parts, or the SBOM belongs to another version than the one that runs.

2. A maker writes `not_affected` with `component_not_present`. Your SBOM of the same version lists the component. What do you do?

Answer: The two documents contradict each other, so the statement does not rule the entry out. Treat the program as affected, and send the maker both facts. One of the two documents is wrong, and the maker must say which.

3. A flaw is ruled out by a good VEX statement. Why do you keep the entry on the list?

Answer: The reason is true for one version and one way of use. A new version, a new setting or an add-on can make it untrue. The entry with its statement reminds you to look again at that moment.

## Key terms

- **SBOM** — Software bill of materials: a list of the components inside one version of a program, made for programs to read.
- **Component** — A part of a program that an SBOM names, such as a library.
- **CycloneDX** — A common file format for SBOMs; it can also hold VEX information.
- **SPDX** — Another common file format for SBOMs.
- **Indirect dependency** — A component that is in a program only because another component needs it.
- **purl** — Package URL: an identifier that names the store, the name and the version of a package in a fixed form.
- **CPE** — Common Platform Enumeration: an identifier that names the vendor, the product and the version, used by the NVD.
- **VEX** — Vulnerability Exploitability eXchange: a common form in which a maker says if its product is affected by a known vulnerability.
- **Justification** — In VEX, the short standard reason why a product is not affected.
- **Not reachable** — Said of flawed code that is present but that no data of an attacker can get to.

## Summary

- A library stands on no list of installed programs. An SBOM lists what is inside one version of one program.
- Search with more than one name, read every hit, and count programs and not lines.
- An SBOM does not say whether the flawed code is used. A VEX statement does, and it is a claim that you check.
- "Not affected" counts only for the version that runs, with a reason that is true for you, without a contradiction, and if it is the latest word.
- This week: choose one bought program and ask its maker for the SBOM of the version that you run.

## References

- *2026 Minimum Elements for a Software Bill of Materials (SBOM)*, Cybersecurity and Infrastructure Security Agency and partners: https://www.cisa.gov/sites/default/files/2026-07/2026_cisa_sbom_minimum_elements_508c.pdf
- *Software Bill of Materials* (with an explanation of VEX), Cybersecurity and Infrastructure Security Agency: https://www.cisa.gov/topics/information-communications-technology-supply-chain-security/sbom
- *OpenVEX Specification*, OpenVEX project: https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md
- *Package-URL Specification*, Ecma International TC54: https://github.com/package-url/purl-spec
- *CycloneDX specification*, OWASP and Ecma International: https://cyclonedx.org/specification/overview/
