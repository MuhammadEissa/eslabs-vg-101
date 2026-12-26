# S08-L02 — Rebuild the image, do not repair the container

## Overview

On a server you install an update and restart. With containers this habit fails: the repaired container disappears one day, and the old flaw comes back. This lesson shows you what to change instead, in which order, and which two facts prove that the change has arrived.

## Learning objectives

- **VG101-S08-O2** Rebuild container images instead of patching running ones

## 1. A quick offer on Thursday afternoon

It is Thursday 4 February 2027 at Gulf Meridian Bank. Customers can write to the bank in a chat window. The program behind this window is called chat-relay. It runs three times at the same moment, in three containers, so that one can fail and customers notice nothing.

A flaw becomes known in a small program that all three containers include. The flaw is invented for this lesson. It is rated High, and everybody on the internet can reach the chat. The bank's rule gives it P2: 14 days.

Two people make an offer to the service owner:

- **Offer A.** An administrator says: "I open a session in each of the three containers and install the fixed package. Ten minutes for each one. At five o'clock everything is done."
- **Offer B.** The Cloud team says: "We build a new image and replace the three containers. That is three hours of work. We finish tomorrow at noon."

A new scan at six o'clock would be green with offer A. With offer B it would still be red until tomorrow. Which one do you take?

Offer B, and not because it is more beautiful. With offer A the flaw will come back, and nobody will know on which day. To see why, you must know where a container comes from.

## 2. Image, registry, container

You met the word *container* in the first lesson: a program that is packed together with everything it needs. A container is started from an **image**. An image is a file, or better a package of files, that holds the program, its libraries, a small part of an operating system and the start command. You can compare it with a printing plate and the printed pages. The plate is the image. Each page is a container.

An image is made in a **build**. A program reads a short recipe, a text file, and follows it line by line: take this base, add this library, copy our program, start it like this. The finished image goes to a **registry**, a store for images. From there it is fetched and started. To start containers from an image in your real environment is called to **deploy**. To replace the running containers with new ones is to **redeploy**.

```text
recipe  ->  build  ->  image in the registry  ->  running containers
```

The first line of the recipe names the **base image**. It is an image that somebody else made, with the small part of the operating system in it. Your program comes on top. So you have two sources of flaws: what is in the base image, and what you add.

### A container forgets

Now the point that decides between the two offers. An image never changes after its build. Docker, the maker of a well-known tool for containers, writes: "Docker images are immutable. Building an image is taking a snapshot of that image at that moment." *Immutable* means: it cannot be changed.

A running container can change its files. But these changes live only in this one container. When it stops and is replaced, a new container starts from the image, and the image still has the old library. In a modern environment this happens all the time and without a person: a machine is restarted, a container uses too much memory, more customers come and a fourth container starts.

So this is the life of offer A:

| Moment | Containers with the fix | Containers with the flaw |
|---|---|---|
| Thursday 17:00, after the repair | 3 | 0 |
| Sunday, one machine restarts | 2 | 1 |
| Tuesday, two more containers start for a busy day | 2 | 3 |
| Next month, the developers bring out a new version from the same old base | 0 | all |

No scan at 18:00 on Thursday shows this. The fix is on the pages and not on the plate.

There is a second reason. After offer A the three containers are different from the image, and different from what the developers tested. If one of them fails, nobody can build the same thing again. NIST, the US institute for standards, says in its guide for containers that an answer to a flaw "may require rebuilding and redeploying a new image widely, rather than installing a patch to existing systems".

Is there never a reason to touch a running container? In an emergency, a change in it can be a **mitigation**, an action that makes the harm less likely or smaller while the vulnerability is still there. Then it gets an owner and an end date, and the rebuild starts on the same day. It never closes the finding.

## 3. A tag can move, a digest cannot

An image in the registry has a name and a **tag**, for example `chat-relay:v1.6.1`. A tag is a label that a person gives. It is easy to read, and it has a weakness: it can be moved. Somebody can build again and put the same label on the new image. The tag `latest` is the best-known example. It does not mean "the newest". It means "the image that got the label *latest* last".

