---
name: file-uploads
description: "Use when users upload pictures, documents, videos or CSV files, when files need to be private, stored, resized or deleted, or when 'uploads disappear after a deploy', 'photo is sideways', 'file too large' or 413 appears, a private file is reachable by link, or storage costs grow."
---

# File uploads

An upload is a stranger's data on your address. Three questions decide everything: who may see it, where does it live, and what does the file do when a browser opens it.

## Steps

1. **Fill this in per kind of file**, from the code and the user: who uploads, who may see it, allowed formats, largest size, how long kept. "Who may see it" has only three answers: everybody, everybody logged in, or named people. If it is not clear, ask. The wrong guess is a data leak.
2. **Choose the way in** (table).
3. **Build the life of a file** as states: `waiting`, `checked`, `ready`, `refused`. Only `ready` is ever shown to somebody else.
4. **Build the way out**, the part that is skipped most.
5. **Run the tests** at the end.

## The way in

| Situation | Way |
|---|---|
| Up to about 5 MB, small site | Through your server: simple, and you check before you store |
| Larger files, or many | Browser straight to storage with a signed link: your server stays free |
| Host with a disk that is replaced at every deploy (many platforms that deploy from git, containers without a volume) | Never the local disk. It works for days, then all files are gone |

A size limit exists in several places: the proxy, the framework and the host. The smallest one wins and often answers with a bare 413. Set yours below the smallest and show the limit before the person picks a file.

**With signed links** the usual holes are:

- The **server** makes the storage key (`user-id/random-id`) and saves it with the user. At "complete" the browser names the upload id, never a free key. Otherwise a user can claim another person's file.
- The type and size that the browser announced are a claim. After the upload read the real size and the first bytes from storage. If the storage can limit the size inside the signature, use it.
- A link works again and again until it runs out, and a second upload replaces the first, also **after** your check: [S3 signed links](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) (checked 2026-12-31). Let it live minutes, and copy checked files to a second place that no upload link can write to.
- Uploads that were never completed: delete after a day with a storage rule.

## What the file really is

The ending, the type sent by the browser and the name are all chosen by the sender. Allow a short list, and prove it:

| Kind | Check |
|---|---|
| Photo | Decode it and **write a new file**. Refuse by pixel count before decoding: a tiny file can unpack to gigabytes. Turn it by its orientation mark first, then remove all hidden data, since photos hold the place where they were taken |
| iPhone photo (HEIC) | Convert it or say clearly that it is not supported. Test with a real iPhone photo, not with a JPG from the internet |
| SVG | It is a web page with scripts. Refuse it, or show it only through `<img>` from another domain |
| PDF, office files | Cannot be made safe by a check. Never open them inside your own address, offer a download |
| CSV | Read it as data with a row limit. When you **export** later, a cell that starts with `=`, `+`, `-` or `@` is run by spreadsheet programs: put an apostrophe before it in text columns, and leave real numbers such as -5 alone |
| ZIP | Avoid. If needed: limit the count and the unpacked size while unpacking, and refuse names with `..` or a leading `/` |

A virus scan is worth it when files go from one user to another. A clean result means "nothing known", so the rules here stay.

**Upload by web address** ("import from URL") is another thing: your server fetches what a stranger names, also addresses inside your own network. See `skill:security-review`, fetching addresses.

## The way out

- **Serve from another domain** than the app, or at least with `Content-Disposition: attachment`, a type that **you** set and `X-Content-Type-Options: nosniff`. An HTML file opened on `app.example.com` runs with the login of whoever opens it.
- **Private means checked at each request.** A long random address is not a right: it gets forwarded, logged and stays in the browser history. Check the user, then hand out a signed link for a few minutes. The bucket itself is closed, listing too.
- A shared cache in front must not store private files under an address that works without the signature.
- **New version, new key.** Overwriting under the same address shows the old picture for days.
- Keep the original name in the database only, for the download. Remove line breaks and quotes when you put it in the header.

## Deleting

Delete the row and the file with a job that is repeated until storage says it is gone. Think of small sizes, old versions, the cache in front and the copy at a scanner. When an account is deleted, its files go too, unless the law makes you keep them (`skill:privacy-and-legal`). Never let a clean up job delete "files without a row" on its first run: count and show them, then ask.

## Cost

A limit per account, in number and total size, checked on the server when the link is made. Without it one account fills the storage in a night. Large public files also cost when somebody else embeds them.

## Stop and ask

- Files are already public that should not be: closing them breaks links in old mails. Say how many, propose closing first and repairing after. Read the access logs before you say that nobody saw them.
- Pictures of children, identity papers, health files: special duties. Name them, do not store them "for now".

## Tests

1. An HTML file renamed to `photo.jpg`: refused.
2. A photo taken upright on a phone: upright on the page, no location inside the stored file.
3. The link of a private file, opened in a private window: refused. The signed link after its time: refused.
4. User B calls "complete" and "download" with ids of user A: refused.
5. Upload on a slow phone connection, cut it in the middle: clear message, trying again works.
6. Deploy again: the files are still there.

## Report

The table from step 1 with its answers, then the six tests with results, then what is open.

## Done when

- [ ] Each kind of file has an owner rule, a format list, a size and a limit per account
- [ ] No uploaded file is served from the app's own address in a form that a browser runs
- [ ] The six tests have results
- [ ] Deleting a file removes all its copies, tried once
