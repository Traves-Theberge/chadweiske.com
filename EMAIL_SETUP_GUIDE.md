# Email Setup Guide for chadweiske.com

This site includes a production Vercel serverless API endpoint (`/api/inquire`) powered by **Resend**, so visitors can submit inquiries directly from `chadweiske.com` and Chad can hit **Reply** in Gmail to respond immediately.

---

## Part 1: Enable Live Website Form Delivery (Resend + Vercel) — ~5 Minutes

1. **Create a free Resend account:** Go to [resend.com](https://resend.com) (free tier covers 3,000 emails/month, 100/day).
2. **Verify `chadweiske.com` in Resend:**
   - In Resend → **Domains → Add Domain** → enter `chadweiske.com`.
   - Resend will give you 3 DNS records (1 `TXT` DKIM record + 1 `MX` & 1 `TXT` SPF record under a `send` subdomain).
   - Open **Vercel → Domains → `chadweiske.com` → DNS Records** and paste those 3 records.
   - Click **Verify DNS Records** in Resend (usually verifies in 1–3 minutes).
3. **Create a Resend API Key:**
   - In Resend → **API Keys → Create API Key** (name: `chadweiske.com-prod`, permission: **Sending access**, domain: `chadweiske.com`).
   - Copy the `re_...` key.
4. **Add Environment Variables in Vercel:**
   - Open **Vercel → `chadweiske-com` project → Settings → Environment Variables** and add:
     - `RESEND_API_KEY` = `re_...`
     - `CONTACT_FROM_EMAIL` = `Chad Weiske Website <booking@chadweiske.com>`
     - `CONTACT_TO_EMAIL` = `chadweiske@gmail.com` *(or `chad@chadweiske.com` once Part 2 is live)*
5. **Redeploy** the latest commit in Vercel so the new env vars take effect.
6. Test submitting the form on `https://chadweiske.com/#brief` — Chad will receive a formatted email with `Reply-To` automatically set to the client's email!

---

## Part 2: Receive & Send Email as `chad@chadweiske.com`

Pick whichever option fits Chad's budget:

### Option A — Free Custom Email Forwarding into Gmail (`$0/month`)
Best if Chad wants `chad@chadweiske.com` and `booking@chadweiske.com` to land right inside his existing `chadweiske@gmail.com` inbox:
1. Sign up free at **[ImprovMX](https://improvmx.com)** (or **[ForwardEmail](https://forwardemail.net)**) and add `chadweiske.com`.
2. Add the two `MX` records + `SPF` `TXT` record it gives you inside **Vercel → Domains → `chadweiske.com` → DNS Records**:
   - `MX` `@` → `mx1.improvmx.com` (priority `10`)
   - `MX` `@` → `mx2.improvmx.com` (priority `20`)
   - `TXT` `@` → `v=spf1 include:spf.improvmx.com ~all`
3. Add a **DMARC** record in Vercel DNS so inbox providers trust your domain:
   - `TXT` `_dmarc` → `v=DMARC1; p=quarantine; rua=mailto:chadweiske@gmail.com`
4. Create aliases:
   - `chad@chadweiske.com` → `chadweiske@gmail.com`
   - `booking@chadweiske.com` → `chadweiske@gmail.com`
5. *(Optional — Reply as `chad@chadweiske.com` from Gmail)*: In Gmail → **Settings → Accounts and Import → Send mail as → Add another email address** → enter `chad@chadweiske.com`, use Resend SMTP (`smtp.resend.com`, port `465`, SSL, username `resend`, password = your `RESEND_API_KEY`).

### Option B — Full Google Workspace Mailbox (`~$7/month`)
Best if Chad wants a completely separate Google inbox, Calendar, and Drive on `chad@chadweiske.com`:
1. Sign up at [workspace.google.com](https://workspace.google.com) for `chadweiske.com`.
2. Add Google's verification `TXT` record and `MX` record (`smtp.google.com`, priority `1`) in **Vercel → Domains → `chadweiske.com` → DNS Records**.
3. Add `SPF` (`v=spf1 include:_spf.google.com ~all`) and `DMARC` (`v=DMARC1; p=quarantine; rua=mailto:chad@chadweiske.com`), plus Google DKIM from Admin Console.

---

## Part 3: Switch the Public Email Displayed Across the Site

Once `chad@chadweiske.com` is receiving test emails cleanly, update **one line** in `src/content/site/global.yaml`:

```yaml
email: "chad@chadweiske.com"
```

Push to GitHub and Vercel automatically updates the header/footer links, contact section, EPK, Links hub, and Schema.org JSON-LD everywhere.
