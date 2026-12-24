# JSB content playbook

The house rules for every article, guide, newsletter, reel brief and brand email. They come from five lessons (BLUF, timeboxing, aesthetics, curiosity bullets and premium branding) and sit on top of the existing brief rules: sourced numbers, real credited photos, no prices and an honest drawback for every product. Where this file and an older habit disagree, this file wins.

## 1. Bottom line up front (BLUF)

- **The answer comes first.** Every article opens with the `tldr hud` box ("The 3-second version" / "La versión de 3 segundos"):
  1. Bullet 1 is the verdict or the news, in bold. Example: "Buy one thing? The heated vest."
  2. Bullets 2–3 give the strongest one or two reasons.
  3. The last bullet is the action: what to buy, check or do next.
- In buying guides, "Our take" at the bottom can expand on the verdict, but it never holds the verdict for the first time.
- Brand emails: the first sentence carries the request (feature, giveaway, sample). Reasons come after it, and the email ends with one clear next step.
- Newsletter: the subject line and first line carry the day's biggest story. No warm-up.

## 2. Curiosity bullets (fascinations), honestly

Use them in titles, the dek, newsletter subject lines, reel hooks and "What's inside" lists.

- **Formats:** why, how, when, what, secret, list, never, contrarian, named oddity, speedy and plus.
- **Alpha bullets** (near the top) keep people reading. **Omega bullets** (next to the CTA) get the click.
- **Only promise what the page delivers.** No invented numbers, no "doctors hate this", no fake scarcity. If a hook says "the overlooked detail", the article must name that detail.

Examples in our voice:
- Why: "Why Apple says your motorcycle can wreck an iPhone camera."
- Contrarian: "Why the $18 mount might not be the one to buy."
- Never: "Never jump-start a lithium bike battery before checking this."
- Plus: "Plus: the 2-minute garage check before every ride."

## 3. Aesthetics: one look everywhere

- **One palette:** yellow #FFCC00 on near-black #0A0A0E. Red #EB1E28 is for warnings only. White product boxes.
- **One type system:** Anton for headlines and CTAs, Bebas Neue for labels, Inter for body text.
- **One logo:** the official rider logo. The JSB monogram is used only at icon sizes (favicon).
- **Consistent parts:** the same product box (number label, "Why it's in", "Who it's for", "Drawback", CTA, photo credit) in every guide, and the same CTA wording.
- **Clean layouts:** fewer elements, bigger hierarchy. Check every new graphic at phone size before publishing.
- **Real photos:** product and news photos are always real and credited. AI images are only for site decoration, ads and the newsletter, and are labelled "Illustration (AI-generated)".

## 4. Premium positioning

- **Identity:** JSB is for riders who care how their bike works. We explain the crazy tech and pick gear we'd ride with.
- **Story:** every guide answers "what problem does this solve on a real ride?" before "what is it?".
- **Credibility over hype:** sourced numbers, honest drawbacks, and "brand says" for anything we haven't tested.
- **Scarcity only when it's real:** a giveaway with a real end date is fine. "Only 3 left!" is not.
- **Paid partners** (Creator Connections, sponsored features) are always disclosed with "#ad" and a line saying what we earn. A partner never becomes "Best overall" because they pay. They're listed in the slot they actually deserve, such as "budget pick".

## 5. Timeboxing the work

- Work in fixed blocks: research, write, then photos and build. Leave buffer time.
- Scheduled tasks stay light. Articles are written when Lachezar asks.
- When a block runs over, ship a smaller version rather than a late perfect one. Example: 4 products instead of 6.

## Checklist before publishing

- [ ] The TL;DR box opens with the verdict and ends with an action
- [ ] The title or dek uses one honest curiosity format
- [ ] Every number has a source, and brand claims are labelled "X says"
- [ ] Every product has a drawback, a credited real photo (or no photo), no price, and `rel="sponsored nofollow noopener"`
- [ ] Paid partners have "#ad" plus the extra-commission line
- [ ] EN and ES versions both exist
- [ ] Checked at phone width

## Holiday theme (added 24 Dec 2026)
- Base.astro + components/Holiday.astro + CSS block "Holiday theme" in global.css. On between 1 Dec and 6 Jan only (checked at build and in the browser, so it switches off by itself on 7 Jan). Snow can be turned off by visitors and respects reduced-motion.
- Homepage holiday banner (EN + ES) with New Year countdown and holiday links lives in index.astro / es/index.astro (`XMAS &&` blocks).