A **digest** is different. It is a long value that is computed from the content of the image. It looks like this: `sha256:3b1f…`, with 64 characters after the colon. The documentation of Kubernetes, a well-known system that starts and watches containers, says: "Tags can be moved to point to different images, but digests are fixed." If one byte in the image is different, the digest is different.

This gives you a simple rule:

- **People talk about tags. Proof uses digests.**

Two containers that say `v1.6.1` may be different. Two containers with the same digest are the same.

### Do not write the digest once and forget it

Some teams write the digest of the base image into their recipe. They know exactly what they build on, and nobody can put a changed image under them. This is good for safety, and it has a price. The recipe will take the same old base for ever, with all its flaws, until somebody changes the line. The Docker documentation says it openly: you are "opting out of automated security fixes". So a fixed digest needs a tool or a person that proposes the new one regularly.

## 4. How to rebuild well

A rebuild sounds simple: press the button again. These five steps make it a fix.

**Step 1: find out where the flaw comes from.** Is the flawed component in the base image, or did your own recipe add it? If it is in the base, look for a newer base image with the fix. If it is in your program's libraries, the developers must raise the version in their list of libraries. If it is inside a component of a supplier, you can rebuild all day and nothing changes: the supplier must deliver.

**Step 2: take fresh parts.** Build tools remember the results of earlier builds to save time. This memory is called a **build cache**. It is the reason for a disappointing evening: you press the button, the build is green, and the old package is still there, because the tool used yesterday's result. In Docker, two options help. `--pull` fetches the current base image, and `--no-cache` makes the tool do every step again.

**Step 3: check the content, not the colour.** A green build says that the recipe ran to its end. It does not say that the fix is inside. Look into the new image: which version of the flawed component does it hold? A scan of the image in the registry shows it, before a customer sees the image.

**Step 4: test the service.** A rebuild brings in more than the one fix. All other parts may be newer too. So the new image needs the usual test of the service: does the chat open, does a message arrive, can a colleague answer?

**Step 5: a new tag, and write down the digest.** Give the new image its own tag, for example `v1.6.2`, and never the old one again. Note the digest and the time of the build. You need both for the proof.

At the bank, the Cloud team plans three hours for one image, for the rebuild, the test and the redeploy. This number is the bank's own.

Rebuild without a reason too. New flaws are found every week in packages that you do not change. A service whose program is finished and stable may run for two years on one image. The Docker documentation advises to "rebuild your images regularly with updated dependencies". Many teams do it every week or every month, like a cleaning day.

## 5. Redeploy, and prove it

The new image is in the registry. How many customers are safe now? None. A new image in the registry changes nothing for a container that is already running. It was started from the old image, and it goes on until somebody replaces it.

This is the most common mistake with containers. A report says "image fixed", and it is true. The containers run the old one.

The replacement can go one after the other. A new container starts, it is checked, it takes customers, and one old container stops. Then the next one. Customers notice nothing. This is why the bank needs no maintenance window for it, and why it can be done in office hours, when the developers are there. If the new container does not start well, the system stops the exchange, and the old ones go on working. The way back is easy: redeploy the old digest. You have not lost anything, but the old flaw is back, so the finding is open again.

### The proof

The bank accepts two facts together. Both are read from the **running container**, not from the registry and not from a ticket:

1. The digest of the running container equals the digest of the rebuilt image.
2. The container started later than the image was built.

The first fact is the strong one. Why ask for the second at all? It catches mistakes in your own records. If a container started *before* the image was built, it cannot come from it, so one of your values is wrong. The other direction proves nothing. A container that started this morning may come from last year's image: a restart fetches what the environment is told to fetch, old or new. "It was restarted after the fix" is a sentence that you should stop hearing as proof.

And count. A service with three containers needs three results. One old container is enough for an attacker, and an average is not a proof.

### Clean the store

The old image is still in the registry. It harms nobody while it lies there. But somebody can start it again by mistake: an old script, a hurried way back, a new colleague. NIST's guide says that such images "increase the likelihood of accidental deployment of a known-vulnerable version". So remove old images after a time, or block them. Keep the one that you need for the way back until the new one has proved itself.

## 6. What the image does not contain

Two things are outside the image, and people forget them. For both, the best rebuild changes nothing.

