---
name: domain-and-dns
description: "Use when connecting, buying, moving or renewing a domain, changing nameservers, A, CNAME, MX or TXT records, setting up https or www, or when 'the domain does not work', 'it still shows the old site', the certificate is wrong or expired, or mail stopped after a DNS change. Also before moving a site to a new host."
---

# Domain and DNS

A DNS change touches everything that uses the name: website, mail, login, payment callbacks. The website is what people test. Mail is what breaks, and nobody notices for a day. So copy first, compare, then switch.

## Steps

1. **Who owns it?** The registrar account must belong to the user, not to an agency or a former colleague. Check renewal, a valid card, two-step login, and a contact address that does **not** use this same domain. If the domain fails, that mailbox fails too.
2. **Find out where DNS is really run**: `dig NS example.com +short`. Changes in any other panel do nothing. People often edit records at the registrar while the nameservers are elsewhere.
3. **Save the present state.** Export the zone in the old panel. Nobody can list a zone from outside: a query only answers for names you already know. An automatic import at a new provider guesses names and misses some.
4. **Mark what must survive** with the table below.
5. **Make the change in the smallest form.** Moving a website needs one or two address records. It does not need new nameservers, even if the new host suggests it. Prefer the records when mail or other services live in the zone.
6. **Ask for a yes** with old value, new value, and the way back.
7. **Check the authoritative answer, then the service itself** (below).

## What dies silently

| Record | Trap |
|---|---|
| MX pointing at `example.com` or `mail.example.com` | You move the address of that name to the new web host, and mail now knocks at a server without mail. First give mail its own name with the old address, point MX there, then move the site |
| The mail name behind a web proxy or CDN | These pass web traffic, not mail. Set that name to "DNS only" |
| DKIM (`something._domainkey`) | The first part cannot be guessed. Read it as `s=` in the header of a sent mail, once per sending service |
| SPF (TXT with `v=spf1`) | Only one is allowed. A second one makes both invalid. Merge them |
| `_dmarc`, `autodiscover`, SRV, verification TXT | Often missing after an import |
| Subdomains for shop, status, help or tests | Ask the user. Look also in public certificate logs for names |
| A wildcard `*` record | It hides that a name is missing: the name still answers, with the wrong server |
| CNAME to a service you cancelled | A stranger can claim the name there and publish under your domain. Delete the record **before** you cancel |
| CAA | If present, it must allow the company that issues the new certificate |

A CNAME cannot stand on the bare domain beside other records. Use the provider's ALIAS or flattening, or an A record.

## Switching the address

1. Read the time-to-live (TTL) of the present record on the authoritative server. Lower it to 300 seconds, and wait at least the **old** TTL. Lowering it at the moment of the change helps nobody who has already stored the old answer.
2. Prepare the new server fully, with its certificate, and test it before the switch:
   `curl -sI --resolve example.com:443:203.0.113.10 https://example.com/`
   If the certificate can only be issued after the switch, visitors get a warning in between. Issue it by DNS check beforehand.
3. Switch. Keep the old server running until its log shows no more real visitors, not for a fixed hour. Some resolvers keep answers longer than allowed.
4. Raise the TTL again when it is stable.

**Do not open a new name before you create the record.** The answer "does not exist" is stored too, for as long as the zone's SOA record allows.

## Changing nameservers

1. If DNSSEC is on, switch it off at the registrar first (remove the DS record) and wait until its TTL has passed. A DS record that does not match the new nameservers makes the whole domain vanish for every resolver that checks it.
2. Build the full zone at the new provider and compare before switching:

   ```bash
   # One "name type" per line in names.txt, for example: example.com MX
   while read -r name type; do
     if ! a=$(dig +short "$name" "$type" @OLD-NAMESERVER) ||
        ! b=$(dig +short "$name" "$type" @NEW-NAMESERVER); then echo "ERROR $name $type"
     elif [ -z "$a$b" ]; then echo "EMPTY $name $type"
     elif [ "$(echo "$a" | sort)" = "$(echo "$b" | sort)" ]; then echo "same  $name $type"
     else echo "DIFF  $name $type"; fi
   done < names.txt
   ```

   `ERROR` means a server did not answer, `EMPTY` that neither side has the record, often a typing mistake. Neither is "fine". A proxied record differs on purpose. Explain every other DIFF.
3. Switch at the registrar. Leave the old zone unchanged for at least two days: the top-level zone has its own TTL, which you cannot lower. Until then, make each change in both places.
4. Switch DNSSEC on again at the new provider.

Do not change registrar, nameservers and host in the same week. When something fails, you will not know which one it was.

## Read the answers

```bash
dig +short A example.com @$(dig +short NS example.com | head -1)   # the truth
dig +short A example.com @1.1.1.1                                  # what many visitors get
dig example.com MX +noall +answer
```

| Truth | Public resolver | Meaning |
|---|---|---|
| New | Old | Wait for the old TTL. Do not set it again |
| Old | Old | Not saved, or saved in the wrong panel |
| New | New, but the browser shows old | Cache of the browser, computer or CDN. Not DNS |
| Right | SERVFAIL | Suspect DNSSEC. If `dig +cd` answers, it is that |

After any change: open the bare name and `www`, both with http and https; one is the main address and the others lead to it in one step. Then send a mail **from** the domain and one **to** it from an outside mailbox.

## Certificates and renewal

- Renewal fails quietly, for example when a proxy or redirect blocks the check. Test it with the tool's dry run now, and watch the end date from outside (`skill:monitoring`).
- Let's Encrypt no longer sends expiry mails ([notice](https://letsencrypt.org/2025/01/22/ending-expiration-emails)). Its default lifetime goes from 90 to 64 days on 10 February 2027 and to 45 days on 16 February 2028 ([plan](https://letsencrypt.org/2025/12/02/from-90-to-45), both checked 2026-12-31). A timer with a fixed 60 days will then be too late: renew after two thirds of the lifetime.
- HSTS with `includeSubDomains` forces https on every subdomain, for as long as the browser remembers. Add it only when all of them have it.

## Domain gone or suspended

`whois example.com` shows the state. `clientHold` or `serverHold` means the registrar or registry has switched it off: often an unpaid bill or a contact address that was never confirmed. DNS changes cannot help, only the registrar can. Transfers can be blocked for a time after registration, transfer or a change of owner. The rules are changing, so read the registrar's page and the [ICANN policy](https://www.icann.org/en/contracted-parties/accredited-registrars/resources/domain-name-transfers/policy) before you promise a date.

## Done when

- [ ] The old zone is saved in a file, with its date
- [ ] Every record of the old zone is the same, changed on purpose, or removed on purpose
- [ ] The authoritative server gives the new answer
- [ ] Mail went out and came in after the change, tested with an outside mailbox
- [ ] Bare name and `www` work with https, and certificate renewal was tested
- [ ] The user knows who owns the domain account and when it renews
