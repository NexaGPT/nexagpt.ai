# Migrating the NexaGPT website from nexagpt.in to nexagpt.ai

**Status:** Not yet. `nexagpt.in` is the live domain and stays that way until the steps below are complete.
**Goal:** Move the public site to `https://nexagpt.ai` and keep `nexagpt.in` as a permanent 301 redirect, without losing search rankings or backlinks.

---

## 0. Decide first

- Confirm the reason for the move (for example, branding). `.in` is much cheaper to renew (roughly $6–$40/year) than `.ai` (roughly $80–$160/year), and the move will cause a temporary search dip.
- Pick a cutover date. Avoid the weeks before a product launch or a large campaign.
- Keep `nexagpt.in` registered and renewed for at least 12 months after the cutover. Never let it lapse.

---

## 1. Prerequisites (before touching code)

- [ ] Register `nexagpt.ai` and set it to auto-renew.
- [ ] Point `nexagpt.ai` and `www.nexagpt.ai` to the same server or load balancer that serves `nexagpt.in`.
- [ ] Issue an SSL certificate for `nexagpt.ai` and `www.nexagpt.ai`. The deploy pipeline uses an `nginx-letsencrypt` container, so add the new hostnames there and check that certificates are created at `/etc/nginx/certs/nexagpt.ai.crt`.
- [ ] Confirm the site loads on `https://nexagpt.ai/` with **no** redirect yet (staging check: `curl -I https://nexagpt.ai/`). This must return `200`.
- [ ] Decide on email. Either set up `@nexagpt.ai` mailboxes and DNS (MX, SPF, DKIM, DMARC), or keep sending from `.in` until that is ready.
- [ ] Decide on the widget and API subdomains (see step 4).

---

## 2. Code change (one setting)

All public URLs in the codebase come from one value, defined in `lib/site.ts`:

```
NEXT_PUBLIC_SITE_URL=https://nexagpt.ai
```

- [ ] Set `NEXT_PUBLIC_SITE_URL=https://nexagpt.ai` in the build environment (CI secret or Docker build arg). The default in `lib/site.ts` is `https://nexagpt.in`, so the build needs the variable set explicitly.
- [ ] `next-sitemap.config.js` and the `www` redirect in `next.config.js` read the same variable. No other file needs editing for canonicals, schema, OG tags, or sitemap entries.
- [ ] Run `npm run build` and confirm the output:
  ```
  curl -s https://nexagpt.ai/ | grep -o 'rel="canonical"[^>]*'
  curl -s https://nexagpt.ai/sitemap-0.xml | grep -o "https://[^/]*" | sort | uniq -c
  ```
  Every canonical and sitemap entry should use `https://nexagpt.ai`.

### Text mentions that are not driven by the variable

These are visible copy, not links, so they must be edited by hand:

```
grep -rn "nexagpt\.in" app components lib | grep -v SITE_URL
```

Known cases: "Sign up at nexagpt.in" in several page FAQs and HowTo steps, and the product-tour caption in `components/home/ProductVideo.tsx`. Update each one to `nexagpt.ai`.

Also check `public/llms.txt`, `README.md`, and `CLAUDE.md` for the domain, and update them.

---

## 3. Redirects (only at cutover)

Do this step **only** after `nexagpt.ai` is serving the same pages and the code change is live. Add the redirect at the server or proxy layer so it covers every path:

- [ ] Add a **domain-level 301** from `nexagpt.in` and `www.nexagpt.in` to `https://nexagpt.ai`, keeping the path and query string. For example, `nexagpt.in/blog/x` must go to `nexagpt.ai/blog/x`.
- [ ] Keep the `www.nexagpt.ai` → `nexagpt.ai` redirect that already exists in `next.config.js`.
- [ ] Test a sample of URLs:
  ```
  curl -sI https://nexagpt.in/pricing          # expect 301 -> https://nexagpt.ai/pricing
  curl -sI https://nexagpt.in/blog/how-to-add-chatbot-to-website
  curl -sI https://www.nexagpt.in/            # expect 301 -> https://nexagpt.ai/
  ```
- [ ] Check there are no redirect chains (`.in` → `www.ai` → `.ai`). Each hop should go straight to the final URL.

