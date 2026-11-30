# RENOVA Objektservice – Next.js frontend

1:1 prebačen statični sajt (`../index.html`, `../assets/…`) u Next.js 16 (App Router, TypeScript).
Isti HTML, isti CSS, iste slike i fontovi, iste URL adrese (sa `/` na kraju).

## Pokretanje

```bash
npm install
cp .env.example .env.local   # upisati Gmail SMTP podatke
npm run dev                  # http://localhost:3000
```

Produkcija: `npm run build` pa `npm run start` (Node server, npr. iza nginx-a sa HTTPS-om).
Statički export nije moguć jer kontakt forma šalje mejl sa servera.

## Kontakt forma (Gmail SMTP)

Forma šalje `POST` na `app/api/kontakt/route.ts` (zamena za `kontakt/senden.php`, ista logika:
honeypot, provera polja, isti tekst mejla, preusmerenje na `/danke/` ili `/kontakt/?fehler=1`).

U `.env.local`:

| Promenljiva | Vrednost |
| --- | --- |
| `SMTP_USER` | Gmail adresa koja šalje |
| `SMTP_PASS` | Gmail **App Password** (16 znakova; Google nalog → Security → 2-Step Verification → App passwords) – obična lozinka ne radi |
| `MAIL_TO` | primalac upita (podrazumevano `office@renova-objektservice.at`) |
| `MAIL_FROM` | opciono; kod Gmaila samo ista adresa ili potvrđeni alias |

`Reply-To` je e-mail adresa kupca, pa „Odgovori“ ide direktno njemu.

Datenschutzerklärung (preuzeta sa renova-objektservice.at, odeljak 5.1) kaže da forma šalje preko
**Resend**-a. Za to nije potreban novi kod, samo drugačiji `.env.local` (primer u `.env.example`):
`SMTP_HOST=smtp.resend.com`, `SMTP_USER=resend`, `SMTP_PASS=` Resend API ključ i `MAIL_FROM=` adresa
na domenu verifikovanom u Resend-u. Datenschutz (5.1 i 7) se sam prilagođava: ako `SMTP_HOST` sadrži
`resend`, piše Resend; inače piše Google (Gmail). Tekst se pravi pri buildu, pa posle promene
`SMTP_HOST` na Vercelu treba uraditi redeploy.

## Cookie banner, Google Analytics i Meta Pixel

Banner i GA preuzeti sa renova-objektservice.at (isti tekst, isto ponašanje), u dizajnu ovog sajta.
Meta Pixel je dodat (njihov sajt ga nema) i spreman je, ali je isključen dok se ne upiše ID.

- **Google Analytics:** `GA4_ID` u `lib/site.ts` (`G-PD7SNF40S8`, ista kao na njihovom sajtu).
- **Meta Pixel:** `META_PIXEL_ID` u `lib/site.ts` (Pixel ID iz Meta Events Managera, samo cifre).
  Prazno = nema pixela, a banner i Datenschutz ne pominju Meta. Kad se upiše ID:
  - banner dobija „Einstellungen“ sa dva izbora, Statistik (GA) i Marketing (Meta), ništa unapred
    štiklirano;
  - u Datenschutz se pojavljuju odeljak 4a i dopune u 2, 4 i 7. Taj tekst je nov, nije sa njihovog
    sajta, pa ga pre uključivanja treba pravno proveriti i promeniti datum „Stand“.
- Bez ijednog ID-ja nema bannera ni skripti. Skripte (`gtag.js`, `fbevents.js`) se učitavaju tek
  posle pristanka za svoju svrhu. Izbor stoji 12 meseci u `localStorage` (`renova-consent`), a
  „Ablehnen“ briše `_ga` odnosno `_fbp`/`_fbc` kolačiće.
- **Skripte rade samo na pravom domenu:** produkcioni build na domenu iz `SITE_URL` (sa ili bez
  www). U `npm run dev` i na Vercel preview adresama (`*.vercel.app`) se nikad ne učitavaju, da
  probni klikovi ne završe u pravoj statistici. Banner i čuvanje izbora i tamo rade normalno.
- „Cookie-Einstellungen“ u footeru i u Datenschutz (atribut `data-consent-open`) ponovo otvaraju
  banner.
- **Događaji** (samo uz pristanak): `phone_click` i `click_email` (Meta: `Contact`), `generate_lead`
  (Meta: `Lead`, jednom na `/danke/` posle poslate forme). Prelaze između stranica GA i Meta beleže
  sami (History API).
- **Google Search Console:** verifikacioni kod sa njihovog sajta je u `GOOGLE_SITE_VERIFICATION`
  (`lib/site.ts`).
- Kod: `components/CookieBanner.tsx`, `lib/analytics.ts`.

## Für Partner (B2B)

