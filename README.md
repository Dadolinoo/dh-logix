# DH-Logix — javna web stranica

Javna stranica programa DH-Logix: Servis (za autoservise), Flota (za tvrtke s voznim parkom) i Financije (dokumentacija za knjigovođu).

**Adresa:** https://dadolinoo.github.io/dh-logix/

Mobilna aplikacija i ažuriranja programa ostaju u zasebnom repozitoriju (`autoservis-pro-releases`). U ovom repozitoriju je samo javni sadržaj stranice.

## Glavni naslov

Na stranici je varijanta A (odabrao Damir, 24.12.2026.). Varijanta B zapisana je u HTML komentaru na vrhu `index.html`.

## Kontaktni obrazac

Šalje na Edge funkciju `web-upit`. Funkcija prima samo `ime`, `servis`, `email`, `poruka` i `_honey`, pa se odabrani programi (potvrdni okviri) šalju kao prvi redak poruke: `Zanima me: Servis, Flota`.

## Fontovi

Inter (`assets/InterVariable.woff2`) i Space Grotesk (`assets/SpaceGrotesk-latin.woff2`, `assets/SpaceGrotesk-latin-ext.woff2`), oba lokalno, bez vanjskog CDN-a.
