# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't declare Tor as a dependency** for the `tor-startos` import — it would turn an optional outbound path into an install requirement.
- **`config.yaml` holds only daemon settings.** Rebuild `registry-hostname` from the live address set, never append, so a removed address leaves the list; and don't model name, icon, description or administrators there — the daemon's own store owns them.
- **Pin the image to `v<registry version>`, never `:master`**, which moves with every merge.