- Meni „Für Partner“ (dropdown kao „Leistungen“, mobilni meni, footer): Übersicht, Hausverwaltungen
  (`/hausbetreuung/`), Immobilienmakler (`/makler/`), Unternehmen & Gewerbe (`/bueroreinigung/`),
  Hotellerie & Gastronomie (`/hotelreinigung/`). Podaci u `lib/partner.ts`.
- `/partner/`: pregled sa 4 kartice (stil foto-panela) i crvenom CTA trakom.
- `/makler/`: hero, Vorteile, So funktioniert’s, Leistungen sa ikonama, Diskret bei Verlassenschaften,
  Partnerprogramm, formular „Objekt melden“, FAQ (3 pitanja), kontakt blok; JSON-LD Service +
  BreadcrumbList + FAQPage.
- **Partnerprogramm je isključen** dok traje pravna provera: `PARTNERPROGRAMM = false` u `lib/site.ts`.
  Sa `true` se pojavljuju crveni blok, „Sie erhalten Ihre Provision“ u koraku 3 i pitanje „Wann erhalte
  ich die Provision?“ u FAQ (dok je isključen, na tom mestu je „Wie schnell besichtigen Sie das Objekt?“).
- **Kontakt blok** (kraj `/makler/`): `ANSPRECHPARTNERIN` u `lib/site.ts`, „Melanie, Leiterin bei RENOVA“
  kao na renova-objektservice.at, telefon firme i office e-mail. Direktan broj se upisuje tamo.
- **Vorher/Nachher slika** u hero delu je placeholder dok ne stignu prave fotografije sa sopstvenih poslova: putanje se upisuju u `VORHER_NACHHER` u `app/makler/page.tsx`.
- Formular „Objekt melden“ šalje na `app/api/objektmeldung/route.ts`: isti SMTP kao kontakt forma
  (`lib/mail.ts`), predmet „Neue Objektmeldung (Makler)“, posle slanja `/danke/` (GA događaj
  `generate_lead` sa `form_id: makler`). Obavezno: ime, Maklerbüro, telefon, e-mail, adresa/PLZ objekta,
  Datenschutz. Opciono: Art des Objekts, Fläche, gewünschte Leistungen, Foto-/Wunschtermin,
  Schlüsselübergabe, Nachricht. Server prihvata samo ponuđene vrednosti (lista u `lib/partner.ts`).
- **QR kod sa flyera:** `https://renova-objektservice.at/makler/?quelle=flyer`. Forma šalje `quelle` kao
  skriveno polje, pa u mejlu piše „Quelle: flyer“. Ništa se ne čuva u browseru; posle greške pri slanju
  parametar ostaje u adresi.
- Kartica „Für Immobilienmakler“ → `/makler/` stoji na `/hausbetreuung/`, `/endreinigung/` i
  `/entruempelung/` (`maklerHinweis` u `lib/services.ts`).

## Struktura

```
app/
  layout.tsx            <html>, header, footer, efekti skrolovanja
  globals.css           originalni style.css (putanje fontova → /assets/fonts/, redosled backdrop-filter,
                        jedno pravilo .no-js za tekst „Über uns“ bez JavaScripta)
  page.tsx              početna
  bueroreinigung/ …     8 stranica usluga (sadržaj u lib/services.ts)
  kontakt/ danke/ impressum/ datenschutz/ not-found.tsx
  partner/ makler/      „Für Partner“ (B2B)
  api/kontakt/route.ts  slanje mejla (kontakt forma)
  api/objektmeldung/    slanje mejla („Objekt melden“ za makler)
components/
  Header.tsx            navigacija, dropdowni (Leistungen, Für Partner), mobilni meni
  MaklerForm.tsx        forma „Objekt melden“ (formParts.tsx: zajedničko za obe forme)
  SiteEffects.tsx       originalni main.js (scroll scene, tamne sekcije, brojači, reveal);
                        kreće tek kad je stranica hidrirana – svaka stranica ima <PageReady />
  smoothScroll.ts       gladak, slobodan skrol (Lenis) + listanje karusela usluga
  CookieBanner.tsx      cookie banner za Google Analytics i Meta Pixel (+ generate_lead na /danke/)
  HeroFrame.tsx         slajder na početnoj
  ContactForm.tsx       forma (validacija, ?leistung=, ?fehler=1)
  ServicePage.tsx       šablon stranice usluge
lib/
  services.ts           tekstovi svih 8 usluga
  seo.ts, site.ts       meta tagovi, JSON-LD, kontakt podaci, GA4_ID, META_PIXEL_ID
  analytics.ts          pristanak (localStorage), učitavanje gtag.js i fbevents.js, događaji
  partner.ts            oblasti „Für Partner“ (meni, footer, kartice)
  mail.ts               zajedničko za API rute formulara (provera polja, SMTP slanje)
public/                 assets/img, assets/fonts, robots.txt, sitemap.xml
```

