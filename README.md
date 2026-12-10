# Alim's Unisex Salon & Makeover

**Live site:** https://simbaig.github.io/alims-salon/

Website for Alim's Unisex Salon & Makeover: four salons in Mira Road East and Bhayander East, open 10 am to 10 pm every day.
It's built mobile-first, since most customers will find the salon on their phone. Every page has quick Call, WhatsApp and Book now buttons.

## Pages

| Page | What's on it |
|---|---|
| [Home](https://simbaig.github.io/alims-salon/) | Photo banner, services, real client videos, recent work, bridal, Google reviews, all four branches |
| [Services](https://simbaig.github.io/alims-salon/services.html) | Every service with prices, the salon rate boards, and a short quiz to help choose a service |
| [Bridal](https://simbaig.github.io/alims-salon/bridal.html) | Wedding-week plan (trial to reception) and a wedding-date enquiry that opens WhatsApp |
| [Salons](https://simbaig.github.io/alims-salon/salons.html) | All four branches with call, WhatsApp, directions, a map, and a photo gallery |
| [Book](https://simbaig.github.io/alims-salon/book.html) | Pick a service, branch and time; the request is sent to that branch's WhatsApp |

## Branches

| Salon | Address | Phone |
|---|---|---|
| Kanakia | Shop 1, Jag Shanti Niketan Bldg, Kanakia Rd, opp. Sudama Restaurant, near PVR, Mira Road E 401105 | 095883 29225 |
| Sai Baba Nagar | Shop 10, Stainley Regency, near Cinemax, Kanakia Rd, Mira Road E 401107 | 087796 65724 |
| Naya Nagar | Baug-e-Rehmat CHS, Pooja Nagar, Back Rd, Naya Nagar, Mira Road E 401107 | 087798 47367 |
| Jesal Park (salon & academy) | Shop 1, Jesal Park, Bhayander E 401105 | 095883 29225 |

## Still to review

- [ ] Prices for each branch (the site uses the Naya Nagar and Jesal Park rate boards)
- [ ] Bridal packages, and real bridal photos to replace the current stock ones
- [ ] Which WhatsApp number should receive bookings for each branch
- [ ] Logo: keep the current signboard logo or use the new scissors mark
- [ ] Any photos to add, swap or remove

## Updating the site

Plain HTML, CSS and JavaScript, with no build step. Edit the files and push to `main`; GitHub Pages updates the live site in a minute or two.

- Photos are in `images/real/`. To swap one, replace the file and keep the same name.
- Videos are in `video/`.
- To preview locally, run this from this folder and open http://localhost:5510:

```powershell
python -m http.server 5510
```

Photos and videos come from the salons' Google Maps listings. Bridal and facial images are free stock photos from Unsplash.