**The machine below.** Containers on one machine share its **kernel**, the central part of the operating system. The image does not contain it. So a flaw in the kernel is not fixed by a rebuild. Somebody must update the machine and restart it, or replace it by a new one. The same is true for the program that starts the containers. Who does that depends on what you rent, as you saw in the first lesson.

**Settings and secrets.** A container gets its settings, passwords and keys from outside when it starts. If a flaw could have shown a password to a stranger, a new image does not help: the password is the same. It must be changed too.

There is one more difference to a server. Because containers come and go, a list of containers from last week is old. Count what runs *now*, and use the image as the thing that you follow over time. The finding belongs to the image. The proof belongs to the containers.

So one finding for one image can mean many containers, and one task: fix the plate, print new pages, count the pages.

## Worked example

The flaw in this example is invented.

### Finding

On Monday 8 February 2027 a scan of the registry shows a High flaw in the image `loan-calc:v2.0.5`. The flaw is in a small program for time zones, which comes with the base image. The service is internal, and it is rated Medium. The class is P3: 30 days, until 10 March.

### Evidence

- The recipe of loan-calc names its base image by digest. The line was last changed in July 2026.
- The makers of the base image brought out a new one on 3 February. It holds the fixed program.
- Two containers of loan-calc are running. Both have the digest of v2.0.5.
- The bank's own part of the image, the program and its libraries, does not have the flaw.
- **Not confirmed:** whether other images of the bank use the same old base. Nobody has looked.

### Decision

The Cloud team rebuilds with the new base. An installation inside the two containers is not an option, because the next restart would bring the old program back. The fixed digest in the recipe is the cause: without a new line, a rebuild would give the same flaw again.

### Action

On Wednesday 10 February the team changes one line in the recipe: the digest of the new base. It builds without the build cache and gives the tag v2.0.6. It looks into the image and finds the fixed program. Core Banking IT, the service owner, calculates three known loans with the test service and gets the known results. At 14:00 the two containers are replaced, one after the other. The way back is the digest of v2.0.5.

### Check

At 14:20 both running containers show the digest of v2.0.6 and a start time after the build. The count is two of two. The team then searches the recipes of all images for the old base and finds one more. It gets its own line on the list. A task in the calendar now proposes a new base image every month.

## Knowledge check

1. A developer installed a fixed package in a running container, and the scan is green. Why is the finding still open?

Answer: The image did not change. The next container that starts from it brings the old package back. The fix must be in the image, and the containers must be replaced.

2. A report says: "The image was rebuilt on Monday and is clean." Which facts do you ask for before you close the finding?

Answer: From every running container: its digest, which must be the digest of the rebuilt image, and its start time, which must be later than the build. A clean image in the registry says nothing about what runs.

3. A team rebuilt an image, but the flawed package is still inside. Name two possible causes.

Answer: The build used old results from its build cache, or the recipe names the base image by a digest that nobody has changed. A third cause is that the flawed part comes inside a component of a supplier.

## Key terms

- **Image** — A package of files from which containers are started: the program, its libraries, a small part of an operating system and the start command.
- **Build** — The step in which a tool makes an image from a recipe, or the image that this step has made.
- **Registry** — A store from which images are fetched.
- **Deploy** — To start a program or a container in the real environment; to redeploy is to replace the running ones.
- **Base image** — The image that another image is built on.
- **Tag** — A label for an image that a person gives and that can be moved to another image.
- **Digest** — A value computed from the content of an image; if the content changes, the digest changes.
- **Build cache** — Results of earlier builds that a build tool keeps to save time.

## Summary

- A container starts from an image, and an image does not change. A repair in a running container is lost at the next start.
- Find the source of the flaw first: the base image, your own libraries or a supplier's component.
- Rebuild with fresh parts, look into the result, test, and give a new tag.
- A clean image in the registry protects nobody. Replace the containers, and compare digest and start time on each one.
- This week: ask your team for the digest of one running container and of the newest image. Are they the same?

## References

- *Building best practices*, Docker: https://docs.docker.com/build/building/best-practices/
- *Images*, Kubernetes: https://kubernetes.io/docs/concepts/containers/images/
- *Deployments*, Kubernetes: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- *Application Container Security Guide* (SP 800-190), National Institute of Standards and Technology: https://doi.org/10.6028/NIST.SP.800-190