Standardni Next.js server (`next build` + `next start`), bez prepisivanja `.htaccess` pravila.
`next.config.ts` ima samo `trailingSlash: true` (iste adrese kao original). Svaka nepostojeća
adresa (stranica, slika, API, stari `…/index.html`) vraća status 404 sa stranicom iz
`app/not-found.tsx`. HTTPS i eventualno www → bez www podešavaju se u nginx-u ispred aplikacije.

`cacheComponents` je namerno isključen: sa njim Next čuva posećene stranice sakrivene u DOM-u
i vraća njihovo stanje (otvoreni FAQ, uneti tekst u formi). Original pri svakom kliku učitava
svežu stranicu, pa se tako ponaša i ova verzija.

Nova stranica mora na kraju da ima `<PageReady />` (iz `components/SiteEffects.tsx`), inače se
efekti skrolovanja na njoj ne pokreću. Tako main.js logika menja DOM tek kad ga je React preuzeo
(nema hydration grešaka).

## Skrolovanje

Skrol je slobodan, bez zaustavljanja na sekcijama. Točkić i touchpad klize glatko (biblioteka
[Lenis](https://github.com/darkroomengineering/lenis), `components/smoothScroll.ts`), a telefon i
tablet skroluju nativno. Animacije sekcija (hero slika, pills, karusel usluga, crveni krug) računa
`SiteEffects.tsx` iz pozicije skrola, pa idu tempom kojim korisnik skroluje.

- **Karusel usluga (Leistungen)** se pomera zajedno sa skrolom. Reaguje i na vodoravni potez na
  touchpadu, Shift + točkić, vodoravni swipe na telefonu (sa zamahom) i strelice ← →. Vodoravni potez
  ne izlazi iz sekcije. Tab do kartice van ekrana pomera karusel tako da je kartica cela vidljiva.
- **Browser zadržava svoje:** tastatura (↓ ↑, Page Up/Down, Space), scrollbar, anchor linkovi,
  Ctrl + točkić (zoom), skrol unutar polja forme i otvorenog mobilnog menija. Kod
  `prefers-reduced-motion` Lenis ne zaglađuje, a animacije stoje u krajnjem stanju.
- Brzina klizanja: `lerp` u `smoothScroll.ts` (veće = brže staje, 1 = bez zaglađivanja).
- **Telefon i adresna traka:** visine i putanje scena računaju se od `100vh` (kutija `.stick`), ne
  od `window.innerHeight`. Na telefonu se `innerHeight` menja kad se adresna traka uvuče ili izvuče,
  što se dešava usred skrola, pa bi inače sadržaj poskočio (naročito na iPhoneu).

## Pre objavljivanja

- Impressum i Datenschutz su preuzeti sa renova-objektservice.at (Stand 27.09. / 27.10.2026).
  Otvoreno:
  - Ispravljeno 29.11.2026 prema Firmenbuchu, GISA izvodu i Gewerbeanmeldungu (Hausbetreuung).
  - Hosting (Datenschutz 3 i 7): Vercel.
  - Slanje forme (Datenschutz 5.1 i 7): tekst prati `SMTP_HOST` (vidi gore).
  - Impressum: još fale GISA-Zahl za Hausbetreuung i Fachgruppe u WKO.
  - Pravno proveriti: Hausbetreuung pokriva samo „einfache Reinigungstätigkeiten“, a sajt nudi i
    Grundreinigung, Hotel-/Gastroreinigung, Wohnungssanierung i Entrümpelung.
  - Pravno proveriti u Datenschutz:
    - AV ugovor sa Vercelom (3); važi samo ako sajt radi na Vercelu, inače promeniti hosting u 3 i 7.
    - Odeljak 4a (Meta Pixel) je nov, nije sa njihovog sajta; proveriti pre uključivanja i promeniti „Stand“.
    - Deo o formi „Objekt melden“ u 5.1 je nov; adresa objekta se tiče trećih lica (vlasnika).
    - Odeljak 5.3 (automatsko razvrstavanje mejlova preko n8n, Anthropic, Resend): proveriti AV
      ugovore sa n8n i Anthropic.
    - Prenos u USA (Vercel, Anthropic) piše „DPF bzw. Standardvertragsklauseln“ jer DPF sertifikat
      nije potvrđen.
  - Fotografije su iz baza slika (dostavio klijent). Ako licenca traži navođenje autora (npr. Adobe
    Stock, Unsplash+), dopisati ih u Bildnachweis u Impressumu.
- Proveriti domen u `lib/site.ts` i `public/sitemap.xml`: ovde `https://renova-objektservice.at`,
  njihov sajt koristi `https://www.renova-objektservice.at`.
- Poslati jedan probni upit preko forme i proveriti prijem.
# renova
