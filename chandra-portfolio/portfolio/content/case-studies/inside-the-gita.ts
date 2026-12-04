import { CaseStudy } from "./types";

export const insideTheGita: CaseStudy = {
  slug: "inside-the-gita",
  title: "Inside the GITA — The Bhagavad Gita, Made Calm to Read",
  tagline: "A live, one-verse-at-a-time reading app for the Bhagavad Gita in English and Hindi, with the original Sanskrit",
  company: "Inside the GITA",
  role: "Founder & Product Builder",
  date: "Dec 2026 – Present",
  tags: ["Live product", "0→1", "Consumer", "Founder"],
  motto: "Made for reading, not scrolling.",
  nsm: "Weekly Active Readers",
  stats: [
    { value: "Live", label: "Shipped web app at insidethegita.com" },
    { value: "700", label: "Verses across 18 chapters, English & Hindi + Sanskrit" },
    { value: "₹199", label: "Lifetime in India; PPP-based pricing elsewhere" },
  ],
  summary:
    "Many Gita apps bury the text under ads, sign-up walls and Sanskrit-first layouts that lose new readers. I designed, built and launched Inside the GITA as a solo founder: one verse per screen, Sanskrit on tap, and depth only when you ask for it. Live and paid, with a Product Hunt launch on 9 Dec 2026.",
  liveUrl: "https://insidethegita.com",
  pdfUrl: "/inside-the-gita-deck.pdf",
  live: true,
  body: `
> **Status:** Live at [insidethegita.com](https://insidethegita.com) · **Role:** Founder & Product Builder · **Timeline:** December 2026 – Present

## The problem

Reading the Bhagavad Gita on a phone usually feels like scrolling a feed. Ads, pop-ups and sign-up walls stand between the reader and the text. Beginners meet dense Sanskrit first and quietly give up. Long commentary and busy screens make 700 verses feel endless.

**The insight:** people want to *read* the Gita, not scroll it. Every product decision follows from that one line.

## What's live

| Area | What shipped |
| --- | --- |
| **One verse per screen** | Large-type English or Hindi translation with a short explanation |
| **Sanskrit on tap** | The original verse and a pronunciation guide appear only when the reader taps "ॐ Sanskrit" |
| **Read more** | Key words, context and notes on daily life, for readers who want depth |
| **Who's speaking** | Every verse shows the speaker: Krishna, Arjuna, Sanjaya or Dhritarashtra |
| **Verse of the Day** | One shared verse for every reader, every day |
| **Device-aware layouts** | Swipe on phones; an open-book view on tablets and foldables |
| **Installable app** | Works offline, opens full screen, cream / white / night themes and adjustable text |
| **Content** | All 18 chapters and 700 verses; translations written for the app and reviewed by a long-time reader of the Gita |

## Key product decisions

| Decision | Why I made it |
| --- | --- |
| **PWA before native apps** | Validate demand fast and cheaply, with one codebase for every device. Google Play next; iPhone users get the full experience on the web |
| **Paywall after verse 2.47** | The free tier (Chapter 1 and Chapter 2 up to verse 47, 94 verses) lets readers reach a core teaching before they are asked to pay |
| **No account to read** | Removes friction before the very first verse |
| **Progressive disclosure** | Beginners aren't overwhelmed by Sanskrit; serious readers still get depth on tap |
| **PPP-based regional pricing** | ₹79/month or ₹199 lifetime in India; outside India, pricing follows purchasing power parity so every market pays a fair local price |
| **Cookie-free analytics** | Learn what works without tracking people |
| **Human-reviewed translations** | For a sacred text, trust matters more than speed |

## Business model

- **Free:** 94 verses, no sign-up
- **Lifetime:** ₹199 one-time in India, covering all chapters, future Indian languages and every device
- **Monthly:** ₹79 per month in India, the same full access, cancel anytime
- Outside India, prices are set by purchasing power parity (PPP)
- Web payments through Dodo Payments; the Android app will use Google Play billing

## Launch

- Live on the web, with SEO (sitemap, robots.txt, Search Console and Bing Webmaster Tools) and security checks done before launch
- Product Hunt launch on **9 December 2026**, with a 30-second launch video
- Google Play release in progress

## What's next

- **Google Play** release of the Android app
- **More Indian languages**, free for every lifetime buyer
- Audio, video and books are possible later additions

---

*Built with AI-assisted development (Claude, Cursor).*
`,
};
