# Xbitra

Česká vstupní stránka online školy tradingu postavená na Reactu, Vite, TypeScriptu a Tailwind CSS.

## Vývoj

Použijte Node.js 24 nebo 22.12+.

```sh
npm ci
npm run dev
```

## Sestavení a nasazení

```sh
npm run build
npm run preview
```

Sestavení nejprve ověří typy a vygeneruje statický vstupní HTML dokument s obsahem stránky. GitHub Actions spouští stejný postup při každém pushi a pull requestu a ukládá adresář `dist/` jako artefakt `xbitra-site`. Pro automatické nasazení na zvoleném statickém hostingu nastavte příkaz `npm ci && npm run build` a výstupní adresář `dist`.

- `VITE_SITE_URL` je schválená veřejná URL pro kanonický odkaz a metadata.
- `VITE_ENROLLMENT_URL` je schválená URL registrace. Bez ní otevře výběr plánu přehled a informaci o dostupnosti registrace.
- `VITE_APPLICATION_ENDPOINT` je HTTPS adresa pro příjem přihlášky. Bez ní formulář ověřuje údaje v prohlížeči a žádné údaje neodesílá. S nastavenou adresou odesílá JSON přes `POST` s poli `lastName`, `firstName`, `age` (celé číslo), `phone` a `email`. Endpoint musí povolit CORS pro doménu webu, ověřit vstup na serveru a až po přijetí přihlášky vrátit HTTP stav 2xx.
- Hodnoty lze předat v prostředí hostingu, souboru `.env.local` nebo jako proměnné repozitáře pro GitHub Actions.

Před spuštěním potvrďte ceny, podmínky, obsah plánů a profil mentora. Fotografie a grafy jsou ilustrační. Údaje pod úvodní sekcí a texty referencí jsou označené jako ukázky z návrhu. Před ostrým spuštěním je ověřte a doplňte schválené portréty.
