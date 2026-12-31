---
name: site-check
description: "Use when a website is online and someone asks if it is safe, fast, findable or ready to launch, wants an audit or a health check, sees 'my site is not on Google', 'mails go to spam' or 'is my key exposed', or after a deploy to see that nothing broke."
---

# Site check

Look at the live site from outside, the way a visitor, a search engine and an attacker's first glance would. Measure first and advise second: a guess about a site you have not opened is worth nothing.

## Steps

1. **Only check a site the user owns or was asked to check.** The tool sends normal page requests, about 10 to 80 of them. It also asks for `/.env` and `/.git/config`, which strangers' security systems may read as an attack.
2. Run the tool from this skill's folder:
   `node scripts/check.mjs https://the-site.example`
   Parts: `--only security,seo,email,speed,links`. For a program: `--json`. Exit code 1 means that something failed.
3. **Check every FAIL by hand before you report it.** Open the address or read the header yourself. A site behind bot protection can answer the tool with a different page than a visitor gets.
4. Check a second page type too, such as a product or article page. The home page is often the best kept one.
5. Report in this order: what can hurt customers now, what costs visitors, what is polish. For each: what was found, where, what to do, which skill does it.
6. After a fix is live, run the same command again and show before and after.

## Read the result correctly

| It says | It means | It does not mean |
|---|---|---|
| No known secret format | None of the well-known key formats was in the page or its first 25 scripts | The site has no leak |
| First answer after 300 ms | Measured from this computer, middle of three | Fast for every visitor. Use real-visitor data for that |
| SPF and DMARC found | The records exist | Mail reaches the inbox. See `skill:email-delivery` |
| robots.txt blocks a bot | Somebody chose that, maybe on purpose | A fault. Ask |
| ???? | Could not be read | Good or bad. Say "not checked" |

**A public key in the page:** some keys are made to be public, such as publishable payment keys and map keys limited to a domain. The tool only reports formats that are secret. When it reports one, treat it as already copied: shut it off at the provider first, in every case, even when payments stop for a while. Only then change the code (`skill:secrets-safety`). Then read the provider's log for use that was not yours.

## Not covered

Pages behind a login, the server itself, load, and faults that need a real attack test. For those: `skill:access-rights` and `skill:security-review`. Say this in the report, so nobody reads a clean result as "secure".

## Done when

- [ ] Every fault in the report was seen in a result, and each FAIL was confirmed by hand
- [ ] The report says what was not checked
- [ ] Secrets are named by kind and place, their value appears nowhere
- [ ] After a fix: the same check was run again on the live site
