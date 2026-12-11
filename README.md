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

## Přihlášky do Telegramu

Nasazení funkce použije na Vercelu kořen projektu `server` a poskytne cestu `/api/applications`. Přístup je povolen z `https://2kscpydzjx-gif.github.io`. Jinou doménu lze nastavit serverovou proměnnou `APPLICATION_ORIGIN`.

Na Vercelu v prostředí Production nastavte `TELEGRAM_BOT_TOKEN` a `TELEGRAM_CHAT_ID` pro soukromý chat. Token uložte jako Secret. Po změně proměnných funkci znovu nasaďte.

Pokud ID chatu ještě neznáte, odešlete `/start` v soukromém chatu s [@Xbitra_bot](https://t.me/Xbitra_bot). Ve své místní kopii repozitáře zadejte token do souboru `.env.local` a spusťte:

```sh
node --env-file=.env.local scripts/telegram-chat-id.mjs
```

Ve výstupu vyberte své soukromé konto. Volitelně můžete za příkaz přidat své osobní uživatelské jméno v Telegramu pro filtr výsledků.

Po ověření doručení nastavte ve statickém buildu `VITE_APPLICATION_ENDPOINT` na veřejnou HTTPS adresu funkce a znovu publikujte `dist/`.
