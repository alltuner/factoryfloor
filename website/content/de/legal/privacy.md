---
title: Datenschutzerklärung
date: 2027-01-02
translationKey: privacy
---

## Kurzfassung

Standardmäßig sendet Factory Floor Absturzberichte und grundlegende Nutzungsdaten. Beides kannst du in den Einstellungen abschalten. Dein Code und deine Projektinhalte werden nicht absichtlich gesendet.

## Die Anwendung

Factory Floor ist eine native macOS-Anwendung, die auf deinem Computer läuft. Sie:

- Sendet weder deinen Code, Projektinhalte noch Terminal-Ausgaben absichtlich an unsere Server
- Erfordert kein Konto oder Registrierung

Deine Projektliste (Namen, Verzeichnisse, Workstreams) wird auf deinem Rechner in den Einstellungen der App gespeichert. Git-Worktrees werden in `~/.factoryfloor/worktrees/` gespeichert.

Um nach neuen Versionen zu suchen, lädt die App die Liste der Releases von factory-floor.com herunter.

## Absturzberichte

Factory Floor verwendet [Sentry](https://sentry.io/) zum Sammeln von Absturzberichten. Dies hilft uns, Stabilitätsprobleme zu finden und zu beheben, insbesondere in der integrierten Terminal-Engine.

Absturzberichte sind standardmäßig aktiviert, und die App fragt dich vorher nicht. Zum Abschalten öffne die Einstellungen, gehe zu „Erweitert“, schalte „Absturzberichte“ aus und starte die App neu.

**Was gesendet wird:**

- Absturz-Stacktraces und Fehlermeldungen
- App-Hänger (Hauptthread länger als 5 Sekunden blockiert)
- App-Version und Build-Typ (Release oder Entwicklung)
- macOS-Version, Hardware-Angaben, Sprache und Region sowie Zeitzone
- Eine zufällige Kennung, die die Sentry-Software für die Installation erzeugt
- Sitzungsdaten: wann die App startet und endet und ob sie abgestürzt ist
- Letzte Ereignisse vor einem Problem, zum Beispiel dass die App aktiv oder inaktiv wird, Netzwerkänderungen und die Adressen von Anfragen, die die App selbst stellt (etwa die Update-Prüfung)
- Fehlgeschlagene Anfragen der App selbst, wenn ein Server mit einem Fehler antwortet

Fehlermeldungen und Stacktraces werden unverändert gesendet. Sie können Dateipfade oder Projektnamen enthalten, und ein Dateipfad kann deinen Benutzernamen enthalten.

Die App hängt keine Screenshots an und zeichnet weder Tastatureingaben noch Inhalte der Zwischenablage auf. Sie fügt den Berichten weder deinen Namen noch deine E-Mail-Adresse hinzu. Die Server von Sentry erhalten deine IP-Adresse, wie bei jeder Web-Anfrage.

Absturzdaten gehen an die EU-Region von Sentry. Du kannst [Sentrys Datenschutzerklärung](https://sentry.io/privacy/) einsehen.

## Nutzungsdaten

Release-Versionen von Factory Floor senden Nutzungsdaten an einen [Umami](https://umami.is/)-Server, den wir selbst betreiben, unter meta.factory-floor.com.

Das ist standardmäßig aktiviert, und die App fragt dich vorher nicht. Zum Abschalten öffne die Einstellungen, gehe zu „Erweitert“ und schalte „Nutzungsanalyse“ aus.

**Wann gesendet wird:**

- Wenn die App startet
- Wenn du einen Workstream erstellst oder archivierst
- Wenn du einen Terminal-, Browser- oder Editor-Tab öffnest
- Wenn du den Tmux-Modus ein- oder ausschaltest

**Was gesendet wird:**

- Der Name des Ereignisses, einschließlich der Art des Tabs oder des neuen Werts des Tmux-Modus
- Eine Installations-ID: eine zufällige Kennung, die beim ersten Senden von Nutzungsdaten erzeugt und in den Einstellungen der App gespeichert wird. Sie ist weder mit deinem Namen noch mit einem Konto verknüpft. Sie ist in jedem Ereignis dieselbe, sodass wir erkennen können, dass Ereignisse von derselben Installation stammen
- App-Version, macOS-Version und Prozessorarchitektur
- Sprache und Region
- Bildschirmauflösung

Es werden keine Projektnamen oder Dateiinhalte gesendet. Der Server erhält deine IP-Adresse, wie bei jeder Web-Anfrage.

## Drittanbieterdienste

Factory Floor integriert sich mit Tools, die du selbst installierst und konfigurierst:

- **Claude Code** (Anthropic) — bei Nutzung des Coding-Agents werden dein Code und Gesprächskontext an Anthropics API gesendet. Dies ist eine direkte Verbindung zwischen deinem Rechner und Anthropic, die [Anthropics Datenschutzerklärung](https://www.anthropic.com/privacy) unterliegt. Factory Floor fängt diese Daten weder ab, speichert sie noch leitet sie weiter.
- **GitHub CLI** — unterliegt [GitHubs Datenschutzerklärung](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Ghostty** — die integrierte Terminal-Engine läuft lokal ohne Netzwerkaktivität

Factory Floor agiert nicht als Vermittler für diese Dienste. Deine API-Schlüssel und Zugangsdaten werden von jedem Tool direkt verwaltet.

## Diese Website

Die Factory-Floor-Website (factory-floor.com) verwendet [Umami](https://umami.is/) für datenschutzfreundliche Analyse. Umami verwendet keine Cookies, sammelt keine personenbezogenen Daten und entspricht DSGVO, CCPA und PECR. Alle Daten sind aggregiert und anonym.

Keine weiteren Tracking-Skripte, Werbenetzwerke oder Drittanbieter-Analysen werden auf dieser Website verwendet.

## Kontakt

Für datenschutzbezogene Fragen kontaktiere [David Poblador i Garcia](https://davidpoblador.com).
