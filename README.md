# Alim's Unisex Salon & Makeover – sample website

**Live site:** https://simbaig.github.io/alims-salon/

Five-page demo site to show Alim before pitching. Plain HTML/CSS/JS, no build step.
Media size: ~21 MB (photos 6 MB, videos 15 MB).
Animations: GSAP 3.13 (ScrollTrigger, SplitText) + Lenis smooth scroll, loaded from jsDelivr.

## Run it locally

```powershell
python -m http.server 5510 --directory alims-salon
```
Then open http://localhost:5510

## Pages

| Page | What's on it |
|---|---|
| `index.html` | Preloader, animated scissors logo, real-work horizontal scroll, **real salon videos**, counters, expanding bridal image, reviews, live open/closed per salon |
| `services.html` | Filterable service accordion with prices, the two real **rate boards** typed out, "what should I book?" quiz |
| `bridal.html` | Wedding-week timeline, stacked cards (with real videos), wedding-date → WhatsApp form |
| `salons.html` | All 4 salons with photo, call / directions / copy address, map switcher, live Mumbai clock |
| `book.html` | 4-step booking wizard with live ticket → opens WhatsApp to the chosen salon's number |

## Logo

`images/logo.svg` (full wordmark) and `images/mark.svg` (favicon). The "A" is a pair of open scissors with a red pivot screw.
**Note:** the real signboards already use a script "Alim's" logo with a comb + scissors and a red heart over the i. The new mark is a proposed modern refresh – ask Alim which he prefers.

## Where the info came from (Google Maps, checked 10 Dec 2026)

| Salon | Address | Phone | Rating |
|---|---|---|---|
| Kanakia (main) | Shop 1, Jag Shanti Niketan Bldg, Kanakia Rd, opp. Sudama Restaurant, near PVR, Mira Road E 401105 | 095883 29225 | 4.8 (615) |
| Sai Baba Nagar | Shop 10, Stainley Regency, near Cinemax, Kanakia Rd, opp. Sudama Pure Veg, Mira Road E 401107 | 087796 65724 | 4.9 (91) |
| Naya Nagar (new) | Baug-e-Rehmat CHS, Pooja Nagar, Back Rd, Naya Nagar, Mira Road E 401107 | 087798 47367 | 5.0 (1) |
| Jesal Park (salon & academy) | Shop 1, Jesal Park, Bhayander E 401105 | 095883 29225 | 4.6 (153) |
| ~~New Golden Nest~~ | Janki Heights, New Golden Nest Rd, Bhayander E | 087798 47367 | *Temporarily closed* – not listed (its photos are used in galleries) |

- Hours: 10 AM – 10 PM, all days.
- **Prices** come from the rate boards photographed at Naya Nagar and Jesal Park (on Google Maps). The Jesal Park board also says "6 services → 20% discount".
- Reviews mention: Alim, Bhavin, hair colour, Olaplex, hair botox, scalp treatment, face structure analysis.

## Photos & videos

- **Real** photos and videos are saved in the project (downloaded 11 Dec 2026 from the salons' Google Maps listings):
  - `images/real/` – 23 photos: work, interiors, signboards, the two rate boards
  - `video/` – 4 clips (720p MP4): balayage, soft highlights, honey waves, men's cut
- **Stock** (Unsplash, free licence) only where there's no real photo: bridal (2), facial (2) – still loaded from Unsplash's CDN.
- To swap a photo, replace the file in `images/real/` with the same name.
- Many Google Maps photos are uploaded by customers. **Get Alim's OK (and ideally the client's) before publishing** – use his own photos where possible.

## Confirm with Alim before going live

- [ ] Prices per branch (boards differ slightly – e.g. hair spa ₹399 vs ₹500)
- [ ] Bridal packages and real bridal photos (currently stock)
- [ ] Which number receives WhatsApp bookings for each salon
- [ ] Logo: keep his script sign logo or use the new scissors mark
- [ ] Permission for the customer photos/videos used
