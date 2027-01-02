---
title: Política de privacidad
date: 2027-01-02
translationKey: privacy
---

## La versión corta

Por defecto, Factory Floor envía informes de error y datos básicos de uso. Puedes desactivar ambas cosas en los ajustes. Tu código y el contenido de tus proyectos no se envían de forma intencionada.

## La aplicación

Factory Floor es una aplicación nativa de macOS que se ejecuta en tu ordenador. No:

- Envía de forma intencionada tu código, contenido de proyectos ni salida de terminal a nuestros servidores
- Requiere ninguna cuenta ni registro

Tu lista de proyectos (nombres, directorios, flujos de trabajo) se almacena en tu ordenador, en las preferencias de la aplicación. Los worktrees de Git se almacenan en `~/.factoryfloor/worktrees/`.

Para buscar versiones nuevas, la aplicación descarga la lista de versiones de factory-floor.com.

## Informes de error

Factory Floor utiliza [Sentry](https://sentry.io/) para recoger informes de error. Esto nos ayuda a encontrar y corregir problemas de estabilidad, especialmente en el motor de terminal integrado.

Los informes de error están activados por defecto, y la aplicación no te pregunta antes. Para desactivarlos, abre los ajustes, ve a «Avanzado», desactiva «Informes de errores» y reinicia la aplicación.

**Qué se envía:**

- Trazas de pila de errores y mensajes de error
- Bloqueos de la aplicación (hilo principal bloqueado más de 5 segundos)
- Versión de la aplicación y tipo de compilación (producción o desarrollo)
- Versión de macOS, detalles del hardware, idioma y región, y zona horaria
- Un identificador aleatorio que el software de Sentry crea para la instalación
- Datos de sesión: cuándo la aplicación se inicia y se detiene, y si ha fallado
- Eventos recientes anteriores a un problema, que pueden incluir que la aplicación pase a estar activa o inactiva, cambios de red y las direcciones de las peticiones que hace la propia aplicación (como la comprobación de actualizaciones)
- Peticiones fallidas de la propia aplicación, cuando un servidor responde con un error

Los mensajes de error y las trazas de pila se envían tal como son. Pueden contener rutas de archivos o nombres de proyectos, y una ruta de archivo puede contener tu nombre de usuario.

La aplicación no adjunta capturas de pantalla, y no registra las pulsaciones de teclas ni el contenido del portapapeles. No añade tu nombre ni tu correo electrónico a los informes. Los servidores de Sentry reciben tu dirección IP, como en cualquier petición web.

Los datos de error van a la región de la UE de Sentry. Puedes consultar la [política de privacidad de Sentry](https://sentry.io/privacy/).

## Datos de uso

Las versiones publicadas de Factory Floor envían datos de uso a un servidor [Umami](https://umami.is/) que alojamos nosotros, en meta.factory-floor.com.

Está activado por defecto, y la aplicación no te pregunta antes. Para desactivarlo, abre los ajustes, ve a «Avanzado» y desactiva «Analíticas de uso».

**Cuándo se envían:**

- Cuando la aplicación se inicia
- Cuando creas o archivas un flujo de trabajo
- Cuando abres una pestaña de terminal, navegador o editor
- Cuando activas o desactivas el modo Tmux

**Qué se envía:**

- El nombre del evento, incluido el tipo de pestaña o el nuevo valor del modo Tmux
- Un identificador de instalación: un identificador aleatorio que se crea la primera vez que la aplicación envía datos de uso y se guarda en las preferencias de la aplicación. No está vinculado a tu nombre ni a ninguna cuenta. Es el mismo en todos los eventos, de modo que podemos saber que proceden de la misma instalación
- Versión de la aplicación, versión de macOS y arquitectura del procesador
- Idioma y región
- Resolución de pantalla

No se envían nombres de proyectos ni contenido de archivos. El servidor recibe tu dirección IP, como en cualquier petición web.

## Servicios de terceros

Factory Floor se integra con herramientas que tú instalas y configuras:

- **Claude Code** (Anthropic) - al usar el agente de código, tu código y el contexto de la conversación se envían a la API de Anthropic. Es una conexión directa entre tu ordenador y Anthropic, sujeta a la [política de privacidad de Anthropic](https://www.anthropic.com/privacy). Factory Floor no intercepta, almacena ni retransmite estos datos.
- **GitHub CLI** - sujeto a la [política de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Ghostty** - el motor de terminal integrado se ejecuta localmente sin actividad de red

Factory Floor no actúa como intermediario para estos servicios. Tus claves de API y credenciales las gestiona cada herramienta directamente.

## Este sitio web

El sitio web de Factory Floor (factory-floor.com) utiliza [Umami](https://umami.is/) para analíticas respetuosas con la privacidad. Umami no utiliza cookies, no recoge datos personales y cumple con el RGPD, CCPA y PECR. Todos los datos son agregados y anónimos.

No se utilizan otros scripts de seguimiento, redes publicitarias ni analíticas de terceros en este sitio web.

## Contacto

Para preguntas relacionadas con la privacidad, contacta con [David Poblador i Garcia](https://davidpoblador.com).
