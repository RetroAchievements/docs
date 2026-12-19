---
title: Hardcore Compliance Requirements
description: Requirements for emulators to achieve hardcore compliance with RetroAchievements, plus the process for submitting an emulator for hardcore verification.
---

# Hardcore Compliance Requirements

This page outlines the comprehensive requirements that emulators must meet to be considered hardcore-compliant with RetroAchievements. These requirements ensure fair play, proper functionality, and consistent experience across all platforms. Hardcore-compliant emulators are approved for the competitive hardcore-mode leaderboard. They are also listed on our [Downloads page](https://retroachievements.org/downloads), providing a steady and stable stream of free traffic.

You do not need approval to integrate RetroAchievements in casual mode. When your emulator meets the requirements below and is ready for review, follow [Submitting for Hardcore Verification](#submitting-for-hardcore-verification).

[[toc]]

## A. RetroAchievements Features

RetroAchievements features must work as intended:

- **UI visibility**: User must be able to conveniently access the list of achievements within the emulator.
- **Achievements**: Triggers must evaluate correctly. Measured and Trigger flags must work properly. Both must be visible in the achievement list as well as displayed during gameplay when appropriate conditions are met.
- **Rich Presence and Leaderboards**: Must function correctly.
- **Offline queueing**: Unlocks created while offline must be securely cached and sync to RetroAchievements when connectivity returns.
- **Save state hit storage**: Hit counts should be stored in save states. While not strictly required, this is highly recommended as it's important for debugging complex achievement logic and ensures proper functionality in casual mode. Without this, players may experience issues and developers will have difficulty troubleshooting.
- **Toolkit support**: If you ship a Windows version of the emulator, please investigate adding [RAIntegration DLL](https://github.com/RetroAchievements/RAIntegration) support. This is not required, but if it isn't included, a subtle info blurb will be present on our Downloads page, and players will get a very loud warning when trying to open tickets.
- **Save file compatibility**: Save files (memory cards, SRAM, EEPROM, battery saves, etc.) should use standard formats compatible with other emulators of the same system. This is highly recommended as it benefits both users (who can switch emulators without losing progress) and developers (who can validate manual unlock requests by loading saves in emulators with RAIntegration support).

## B. Hardcore Rules Enforcement

The following rules must be enforced in Hardcore mode:

- **Cheats are disabled** in hardcore, including:
  - Built-in cheat engines
  - Mountable cheat devices (GameShark, Game Genie, etc.)
  - External cheat files not used for minor QoL improvements (widescreen hacks, etc.)
- **Rewind is disabled** in hardcore.
- **Slowdown and frame advance are disabled** in hardcore.
- **Loading save states is ALWAYS blocked** in hardcore.
- **Rich Presence and Leaderboards cannot be disabled** in hardcore. Disabling leaderboard popups is okay to support for either mode.
- If the emulator supports a **"resume/quick resume" feature**, the resumed session must drop to Casual mode.
- **Mode switching**: Switching from casual mode to hardcore mode is not allowed mid-session. **This action must result in a full reset of the game.** Switching from hardcore mode to casual mode is allowed mid-session.
- Users should be allowed to create save states while in hardcore for debugging purposes, but those states cannot be loadable when hardcore mode is enabled.
- Memory editors, debuggers, and/or scripting/TAS/recorded input playback are strictly prohibited.

## C. Identity and Integrity of the Client

The emulator must use its own unique, stable user agent with the following format:

```
EmulatorName/v1.0.0 (OSName 10.0) core_name/v0.5.0
```

Our user agent format has three segments:

- A. **Required.** The emulator name and version. Versions must be numeric and incrementing, with the exception of an optional "v" prefix. Do not include a `/` inside the emulator name itself (use a hyphen instead if needed), as `/` separates the client name from its version.
- B. Optional. The operating system name and version. Reserve parentheses `(...)` for OS information only (not commit hashes or other metadata).
- C. Optional, but **strongly advised if the emulator supports multiple cores.** The core name and version. Versions should ideally be numeric or follow semver conventions.

Send the exact same user agent header on all Connect API requests in a session.

These are examples of valid user agents:

```
RetroArch/1.20.0 (Android 13.0) genesis_plus_gx_libretro_android/v1.7.4_8ea39ee
PPSSPP/v1.19.3
PCSX/v2.5.103 (Microsoft Windows 10+)
RALibRetro/1.8.1 (WindowsNT 10.0) fbneo_libretro/v1.0.0.03__e90b821
```

Emulators discovered to have previously identified as another client (eg: due to inheriting a default user agent from a forked codebase), this must be disclosed when applying for compliance. 

## D. Eligibility Timeline

The emulator, as well as new forks of an emulator must have been publicly available for at least 6 months before it will be considered for hardcore compliance approval. This period begins from the emulator's first public release (not private/closed betas) and allows time to establish a track record of stability, community trust, and adherence to these requirements.

## E. Defaults and UX

- When users log in to their RetroAchievements accounts, **enabling hardcore by default is recommended**, but not required. If casual mode is the default, enabling hardcore must be one click/tap away and clearly indicated.
- **Hardcore state must be visibly indicated** in the UI during play. This is normally done when the player starts a game - they can see a brief informational message saying what mode they're in.

## F. Transparency and Legality

The following transparency and legal requirements must be met:

- **Monetization disclosure**: If there is any monetization/commercialization involved in the emulator, you must publish a features matrix (free vs paid) with exact limits (e.g., cloud-save quotas). Paid features must not undermine hardcore rules.
- **Licenses & notices**: Publish a page (or otherwise have accessible) a listing of every shipped FOSS core, its license, and any relevant upstream links.
  - Non-commercial licenses may not be shipped if there is any commercialization without written permission from rightsholders.
  - GPL/LGPL/MPL/etc. obligations must be satisfied for any distributed binaries.
- **Privacy policy**: Publish a privacy policy that is easy to find and includes:
  - Data retention periods.
  - Server locations/countries.
  - How the emulator satisfies GDPR compliance if any retained telemetry is in place.

## G. Auto-fail Criteria

Any one of these will lead to an **automatic rejection** of the emulator for hardcore verification:

- Loading save states in hardcore mode.
- Allowing rewind/slo-mo/frame advance in hardcore mode.
- Allowing gameplay-altering cheats in hardcore mode.
- The ability to switch to hardcore mode without a reset of the game.
- Identifying the emulator to the server with a non-unique user agent.
- Undisclosed history of the emulator identifying itself to RetroAchievements using another emulator's user agent.
- Shipping non-commercial cores while any commercialization or in-app purchases exists without written permission from the necessary rightsholders.
- Privacy policy with placeholders/contradictions (e.g., missing data warehouse location, "no third parties" while using social logins/analytics).

## H. Banned Emulators

The following emulators are permanently banned from hardcore verification on RetroAchievements. Tickets from these emulators will be closed, and players found to be using these emulators in hardcore mode will be untracked.

- **Afterplay.** Temporarily shipped a cheat tool accessible to hardcore players, violating Section B. After a 6-month hardcore verification suspension, the emulator was modified by its developer to bypass the suspension, violating Section C and triggering auto-fail criteria under Section G.

## Submitting for Hardcore Verification

### Casual Mode Does Not Require Approval

Any emulator can integrate RetroAchievements in **casual mode** without prior approval. You do not need to wait for verification before shipping casual mode support.

While a client is unverified, our server treats its `User-Agent` as an unknown client. If a player enables hardcore mode, they will see an "Unknown Emulator" warning achievement popup appear, and our server will automatically downgrade any hardcore unlock requests to casual mode. To avoid confusing players, hide or disable hardcore mode in public releases until your emulator or client is approved.

Client registration is optional for casual mode. If you want us to recognize your emulator instead of treating its `User-Agent` as unknown, send an on-site message to [RAdmin](https://retroachievements.org/messages/create?to=RAdmin) with your `User-Agent` string and a link to your project. We can add your `User-Agent` as a casual-only client.

::: info Recompilations, Decompilations, and Unofficial Ports
Hardcore mode is not currently supported for game recompilations, decompilations, or unofficial ports. See the [Recomps & Decomps](/general/recomps-and-decomps) page for casual mode integration guidelines.
:::

### Before You Apply

Confirm all of the following before requesting hardcore verification:

- Your emulator, or any new fork of an emulator, has been publicly available for at least 6 months from its first public release. See [Section D](#d-eligibility-timeline). Private and closed betas do not count and are not considered for this requirement.
- Your integration satisfies every requirement in Sections A through F, and none of the auto-fail criteria in [Section G](#g-auto-fail-criteria) apply.
- Your client sends a unique, stable `User-Agent` in the format described in [Section C](#c-identity-and-integrity-of-the-client) on every Connect API request.
- If your client is a libretro frontend, you check `rc_libretro_is_system_allowed`, block or disable hardcore when disallowed core settings from `rc_libretro_get_disallowed_settings` or `rc_libretro_get_disallowed_settings_for_system` are active, and include the core name and version in your `User-Agent`.

### How to Submit

Send an on-site direct message to [RAdmin](https://retroachievements.org/messages/create?to=RAdmin) on the RetroAchievements website. Do not submit verification requests by opening GitHub issues on `rcheevos`, `RAWeb`, or `docs`, and do not submit them in Discord channels.

### What to Include

In your message, include links to your website, code repository if it's open source, and a public download URL. If the emulator is paid, explain how reviewers can access a test build. Also include a date or link confirming at least 6 months of public availability, plus the console(s) and core(s) supported for achievements.

Include your exact `User-Agent` string, the minimum hardcore-compliant version, and any prior `User-Agent` history required by [Section C](#c-identity-and-integrity-of-the-client). Where applicable under [Section F](#f-transparency-and-legality), include links to your privacy policy, FOSS core licenses, and monetization disclosure.

Keep your message concise. Every request is read by human volunteers. Walls of AI-generated text waste everyone's time. If we receive an overly-verbose AI-generated message, we may ask you to rewrite the message in your own words before we're willing to read it. Translation tools are fine.

### What Happens Next

Our team will test your emulator against Sections A through G and follow up in your RAdmin message thread. Once approved, RAdmin registers your `User-Agent` with the minimum compliant version and lists your emulator on the [Downloads page](https://retroachievements.org/downloads). If a later release introduces a hardcore compliance bug, let RAdmin know so the minimum version can be updated once a fix ships.

::: warning Important
Meeting these requirements is essential for an emulator to be listed as hardcore-compliant on RetroAchievements. We reserve the right to periodically re-evaluate compliant emulators for continued compliance. Failure to maintain compliance may result in removal from the approved emulators list and our Downloads page.
:::
