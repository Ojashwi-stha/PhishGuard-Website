# Phish Guard

Phish Guard is an accessible, multilingual phishing-awareness website that helps students and everyday internet users recognize suspicious messages and respond safely.


Built by Ojashwi Shrestha as the capstone project for CM130 (Web Development) at Washburn University. It is the educational companion to my earlier PhishGuard phishing-email detector project.

## Features

- **Interactive warning-signs lesson**: a fictional phishing email with five numbered clues that expand on click (accessible disclosure buttons with `aria-expanded`).
- **JavaScript quiz**: five scenario questions (text, email, phone call, look-alike domain, fake portal) with scoring, per-question explanations, validation, and reset.
- **Captioned video guide**: an original  narrated video with WebVTT captions.
- **Audio guide with transcript**: an original narrated lesson, with a full on-page transcript.
- **Feedback form**: `method="post"` and `action="process.php"`, with a PHP handler that sanitizes input.
- **Accessibility**: semantic HTML5 landmarks, skip link, one `h1` per page, visible focus states, `aria-current` on active navigation and language links, `aria-live` feedback regions, descriptive `alt` text on every image, and high-contrast styling.
- **Responsive**: Tested across desktop and mobile viewports.

## Accessibility & Localization Highlights
WCAG & ARIA Compliance: Semantic HTML5 landmarks, keyboard-friendly navigation, high-contrast blue color theme, descriptive alt attributes (including custom Canva logo), closed captions, and full audio transcripts.
Cultural & Linguistic Adaptation: Phrasing, examples, and multimedia localized across English, Spanish, and Nepali.

## Site structure (per subsite)
```
Home                          (Level 1)
├── Learn About Phishing      (Level 2)
│   ├── Warning Signs         (Level 3)
│   └── Prevention            (Level 3)
├── Learning Resources        (Level 2)
│   ├── Video Guide           (Level 3)
│   └── Audio Guide           (Level 3)
└── Quiz & Feedback           (Level 2)
```

## Folders
```
phish-guard/
- index.html...quiz.html    US / English subsite (8 pages)
- process.php               Feedback form handler
- css/styles.css            One external stylesheet shared by all subsites
- js/script.js              Shared JavaScript (all text comes from HTML, so it works in every language)
- images/                   Illustrations 
- media/                    Video, captions (.vtt), audio, poster
- nepal/                    Nepal / Nepali subsite (translated via Google Translate)
- mexico/                   Mexico / Spanish subsite (translated via Google Translate)
```

All paths are relative, so the folder works anywhere: XAMPP `htdocs`, a web host, or by opening `index.html` directly (the form needs a PHP server).

## Roadmap

-[x] US/English subsite: 8 pages, interactive quiz, PHP feedback form, captioned video, audio, and transcript

-[x] Nepal/Nepali subsite: 8 localized pages in Devanagari script, Nepali audio, captions, and full transcript

-[x] Mexico/Spanish subsite: 8 localized pages in Mexican Spanish, Spanish audio, captions, and full transcript

-[ ] Final reflection paper



## Sources

- FTC, [How to Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)
- CISA, [Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)
- FBI IC3, [2025 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)

## References & Tools
* **Code & Accessibility Syntax:** [W3Schools](https://www.w3schools.com/) (HTML5, CSS3, JavaScript, and ARIA reference guides)
* **Media & Localization Tools:** Canva (logo & slides), PowerPoint (timed slideshow), Microsoft Clipchamp (transcription & captions), CloudConvert (MP4 to MP3), Google Translate (Spanish & Nepali localization)

## Credits

Design, writing, and code by Ojashwi Shrestha. Illustrations were created with  Canva; video slideshow made with Canva and audio narration use a text-to-speech voice , with scripts, captions, and transcripts written by the author and implemented using Microsoft ClipChap . 
