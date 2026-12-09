# Aanya & Vihaan — Animated 3D Envelope Wedding Invitation

> A lightweight, zero-dependency, luxury digital wedding invitation website crafted with pure **HTML**, **CSS**, and **Vanilla JavaScript** — featuring a **3D wax-seal envelope opening reveal**, subtle Ken Burns palace backdrop drift, sequenced editorial typography, and responsive **9:16 mobile story framing**.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-3D_Transforms-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-success?style=flat-square)](#local-preview)

---

## Screenshots (Side-by-Side Story & Desktop Views)

> Click any preview below to view the full-resolution screenshot.

### 1. Mobile 9:16 Animated Sequence (`506×900`)
Opens with a 3D wax-seal envelope flap reveal, fades smoothly into the couple announcement, and transitions to the wedding date, time, and Udaipur venue details.

<table>
  <tr>
    <th align="center">1. Sealed Envelope</th>
    <th align="center">2. Couple Reveal</th>
    <th align="center">3. Date & Venue</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/envelope.png" alt="Sealed Envelope" width="220" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/couple.png" alt="Couple Reveal" width="220" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/details.png" alt="Wedding Details" width="220" /></td>
  </tr>
</table>

### 2. Desktop Widescreen Framing (`1440×900`)
On wider screens, the invitation renders inside a centered 9:16 cinema frame (`container-type: size` with `cqw` fluid typography).

<table>
  <tr>
    <th align="center">Desktop Couple View</th>
    <th align="center">Desktop Details View</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/desktop-couple.png" alt="Desktop Couple View" width="380" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/desktop-details.png" alt="Desktop Details View" width="380" /></td>
  </tr>
</table>

---

## Highlights

- **3D Perspective Envelope Flap:** Smooth `rotateX(188deg)` envelope flap transition revealing the palace courtyard invitation behind a floral wax-seal cover.
- **Sequenced Editorial Beats:** Timed fade-up reveals for the couple's names, parents' invitation note, wedding date, and venue details.
- **Responsive 9:16 Story Frame:** Full-bleed on mobile screens and centered `9:16` cinema-framed card on desktop displays (`container-type: size` with `cqw` fluid typography).
- **Accessibility First:** Respects `prefers-reduced-motion: reduce` by immediately presenting the final invitation card cleanly.
- **Self-Hosted Fonts & Zero Build Step:** Includes local `Fraunces` and `Outfit` `.woff2` fonts — deployable on GitHub Pages, Netlify, Vercel, or any static host in seconds.

---

## Local Preview

Since there is no build step, simply serve the directory with any static server:

```bash
git clone https://github.com/imuzax/aanya-vihaan-wedding-invite.git
cd aanya-vihaan-wedding-invite
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## File Structure

```text
├── index.html          # Invitation markup & sequenced story beats
├── styles.css          # 3D envelope flap, container queries & animations
├── app.js              # Timeline beat controller & reduced-motion support
├── fonts/              # Local Fraunces & Outfit WOFF2 font files
├── images/             # Palace, envelope & celebration photography
└── docs/screenshots/   # Mobile story & desktop widescreen captures
```

---

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
