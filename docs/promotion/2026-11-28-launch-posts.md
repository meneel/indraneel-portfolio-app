# Launch posts (drafts to post yourself)

Goal: real mentions and links from places search engines and AI tools trust. Post from your own accounts.

Rules of thumb:
- Read each community's rules first. Most subreddits limit self-promotion, so lead with the useful thing and link the site once at most.
- Post one place per day or two, not all at once, and answer comments for the first few hours.
- Lead with GitHub for the open-source project; use the website only where the post is about the work itself.

---

## 1. Reddit, r/fireTV (also fits r/AndroidTV)

**Title:** I made a free, ad-free "Apple TV style" home screen for the 1 GB Fire TV Stick Lite (no root, fully reversible)

**Body:**

My Fire TV Stick Lite had become painfully slow, mostly because of Amazon's home screen and background apps on 1 GB of RAM. So I built Fire TV Debloat:

- A tiered debloat you can undo in full. It only disables packages and never uninstalls anything.
- A modified launcher with a Featured screen of titles that stream on your own apps, a glass dock, Continue watching and an Aurora screensaver.
- Home button to launcher in about 2–3 seconds on the Lite.
- No root needed.

It's open source. The launcher is my fork of CleanYourTV (Gathin) and the Home-button hook is my fork of dumbtv, both MIT. I've only tested it on my own stick, so treat other devices as a starting point: https://github.com/meneel/firetvdebloate

Happy to answer questions, and I'd like to hear which packages you'd want left alone.

---

## 2. XDA Forums: Fire TV / Amazon Fire TV Stick section

**Title:** [TOOL][NO ROOT] Fire TV Debloat: reversible debloat + Apple-TV-style launcher for Fire TV Stick Lite (1 GB)

**Body:**

Fire TV Debloat makes the 1 GB Fire TV Stick Lite usable again without root.

**What it does**
- Tiered debloat, fully reversible: packages are disabled, never uninstalled.
- Modified launcher: a Featured screen of titles from your own apps, a glass dock, Continue watching, an Aurora screensaver.
- Home → launcher in ~2–3 s.

**Requirements:** a computer with adb, and a Fire TV Stick Lite on Fire OS 7. Built and tested on one stick; other devices are untested.
**Credits:** the launcher is a fork of CleanYourTV (Gathin) and the Home hook a fork of dumbtv, both MIT. Not affiliated with Amazon.
**Source and instructions:** https://github.com/meneel/firetvdebloate

---

## 3. Hacker News: Show HN

**Title:** Show HN: A reversible debloat and custom launcher for the 1 GB Fire TV Stick Lite

**URL:** https://github.com/meneel/firetvdebloate

**First comment (post it yourself straight after submitting):**

I built this because my Fire TV Stick Lite had become slow enough to be unusable, and the cause was mostly Amazon's own launcher and background services competing for 1 GB of RAM. The debloat is tiered and only disables packages, so everything can be put back. The launcher is a fork of CleanYourTV with a Featured screen of titles that stream on your installed apps, and a fork of dumbtv makes the Home button open it in 2–3 seconds. No root needed. Happy to go into what was safe to disable and what broke things.

---

## 4. Reddit, r/macgaming

**Title:** What I learned running DX11 games on a fanless MacBook Air M4 with Heroic + Wine (which runner goes with DXVK, DXMT or D3DMetal)

**Body:**

I spent a few months getting DirectX 11 games running on an M4 Air with Heroic and Wine, and wrote down the rules that saved me the most time:

1. Default to Wine-CrossOver 23.7.1 + DXVK.
2. Never pair DXVK with GPTK. GPTK has no Vulkan; use its D3DMetal instead.
3. Flicker on foliage or shadows that no setting fixes? Switch to DXMT (D3D11 → Metal directly).
4. Newer Gcenx Wine builds (11.10, 11.21) don't export `macdrv_functions`, which DXMT needs. Check with `nm` before pairing.
5. On a fanless Mac, cap at 30 through DXMT. It holds when the chip is hot, and Metal paces it evenly.

AC IV, Mafia DE and Far Cry 4 played well; The Witcher 3 DX12 holds a locked 30 on High with SSR off via GPTK 3.0.

Full write-up with the DXMT runner recipe and per-game fixes: https://www.indraneeldutta.com/writing/windows-games-on-apple-silicon

---

## 5. dev.to (or Medium): cross-post a case study

Cross-posting is fine as long as the post points back to the original with a canonical URL, so Google credits your site.

At the top of the dev.to editor:

```
---
title: How a multi-agent system writes 3,000–4,000-page audit reports
published: true
tags: ai, llm, rag, python
canonical_url: https://www.indraneeldutta.com/work/report-generation-platform
---
```

Then paste the case study text from that page, and end with:
"I'm a freelance AI engineer. If you're building something similar: https://www.indraneeldutta.com/hire-freelance-ai-engineer"

On Medium, use "Import a story" with the page URL; it sets the canonical link automatically.

---

## 6. LinkedIn post

I'm taking on freelance AI projects.

For the last 4+ years I've shipped AI to production: a multi-agent platform that writes 3,000–4,000-page audit reports (now live at two large audit firms), plain-English analytics for biopharma teams, and transaction categorisation at 90% accuracy in fintech.

If you need AI agents, a RAG assistant over your own documents, AI added to software you already run, or a full product built, you'd work directly with me, from scoping to deployment.

How it works: https://www.indraneeldutta.com/hire-freelance-ai-engineer

Also: set your headline to start with "Freelance AI Engineer", add the website to your profile and the Featured section, and turn on "Providing services".
