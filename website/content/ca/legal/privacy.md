---
title: Política de privacitat
date: 2027-01-02
translationKey: privacy
---

## La versió curta

Per defecte, Factory Floor envia informes d'error i dades bàsiques d'ús. Pots desactivar totes dues coses a la configuració. El teu codi i el contingut dels teus projectes no s'envien de manera intencionada.

## L'aplicació

Factory Floor és una aplicació nativa de macOS que s'executa al teu ordinador. No:

- Envia de manera intencionada el teu codi, contingut de projectes ni sortida de terminal als nostres servidors
- Requereix cap compte ni registre

La teva llista de projectes (noms, directoris, fluxos de treball) s'emmagatzema al teu ordinador, a les preferències de l'aplicació. Els worktrees de Git s'emmagatzemen a `~/.factoryfloor/worktrees/`.

Per buscar versions noves, l'aplicació baixa la llista de versions de factory-floor.com.

## Informes d'error

Factory Floor utilitza [Sentry](https://sentry.io/) per recollir informes d'error. Això ens ajuda a trobar i corregir problemes d'estabilitat, especialment en el motor de terminal integrat.

Els informes d'error estan activats per defecte, i l'aplicació no t'ho pregunta abans. Per desactivar-los, obre la configuració, ves a «Avançat», desactiva «Informes d'errors» i reinicia l'aplicació.

**Què s'envia:**

- Traces de pila d'errors i missatges d'error
- Bloquejos de l'aplicació (fil principal bloquejat més de 5 segons)
- Versió de l'aplicació i tipus de compilació (producció o desenvolupament)
- Versió de macOS, detalls del maquinari, idioma i regió, i zona horària
- Un identificador aleatori que el programari de Sentry crea per a la instal·lació
- Dades de sessió: quan l'aplicació s'inicia i s'atura, i si ha fallat
- Esdeveniments recents anteriors a un problema, que poden incloure quan l'aplicació passa a ser activa o inactiva, canvis de xarxa i les adreces de les peticions que fa la mateixa aplicació (com ara la comprovació d'actualitzacions)
- Peticions fallides de la mateixa aplicació, quan un servidor respon amb un error

Els missatges d'error i les traces de pila s'envien tal com són. Poden contenir rutes de fitxers o noms de projectes, i una ruta de fitxer pot contenir el teu nom d'usuari.

L'aplicació no adjunta captures de pantalla, i no registra les pulsacions de tecles ni el contingut del porta-retalls. No afegeix el teu nom ni la teva adreça de correu electrònic als informes. Els servidors de Sentry reben la teva adreça IP, com en qualsevol petició web.

Les dades d'error van a la regió de la UE de Sentry. Pots consultar la [política de privacitat de Sentry](https://sentry.io/privacy/).

## Dades d'ús

Les versions publicades de Factory Floor envien dades d'ús a un servidor [Umami](https://umami.is/) que allotgem nosaltres, a meta.factory-floor.com.

Està activat per defecte, i l'aplicació no t'ho pregunta abans. Per desactivar-ho, obre la configuració, ves a «Avançat» i desactiva «Analítiques d'ús».

**Quan s'envien:**

- Quan l'aplicació s'inicia
- Quan crees o arxives un flux de treball
- Quan obres una pestanya de terminal, navegador o editor
- Quan actives o desactives el mode Tmux

**Què s'envia:**

- El nom de l'esdeveniment, incloent-hi el tipus de pestanya o el nou valor del mode Tmux
- Un identificador d'instal·lació: un identificador aleatori que es crea la primera vegada que l'aplicació envia dades d'ús i es desa a les preferències de l'aplicació. No està vinculat al teu nom ni a cap compte. És el mateix en tots els esdeveniments, de manera que podem saber que provenen de la mateixa instal·lació
- Versió de l'aplicació, versió de macOS i arquitectura del processador
- Idioma i regió
- Resolució de pantalla

No s'envien noms de projectes ni contingut de fitxers. El servidor rep la teva adreça IP, com en qualsevol petició web.

## Serveis de tercers

Factory Floor s'integra amb eines que tu instal·les i configures:

- **Claude Code** (Anthropic) - quan utilitzes l'agent de codi, el teu codi i el context de la conversa s'envien a l'API d'Anthropic. Es tracta d'una connexió directa entre el teu ordinador i Anthropic, subjecta a la [política de privacitat d'Anthropic](https://www.anthropic.com/privacy). Factory Floor no intercepta, emmagatzema ni retransmet aquestes dades.
- **GitHub CLI** - subjecte a la [política de privacitat de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Ghostty** - el motor de terminal integrat s'executa localment sense activitat de xarxa

Factory Floor no actua com a intermediari per a aquests serveis. Les teves claus d'API i credencials les gestiona cada eina directament.

## Aquest lloc web

El lloc web de Factory Floor (factory-floor.com) utilitza [Umami](https://umami.is/) per a analítiques respectuoses amb la privacitat. Umami no utilitza galetes, no recull dades personals i compleix el RGPD, CCPA i PECR. Totes les dades són agregades i anònimes.

No s'utilitzen altres scripts de seguiment, xarxes publicitàries ni analítiques de tercers en aquest lloc web.

## Contacte

Per a preguntes relacionades amb la privacitat, contacta amb [David Poblador i Garcia](https://davidpoblador.com).
