# Vitalis Innovatiekaart – prototype

**Live:** https://vitalis-innovatiekaart.vercel.app (every push to `main` deploys automatically)

A prototype for family members of Vitalis residents. Version 2 opens by default; switch with the version menu in the header.

**Version 1** (`v1.html`): the home page has two cards: on the left the house (it opens the walk), on the right the assistant.

1. **The walk through the house** (opens at `#huis`, or `#huis/<room>` / `#huis/<innovation id>`): four illustrated rooms, one per theme: *Gezondheid & zorg* (bedroom and bathroom), *Bewegen* (hall and stairs), *Veiligheid* (entrance) and *Dagelijks leven & contact* (living room and kitchen). Scrolling moves a camera from innovation to innovation and crossfades into the next room. The room buttons at the top jump to a room, the arrows step one innovation forward or back, and "Meer informatie" opens the details in a side drawer.
2. **The assistant** (right card on the home page): a scripted chat (not real AI) that you can type or talk to. It answers from the same innovation list, shows cards and can jump to an innovation in the house.

**Version 2** (`index.html`, the default; `v2.html` redirects here): the walk fills the whole screen, sized for laptop screens like a MacBook. The assistant sits at the bottom in the middle. Hovering over it or typing slides the filters in (theme, and who arranges it). Asking something, or picking a filter, opens the chat over the house; the cross closes it. The route filter also dims the other dots in the house.

Each innovation shows who arranges it:

| Indicator | Meaning |
|---|---|
| 🔴 **Vitalis regelt het** | Vitalis already uses it (source: vitalis.nl/over-ons/innovatie) |
| 🟢 **Familie kan het kopen · onder €100** | The family can buy it themselves |
| 🟡 **Vraag een zorgverlener** | Ask a caregiver first; often covered through the Wmo or health insurance |

Dutch and English (toggle in the header), larger-text button, keyboard reachable.

## Run it

```bash
python3 serve.py
```

Open http://localhost:5173. ES modules don't work from `file://`, so you need a local server. No build step and no libraries; only the Barlow font comes from Google Fonts.

Voice input needs Chrome or Edge (Web Speech API). Speech output works in most browsers.

## Where things are

| File | What it holds |
|---|---|
| `js/data.js` | **All innovations:** names, texts, indicator, price, spot in the room drawing, keywords, sources. The €100 limit is `FAMILY_LIMIT`. |
| `js/i18n.js` | Interface texts in NL and EN |
| `js/rooms.js` | The four room drawings (SVG, 1600 × 1000). Move an object here and its `spot` in data.js together. |
| `js/walk.js` | The scroll walk: camera, crossfade between rooms, dots |
| `js/chat.js` | The assistant: keyword matching, answers, speech in and out |
| `js/dock.js` | Version 2 only: the assistant docked under the house, its filters and opening/closing the chat |
| `js/app.js` | Wires the page together: home cards, switching between home and house, room buttons, caption, detail drawer, language |
| `css/styles.css` | Vitalis styling (colours from vitalis.nl, Barlow as a stand-in for DIN Pro) |

## Check before showing this to real users

- **Prices are estimates** (December 2026), not quotes.
- **Indicators are my estimate.** "Vitalis regelt het" follows Vitalis' innovation pages. Check the rest with the Vitalis innovation team.
- Innovations come from the [Vilans Hulpmiddelenwijzer](https://www.hulpmiddelenwijzer.nl) and vitalis.nl. The texts are short rewrites, not copies.
- Nothing typed or said is stored. Speech recognition runs through the browser, and Chrome sends the audio to Google for recognition.
