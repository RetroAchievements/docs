---
title: Recomps & Decomps
description: Guidelines and integration recommendations for adding RetroAchievements casual mode support to game recompilations, decompilations, and unofficial ports.
---

# Recomps & Decomps

Developers of game recompilations, decompilations, and unofficial ports are welcome to integrate with existing RetroAchievements sets in **casual mode** with no approval process required.

[[toc]]

## Requirements

If you are adding RetroAchievements support to a recompilation or decompilation, please follow these requirements:

- **Casual mode only**: Do not submit hardcore unlocks or leaderboard entries (leaderboards are hardcore-only). If you are using `rcheevos`, note that `rc_client` enables hardcore **by default**. You must call `rc_client_set_hardcore_enabled(client, 0)` immediately after `rc_client_create(...)` and never call it with `1`.
- **Use existing sets as-is**: Connect to the existing RetroAchievements set for the original game. Recompilations and decompilations are not eligible for separate standalone sets for the time being.
- **Send a clear, unique User-Agent header**: Identify your project on every API call using the format below.

## User-Agent Requirements

Send a stable, unique `User-Agent` header in the following format:

```
ClientName/1.0.0 (OSName) optional_key/value
```

[Our User-Agent parser](https://github.com/RetroAchievements/RAWeb/blob/master/app/Platform/Services/UserAgentService.php) expects three segments:

- **Client name and version (required):** Separated by a single `/`.
  - Do **not** include a `/` inside the client name itself. For example, `Org/Project 1.0.0` is parsed as client `Org` with `Project` dropped, which causes projects under the same organization to collide. Use a hyphen instead (such as `Org-Project/1.0.0`).
  - Versions should be numeric and incrementing, with an optional `v` prefix and optional trailing metadata (such as `-g<commit>`).
- **Operating system (optional, recommended):** Enclosed in parentheses, such as `(Windows 11)` or `(Linux)`.
  - Reserve parentheses for OS information only. Do not place commit hashes, build flags, or URLs inside `(...)`, as they will be parsed as the operating system.
- **Extensions (optional):** Space-separated `key/value` tokens after the OS segment, such as `git/c8b0695`. If you use `rcheevos`, you can also append the clause returned by `rc_client_get_user_agent_clause(...)` to include the `rcheevos` version.

### Valid vs. Invalid Examples

| User-Agent | Parsed `client` | Parsed `os` | Valid? | Notes |
| :--------- | :-------------- | :---------- | :----- | :---- |
| `Shipwright/9.3.1 (Windows 11)` | `Shipwright` | `Windows 11` | Yes | Standard format |
| `HarbourMasters-Shipwright/9.3.1 (Windows 11) git/c8b0695` | `HarbourMasters-Shipwright` | `Windows 11` | Yes | Org prefix + trailing `git` extension |
| `HarbourMasters-Shipwright/9.3.1-gc8b0695 (Linux)` | `HarbourMasters-Shipwright` | `Linux` | Yes | Commit hash in version metadata |
| `MyOrg/MyPort 1.0.0 (c8b0695)` | `MyOrg` | `c8b0695` | No | `/` drops `MyPort`; commit hash is parsed as OS |
| `curl/8.7.1` or `RetroArch/1.20.0` | `curl` / `RetroArch` | — | No | Generic HTTP library or impersonated client |

::: tip Consistency
Send the exact same `User-Agent` header on all API requests (`login`, `startsession`, `ping`, `awardachievement`, etc.), as player sessions are grouped by User-Agent.
:::

### Registering Your User-Agent

Casual mode integrations do not require approval, but connecting to our API with an unrecognized `User-Agent` will always show an **"Unknown Emulator"** warning achievement.

When your `User-Agent` string is ready, send an on-site DM to [RAdmin](https://retroachievements.org/user/RAdmin) with:

- Your `User-Agent` string (including the exact `client` name segment).
- Optionally, a link to your project repository or integration pull request.

RAdmin will add an entry for your `User-Agent` in the database to clear the "Unknown Emulator" warning.

## Recommended Integration & UX

- **Use `rcheevos` (`rc_client`)**: We strongly recommend integrating via [rcheevos](https://github.com/RetroAchievements/rcheevos). `rc_client` handles authentication tokens, session heartbeats, rich presence, validation hashes, badge/unlock requests, and multiset support out of the box.
- **Authentication**: Log in once using `rc_client_begin_login_with_password`, then persist only the `username` and returned login `token` to authenticate future sessions with `rc_client_begin_login_with_token`. Never store the user's password.
- **Memory mapping (`read_memory`)**: RetroAchievements sets evaluate conditions against original console RAM addresses via the `read_memory` callback passed to `rc_client_create(...)`.
  - **Recompilations** typically maintain a contiguous emulated guest RAM buffer that can be exposed directly to `read_memory`.
  - **Decompilations** store game state in native host structs and should translate guest RAM address reads in `read_memory` to the corresponding native variables/fields. Do not hardcode achievement conditions or re-implement achievement trigger logic locally, as this is a violation of our ToS and this approach will not hold up as RetroAchievements achievement sets frequently change.
- **Game identification**: Identify the game using the RA hash (`rc_hash`) of the user's original ROM, either directly with `rc_client_begin_identify_and_load_game`, or by computing and persisting the MD5 RA hash during asset extraction and passing it to `rc_client_begin_load_game`. Never hardcode a RetroAchievements game ID, as hashing is required for multiset/subset resolution and compatibility checks.
- **UI & UX guidance**: Refer to the [`rc_client` integration guide](https://github.com/RetroAchievements/rcheevos/wiki/rc_client-integration) for recommended UX patterns (login flows, notifications, progress/challenge indicators, and achievement lists). For concrete reference implementations, DuckStation, PPSSPP, and PCSX2 are widely considered the gold standards for RetroAchievements UI and UX.
- **Bug reports and tickets**: Achievement developers cannot troubleshoot issues specific to a recompilation or decompilation. Please direct players to report port-specific achievement issues to your project's own issue tracker rather than opening tickets on RetroAchievements.

## Integration Guardrails

- Do **not** store the user's RetroAchievements password. Store only the login token.
- Do **not** leave an HTTP client's default header (such as `curl/...` or `libcurl/...`).
- Do **not** hardcode RetroAchievements game IDs or re-implement achievement trigger logic locally instead of evaluating the server's set via `rcheevos`.
- Do **not** direct players to open tickets on the RetroAchievements website for port-specific bugs.

## Hardcore Mode

::: info Policy Status
Hardcore mode is not currently supported for recompilations or decompilations. Our policy on hardcore support for these projects is still evolving and has no ETA. We may support hardcore mode for select recompilations or decompilations one day. It is equally possible we may never support hardcore mode for recompilations and decompilations. At the time of this writing, the majority of our playerbase uses casual mode, so we anticipate casual-only integrations will cover the majority of users wanting to use RetroAchievements with recompilations or decompilations.
:::

If you would like to prepare speculatively for future hardcore support, review our [Hardcore Compliance Requirements](/general/hardcore-compliance-requirements).

If you have any questions or run into issues during integration, feel free to send an on-site DM to [RAdmin](https://retroachievements.org/user/RAdmin).
