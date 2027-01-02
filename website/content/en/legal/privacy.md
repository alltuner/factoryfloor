---
title: Privacy Policy
date: 2027-01-02
translationKey: privacy
---

## The short version

By default, Factory Floor sends crash reports and basic usage data. You can turn both off in Settings. Your code and project contents are not sent on purpose.

## The application

Factory Floor is a native macOS application that runs on your computer. It does not:

- Send your code, project contents, or terminal output to our servers on purpose
- Require an account or registration

Your project list (names, directories, workstreams) is stored on your machine, in the app's preferences. Git worktrees are stored in `~/.factoryfloor/worktrees/`.

To look for new versions, the app downloads the list of releases from factory-floor.com.

## Crash reporting

Factory Floor uses [Sentry](https://sentry.io/) to collect crash reports. This helps us find and fix stability problems, especially in the embedded terminal engine.

Crash reporting is on by default, and the app does not ask you first. To turn it off, open Settings, go to Advanced, turn off "Crash reports", and restart the app.

**What is sent:**

- Crash stack traces and error messages
- App hangs (main thread blocked for more than 5 seconds)
- App version and build type (release or development)
- macOS version, hardware details, language and region, and time zone
- A random identifier that Sentry's software creates for the installation
- Session data: when the app starts and stops, and whether it crashed
- Recent events before a problem, which may include the app becoming active or inactive, network changes, and the addresses of requests the app itself makes (such as the update check)
- Failed requests the app itself makes, when a server answers with an error

Error messages and stack traces are sent as they are. They can contain file paths or project names, and a file path can contain your user name.

The app does not attach screenshots, and does not record keystrokes or clipboard contents. It does not add your name or email address to reports. Sentry's servers receive your IP address, as with any web request.

Crash data goes to Sentry's EU region. You can read [Sentry's privacy policy](https://sentry.io/privacy/).

## Usage data

Release builds of Factory Floor send usage data to an [Umami](https://umami.is/) server that we host, at meta.factory-floor.com.

It is on by default, and the app does not ask you first. To turn it off, open Settings, go to Advanced, and turn off "Usage analytics".

**When it is sent:**

- When the app starts
- When you create or archive a workstream
- When you open a terminal, browser, or editor tab
- When you turn Tmux Mode on or off

**What is sent:**

- The name of the event, including the type of tab or the new Tmux Mode value
- An installation ID: a random identifier created the first time the app sends usage data, and kept in the app's preferences. It is not linked to your name or to an account. It is the same in every event, so we can tell that events come from the same installation
- App version, macOS version, and processor architecture
- Language and region
- Screen resolution

No project names or file contents are sent. The server receives your IP address, as with any web request.

## Third-party services

Factory Floor integrates with tools you install and configure yourself:

- **Claude Code** (Anthropic) - when using the Coding Agent, your code and conversation context are sent to Anthropic's API. This is a direct connection between your machine and Anthropic, subject to [Anthropic's privacy policy](https://www.anthropic.com/privacy). Factory Floor does not intercept, store, or relay this data.
- **GitHub CLI** - subject to [GitHub's privacy policy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Ghostty** - the embedded terminal engine runs locally with no network activity

Factory Floor does not act as an intermediary for these services. Your API keys and credentials are managed by each tool directly.

## This website

The Factory Floor website (factory-floor.com) uses [Umami](https://umami.is/) for privacy-friendly analytics. Umami does not use cookies, does not collect personal data, and complies with GDPR, CCPA, and PECR. All data is aggregated and anonymous.

No other tracking scripts, advertising networks, or third-party analytics are used on this website.

## Contact

For privacy-related questions, contact [David Poblador i Garcia](https://davidpoblador.com).