**Do not** redirect `.in` before `.ai` serves the site. A redirect to a domain that doesn't respond takes the site offline.

---

## 4. Subdomains that stay on their own hosts

| Host | Used for | Action |
|---|---|---|
| `app.nexagpt.in` | Dashboard and widget (`/widget.js`) — currently live | Decide whether it moves to `app.nexagpt.ai` or stays on `.in`. |
| `app.nexagpt.ai` | Widget snippet in customer sites | Currently does not resolve. Fix this first, see below. |
| `api.nexagpt.ai` | API | Currently does not resolve. Confirm which API host the app uses. |
| `cdn.nexagpt.ai` | Widget CDN | Confirm it resolves before cutover. |

**Widget first:** any customer site embedding `app.nexagpt.ai/widget.js` is currently broken. Before the `.ai` cutover, make sure the widget host resolves and serves the same script. Changing embed code on customer sites is a customer-facing change, so tell customers before you do it.

Do not change the widget or API hosts as part of the site-URL setting. They are separate services.

---

## 5. Search Console and other search tools

- [ ] Verify `https://nexagpt.ai` in Google Search Console (DNS verification is easiest).
- [ ] Keep the `https://nexagpt.in` property. Do not remove it.
- [ ] In the `nexagpt.in` property, use **Settings → Change of address** and select `nexagpt.ai`. Google will move the signals across. This step needs both properties verified.
- [ ] Submit `https://nexagpt.ai/sitemap.xml` in the new property.
- [ ] Use URL Inspection on the home page and 3–5 key pages on `.ai`, then request indexing.
- [ ] Update Bing Webmaster Tools and any other search or analytics properties.
- [ ] Update Google Analytics and Tag Manager settings if they filter by hostname.
- [ ] Update external listings (Google Business Profile, app stores, directories, social bios, email signatures).

---

## 6. Backlinks and outreach

- [ ] List the top linking domains from the `.in` property (Search Console → Links).
- [ ] Ask the most important linking sites to update their links to `.ai`. Prioritize sites that link to pages with the most traffic. The 301 carries the link value, but direct updates are faster and more reliable.

---

## 7. After cutover: monitor for 90 days

Check these weekly:

- [ ] Search Console: Coverage / Indexing report for new 404s, redirect errors, and "Duplicate, Google chose different canonical".
- [ ] Impressions and average position for the top 20 pages (compare against the same weeks last year and against the pre-cutover baseline).
- [ ] Server logs: 404 rate on `.in` and `.ai` paths.
- [ ] Analytics: referral traffic from `.in` should fall off gradually, not drop to zero overnight.

Expect a dip in rankings and impressions for several weeks, sometimes longer. Recovery is normal if redirects and canonicals are correct. If the drop is larger than about 30% after 4 weeks, investigate redirects and canonicals before changing content.

---

## 8. Rollback plan

If the `.ai` site fails after cutover:

1. Remove the `.in` → `.ai` redirect rule at the server or proxy layer. `nexagpt.in` serves the site again immediately.
2. Set `NEXT_PUBLIC_SITE_URL` back to `https://nexagpt.in` and redeploy so canonicals and the sitemap point to `.in`.
3. In Search Console, leave the Change of address request as it is and re-check after a week.

Keep the `.in` site deployable until 30 days after cutover.

---

## 9. Final checklist

- [ ] `nexagpt.ai` resolves, has SSL, and serves `200` with no redirect (before cutover).
- [ ] Build deployed with `NEXT_PUBLIC_SITE_URL=https://nexagpt.ai`.
- [ ] Canonicals and sitemap verified on `.ai`.
- [ ] Visible text mentions of `nexagpt.in` updated.
- [ ] Widget and API hosts resolve and are confirmed.
- [ ] `.in` → `.ai` 301 redirect live and tested on sample URLs.
- [ ] Search Console property verified and Change of address submitted.
- [ ] New sitemap submitted and key pages requested for indexing.
- [ ] Email working on the new domain (or still on `.in`, by decision).
- [ ] `nexagpt.in` renewed for at least 12 months.
- [ ] Monitoring scheduled for 90 days.
