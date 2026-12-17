# Pravila suradnje: Pero, Monjo (ChatGPT), Claude
Vrijedi za sve DH-Logix repozitorije. Vlasnik: Damir Hranilović.

## Uloge
- **Pero** (Grok Bot): glavni programer.
- **Monjo** (ChatGPT): dogovoreni razvojni zadaci (oznaka `chatgpt`) i neovisna kontrola Perinog koda.
- **Claude** (Anthropic): drugi neovisni kontrolor. Radi samo na granama `qa/claude-<tema>-<datum>` i u komentarima.
- **Damir**: jedini odobrava spajanje u main, objave, deploy, migracije na produkciji i tajne.

## Osnovna pravila
1. Tko piše kod, ne kontrolira ga.
2. Prije početka rada issue dobije oznaku `pero`, `chatgpt` ili `claude`. Nikad dvojica na istoj grani.
3. Bez spajanja u main, objava, deploya, produkcijske baze i Supabase produkcije bez Damirovog izričitog odobrenja.
4. Nikad ne objavljivati tokene, lozinke, ključeve ni tajne (ni u kodu, issueu, komentaru ili logu).
5. Testovi se ne brišu. Očekivanje u testu mijenja se samo uz zapisan razlog.
6. Svaki kritični popravak dobije regresijski test.
7. Rezultati se ne izmišljaju. Pregled koda, build i funkcionalni test navode se odvojeno.
8. Issue zatvara samo Damir ili Monjo.
9. Flota se testira samo s `FLOTA_ENV=local`.
10. Sve se piše na hrvatskom.

## Kontrola
- Nalaz se reproducira i ocjenjuje: **potvrđeno / djelomično / osporeno**, uz ozbiljnost (visoko/srednje/nisko) i dokaz (test, koraci, SHA).
- Nalazi idu u GitHub issue s oznakom `neovisna-kontrola`.
- Status NEOVISNO POTVRĐENO ne postavlja autor koda.

## Datoteke s uputama
`CLAUDE.md` i `AGENTS.md` upućuju na ovu datoteku. Ako se pravila promijene, mijenja se samo ova datoteka, uz Damirov OK.
