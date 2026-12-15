# WHDR Fork Changelog (`6whdr9/ox_inventory`)

This repository is a **WHDR-maintained fork** of [`overextended/ox_inventory`](https://github.com/overextended/ox_inventory), customized for **WHDR ecosystem UI synchronization** and **FiveM Enhanced (Lua 5.5) compatibility**.

> Original project, credits, and license remain untouched in [`LICENSE`](./LICENSE) and [`NOTICE.md`](./NOTICE.md).

---

## What Changed vs Upstream (`overextended/ox_inventory` @ `v2.48.3`)

### 1. WHDR UI Theme & Live StateBag Sync
- **`client.lua`**
  - Added `sendWhdrTheme()` helper syncing `LocalPlayer.state.whdrUiTheme` and client KVP (`whdr_ui_theme`, `whdr_ui_accent`) into NUI on `uiLoaded`.
  - Added `AddStateBagChangeHandler('whdrUiTheme', ...)` for live runtime theme & accent switching from `whdr_*` scripts.
- **`web/src/theme/whdrTheme.ts` & `web/src/theme/whdrTheme.css`**
  - Added 10 theme presets (`dark`, `glass`, `midnight`, `slate`, `light`, `nord`, `ocean`, `emerald`, `crimson`, `cyber`) via `data-theme`.
  - Added 5 accent presets (`#3b82f6`, `#10b981`, `#f59e0b`, `#ef4444`, `#8b5cf6`) with `--primary` / `--primary-soft` CSS variables and `localStorage` fallback.
- **`web/src/App.tsx`, `web/src/main.tsx`, `web/src/index.scss`, `web/src/components/utils/WeightBar.tsx`**
  - Integrated `setWhdrTheme` NUI message listener, browser preview dev theme bar (`isEnvBrowser()`), and themed UI/weight bar styling.

### 2. Upstream Sync Status
- Rebased cleanly onto `overextended/ox_inventory` **`v2.48.3`** (includes upstream Lua 5.5 bridge compatibility fix `#1987` for `qbx`/`ox` servers).
