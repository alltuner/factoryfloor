---
title: Integritetspolicy
date: 2027-01-02
translationKey: privacy
---

## Kortversionen

Som standard skickar Factory Floor kraschrapporter och grundläggande användningsdata. Du kan stänga av båda i inställningarna. Din kod och dina projekts innehåll skickas inte avsiktligt.

## Applikationen

Factory Floor är en inbyggd macOS-applikation som körs på din dator. Den:

- Skickar inte avsiktligt din kod, projektinnehåll eller terminalutdata till våra servrar
- Kräver inget konto eller registrering

Din projektlista (namn, kataloger, arbetsflöden) lagras på din dator, i appens inställningar. Git-worktrees lagras i `~/.factoryfloor/worktrees/`.

För att leta efter nya versioner hämtar appen listan över utgåvor från factory-floor.com.

## Kraschrapportering

Factory Floor använder [Sentry](https://sentry.io/) för att samla in kraschrapporter. Detta hjälper oss att hitta och åtgärda stabilitetsproblem, särskilt i den inbyggda terminalmotorn.

Kraschrapportering är på som standard, och appen frågar dig inte först. Stäng av den genom att öppna inställningarna, gå till ”Avancerat”, stänga av ”Kraschrapporter” och starta om appen.

**Vad som skickas:**

- Kraschstackspår och felmeddelanden
- Appfrysningar (huvudtråden blockerad i mer än 5 sekunder)
- Appversion och byggtyp (produktion eller utveckling)
- macOS-version, hårdvaruuppgifter, språk och region samt tidszon
- En slumpmässig identifierare som Sentrys programvara skapar för installationen
- Sessionsdata: när appen startar och avslutas, och om den kraschade
- Senaste händelser före ett problem, vilket kan omfatta att appen blir aktiv eller inaktiv, nätverksändringar och adresserna till förfrågningar som appen själv gör (till exempel uppdateringskontrollen)
- Misslyckade förfrågningar från appen själv, när en server svarar med ett fel

Felmeddelanden och stackspår skickas som de är. De kan innehålla filsökvägar eller projektnamn, och en filsökväg kan innehålla ditt användarnamn.

Appen bifogar inga skärmdumpar och registrerar inte tangenttryckningar eller urklippsinnehåll. Den lägger inte till ditt namn eller din e-postadress i rapporterna. Sentrys servrar tar emot din IP-adress, som vid alla webbförfrågningar.

Kraschdata skickas till Sentrys EU-region. Du kan läsa [Sentrys integritetspolicy](https://sentry.io/privacy/).

## Användningsdata

Släppta versioner av Factory Floor skickar användningsdata till en [Umami](https://umami.is/)-server som vi själva driver, på meta.factory-floor.com.

Det är på som standard, och appen frågar dig inte först. Stäng av det genom att öppna inställningarna, gå till ”Avancerat” och stänga av ”Användningsanalys”.

**När det skickas:**

- När appen startar
- När du skapar eller arkiverar ett arbetsflöde
- När du öppnar en terminal-, webbläsar- eller redigerarflik
- När du slår på eller av Tmux-läget

**Vad som skickas:**

- Händelsens namn, inklusive typen av flik eller det nya värdet för Tmux-läget
- Ett installations-ID: en slumpmässig identifierare som skapas första gången appen skickar användningsdata och sparas i appens inställningar. Den är inte kopplad till ditt namn eller något konto. Den är densamma i alla händelser, så att vi kan se att händelserna kommer från samma installation
- Appversion, macOS-version och processorarkitektur
- Språk och region
- Skärmupplösning

Inga projektnamn eller filinnehåll skickas. Servern tar emot din IP-adress, som vid alla webbförfrågningar.

## Tredjepartstjänster

Factory Floor integrerar med verktyg som du själv installerar och konfigurerar:

- **Claude Code** (Anthropic) - när du använder kodningsagenten skickas din kod och konversationskontext till Anthropics API. Det är en direkt anslutning mellan din dator och Anthropic, som omfattas av [Anthropics integritetspolicy](https://www.anthropic.com/privacy). Factory Floor fångar inte upp, lagrar eller vidarebefordrar dessa data.
- **GitHub CLI** - omfattas av [GitHubs integritetspolicy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Ghostty** - den inbyggda terminalmotorn körs lokalt utan nätverksaktivitet

Factory Floor agerar inte som mellanhand för dessa tjänster. Dina API-nycklar och inloggningsuppgifter hanteras av varje verktyg direkt.

## Denna webbplats

Factory Floors webbplats (factory-floor.com) använder [Umami](https://umami.is/) för integritetsvänlig analys. Umami använder inga cookies, samlar inte in personuppgifter och uppfyller GDPR, CCPA och PECR. All data är aggregerad och anonym.

Inga andra spårningsskript, annonsnätverk eller tredjepartsanalys används på denna webbplats.

## Kontakt

För integritetsfrågor, kontakta [David Poblador i Garcia](https://davidpoblador.com).
