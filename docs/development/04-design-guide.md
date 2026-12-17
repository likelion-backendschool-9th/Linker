# Linker Design Guide

> Question this document answers: **Which colors, type sizes, spacing, shapes and component looks does Linker use, and how are they written in CSS?**
> Structure and code rules are in [03 Frontend Blueprint](03-frontend-blueprint.md); this document only covers how things look. Token values live in code at `frontend/apps/web/styles/tokens/` (`color.css`, `typography.css`, `layout.css`). If this document and the token files disagree, fix them together in the same change.
>
> `MUST` and `NEVER` are followed without exception. `RECOMMENDED` needs judgment.

> **Path conventions:** frontend code paths such as `apps/web/` are relative to `frontend/`; explicit `frontend/` paths are relative to the repository root.

## 0. Rules at a glance

1. **Visual authority (conflict order):** **① the page’s Figma frame** → **② `styles/tokens/`** (if Figma differs, update the token first, then use it) → **③ this guide’s recipes**. **NEVER** invent tablet/desktop layout variants that are not in Figma. The old Mobbin-based look is **retired** as an authority (see ch. 6).
2. **MUST** style with CSS Modules (`*.module.css` next to the component) and read every color, size, space and radius through `var(--token)`. **NEVER** write a hex color, a font size or a radius as a raw value in a component.
3. **MUST NOT** add a new color, font size or radius in a component. Add the token first (token file + this guide), then use it.
4. **App screens = mobile column only.** Design and implement for **360–600px**. Below 600px the column is full width; **above 600px** the app column is **`max-width: var(--content-max-width)` (600px), centered**, with `--color-canvas-outside` (dark) showing outside it. **NEVER** add a separate tablet/desktop app layout. Ops / admin (pages 25–27) is a separate, desktop-only tool with its own shell (ch. 3-1, 6-6) — it has no mobile layout, keeps `--color-canvas`, and sits outside this rule entirely.
5. Header and bottom tab bar live **inside the same 600px column** as the page (not full-bleed across a wide browser).
6. Source order when token roles conflict: **text color and type** (ch. 2) over **palette** (ch. 1) over **everything else** (ch. 3–5). Text on a white surface uses the `--color-text-*` tokens only.
7. Default to no shadows. Use a shadow only when the page's Figma frame specifies one, and record it as a page-specific token (ch. 4).
8. Never signal state by color alone. Pair color with text, an icon or a border (WCAG 1.4.1).
9. No hover-only UI. Input/textarea font **≥ 16px** (iOS zoom). Prefer `100dvh` and `viewportFit: cover`.
10. **Scrollbars stay visually hidden; scroll itself stays enabled** (ch. 3-5). **NEVER** block scrolling with a global `overflow: hidden` on `html`/`body`. Nested horizontal + vertical UIs (e.g. kanban) must keep swipe axes independent in iOS/Android WebView.
11. **Icons = Solar Icons first** (`@solar-icons/static` / `@solar-icons/react`). **MUST** use Solar Icons for UI glyphs. **NEVER** treat Lucide (`lucide-react`) or another set as the preferred default.

## 1. Color

Tokens in `tokens/color.css`. Surface is white (`--color-canvas`) unless noted; contrast is measured against it.

### 1-1. Surface, brand, border

| Token | Value | Use |
| --- | --- | --- |
| `--color-primary` | `#141414` | Primary CTA fill, footer band, focus ring |
| `--color-auth-start-github` | `#121212` | Page 01 GitHub button (Figma 109:1932) |
| `--color-on-primary` | `#ffffff` | Text and icons on `--color-primary` (18.4:1) |
| `--color-accent` | `#0066ff` | Popular/new badges, savings emphasis. **NEVER** a CTA fill |
| `--color-gnb-current` | `#2563eb` | Active bottom GNB label/icon on the `#f5f5f5` pill (4.74:1) |
| `--color-gnb-idle` | `#878a92` | Inactive bottom GNB label/icon (Figma 1083:280; 3.17:1 on the `#f5f5f5` pill — below AA for 14px text; accepted because every tab keeps an icon + SemiBold label, and the active tab's `--color-gnb-current` carries the real affordance, not color alone) |
| `--color-gnb-inactive` | `#b2b7c3` | Page 21 radio/check borders and muted text (the bottom GNB's former inactive color) |
| `--color-canvas` | `#ffffff` | Page and card background |
| `--color-canvas-outside` | `#0c0c0c` | `body` background outside the 600px app column on wide browsers (Figma 472:415); AdminShell overrides back to `--color-canvas` |
| `--color-canvas-soft` | `#f3f3f3` | Nav pill, featured card, accordion row, toggle track, soft pill |
| `--color-skeleton-from` / `--color-skeleton-mid` | `#edeff2` / `--color-canvas` | Skeleton bones and avatars (Figma 수정본 `N-스켈레톤`): flat light gray with a narrow white band sweeping across while loading (gradient stops 40/50/60%, so the bone reads as `#edeff2`); also the shared `Skeleton` placeholders |
| `--color-skeleton-team` | `#e5e7eb` | Pages 11 and 14 skeleton bones, one step darker as drawn (Figma 1176:7868, 1176:8249) |
| `--color-field` | `#f0f0f0` | Input fill |
| `--color-header-bg` | `rgb(255 255 255 / 0.8)` | Sticky header / open search panel frosted fill, with `--blur-chrome` (`--blur-header-open` when the panel is down) |
| `--color-gnb-bg` | `#f5f5f5` | Bottom GNB pill fill, with `--blur-chrome` and `--shadow-gnb` (0 4px 4px, 20% black); also the 2px rim of the chat unread chip (Figma 1083:280) |
| `--color-hairline-soft` | `#f0f0f0` | 1px outline of cards on white |
| `--color-hairline` | `#e0e0e0` | Outline buttons and interactive control borders |
| `--color-scrim` | `rgb(20 20 20 / 0.5)` | Behind bottom sheets, dialogs, drawers |
| `--color-canvas-cool` | `#f3f4f6` | Page 07 compact link fill |
| `--color-hairline-cool` | `#e5e7eb` | Page 07 issue rows and selected-team card |
| `--color-hairline-faint` | `#f5f5f5` | Page 07 sheet option divider |
| `--color-selection` | `#2563eb` | Page 07 sheet selected radio |
| `--color-focus-ring-input` | `#2563eb` | Page 32 focused email/password input border (Figma 364:2013) |
| `--color-scrim-team-picker` | `rgb(25 31 40 / 0.32)` | Page 07 sheet scrim (Figma `#191f28` 32%), with `--blur-scrim`. Other overlays keep `--color-scrim` |
| `--color-radio-surface` / `--color-radio-border` | `#f6f7fb` / `#eaeaea` | Page 07 sheet radio fill and unselected outline |
| `--color-sheet-cta` / `--color-on-sheet-cta` | `#121212` / `#f8f9f6` | Page 07 sheet CTA fill and label; page 10 join CTA reuses the fill with `--color-on-primary` label |
| `--color-chip-format-bg` | `rgb(37 99 235 / 0.1)` | Page 19 recruit card format chip (온라인/오프라인/하이브리드), fixed regardless of the value |
| `--color-chip-goal-bg` | `rgb(35 193 4 / 0.15)` | Page 19 recruit card goal chip (공모전/해커톤/출시/학습), fixed regardless of the value |
| `--color-cta-bottom` / `--color-on-cta-bottom` · `--color-cta-bottom-disabled` / `--color-on-cta-bottom-disabled` | `#2563eb` / `#ffffff` · `--color-canvas-cool` / `--color-text-unselected` (`#f3f4f6` / `#b0b8c1`) | Shared page bottom CTA (the fixed button at a screen's foot — **not** CTAs inside sheets): active once the form's required inputs are filled, gray with a gray label until then — the same gray pair as the disabled submits on 02, 05, 08 and 31. First used on page 20; reuse for other bottom CTAs. The disabled pair is low contrast on purpose (WCAG exempts inactive controls) |
| `--color-cta-danger` / `--color-on-cta-danger` | `#ed0004` / `#ffffff` | Page 21 "지원 취소 하기" bottom CTA (Figma 1095:391): white label 4.6:1 |
| `--color-role-remove` | `#ed0004` | Page 20 role row delete icon (Solar forbidden-circle-linear, Figma 1085:316): 4.6:1 on white |
| `--color-cta-cool` | `#2563eb` | Cool blue fill (21 author markers, chat send, etc.). Page bottom CTAs (20, 21, 22) use the shared `--color-cta-bottom*` pair instead. On-white text uses `--color-on-primary` |
| `--color-chip-fork-bg` | `rgb(230 46 0 / 0.1)` | Page 22 fork chip fill; label `--color-status-overdue` |
| `--color-text-disabled-cool` | `#b2b7c3` | Page 22 already-posted repo name and idle check icon (Figma text/`disabled-button`) |
| `--color-tab-divider` | `#ebebeb` | Page 19 inactive tab underline and the scroll-revealed search panel's bottom border (Figma) |
| `--color-fab-bg` | `#2e2e2e` | Page 19 write-recruit-post FAB fill (Figma); page 24 write FAB reuses |
| `--color-feed-card` | `#f0f0f0` | Page 24 post card shell fill (Figma 1176:15146) |
| `--color-feed-follow` / `--color-on-feed-follow` | `#dedede` / `#374151` | Page 24 "팔로우" chip on the card shell and its label, 7.6:1 (Figma 1176:15153) |
| `--color-job-status-off` | `#b2b7c3` | Page 24 card "구직 안 함" (1.8:1 on the `#f0f0f0` shell — below AA; accepted as the owner's choice because it is supplementary text and the state is also spelled out, never color alone) |
| `--color-reaction-liked` | `#ff3040` | Liked heart fill (Figma feed/detail) |
| `--color-icon-ink` | `#3c3c3c` | Page 24 reaction icon stroke (Figma 92:231) |
| `--color-share-team` | `#2563eb` | Page 24 share drawer "팀" mark after a team room name (Figma 800:1370, 5.17:1 on white) |
| `--color-search-panel-bg` | `#f7f7f7` | Page 19 scroll-revealed search panel background, area B (Figma) |
| `--color-tab-indicator` / `--color-hairline-tab` | `#121212` / `#ebebeb` | Team tabs of 11–15 and 09 (Figma 11): current tab 2px underline / other tabs 1px underline |
| `--color-chart-grid` | `#e5e7eb` | Page 11 trend chart dashed day lines |
| `--color-fab` | `#2e2e2e` | Page 11 team chat shortcut fill |
| `--color-fab-border` | `#383838` | Shared FAB stroke for page 11 team-chat and page 19 write-recruit |
| `--color-board-column` / `--color-board-card-border` | `#f5f5f5` / `#ecedf2` | Page 14 column fill / card outline (Figma 200:1028) |
| `--color-board-control` / `--color-board-control-active` / `--color-board-menu-border` | `#f2f2f2` / `#2563eb` / `#e4e4e4` | Page 14 "필터"·"최신순" buttons and menus; blue while a menu is open or a value is set (white text 5.17:1) |
| `--color-board-label-blue` / `--color-board-label-purple` | `#ebf7ff` / `#f4ebff` | Page 14 card labels, alternating (Figma uses fixed fills, not the GitHub label color) |
| `--color-photo-count-bg` / `--color-photo-count` | `rgb(255 255 255 / 0.7)` / `#121212` | Page 23 "1/5" pill over the photo (Figma 286:269) |
| `--color-post-author-divider` / `--color-github-mark` | `#eaeaea` / `#121212` | Page 23 author row bottom line / repo card GitHub mark (Figma 287:329, 287:401) |
| `--color-comment-placeholder` | `#aab0ba` | Page 23 comment input placeholder (Figma 287:318); low contrast, see 1-3 |

`--color-field` and `--color-hairline-soft` share a value but keep separate tokens because they play different roles. Same for `--color-primary` / `--color-text-*`.

### 1-2. Text

| Token | Value | Use | Type level (ch. 2) |
| --- | --- | --- | --- |
| `--color-text-heading` | `#171717` | Page and section headers | Page title, section title |
| `--color-text-title` | `#262626` | Card, post, item titles | Card title |
| `--color-text-body` | `#404040` | Body text, entered values | Body |
| `--color-text-secondary` | `#525252` | Helper text needed to understand the content | Caption |
| `--color-text-placeholder` | `#737373` | Hint before input (white surface only) | Body |
| `--color-text-meta` | `#737373` | Time, view count, source. **NEVER** for required guidance | Meta |
| `--color-text-subtle-on-tint` | `#666666` | Placeholder and meta on `--color-canvas-soft` or `--color-field` | Body / Meta |
| `--color-text-inverse` | `#ffffff` | Text on `--color-primary` surfaces | any |
| `--color-text-inverse-secondary` | `#adadad` | Footer links, fine print on `--color-primary` (8.2:1) | Caption / Meta |
| `--color-status-error` | `#b91c1c` | Input error, failed action; also delete, leave, other irreversible actions | Caption or larger |
| `--color-status-success` | `#15803d` | Saved, registered, verified | Caption or larger |
| `--color-status-warning` | `#92400e` | Loss or expiry warning before it happens | Caption or larger |
| `--color-board-status-blue` … `-yellow` | GitHub Projects Status option enum colors (BLUE/GRAY/GREEN/ORANGE/PINK/PURPLE/RED/YELLOW) | Issue status chips/dots/columns on 07·11–15. SoT is `board_status_mappings.color` via API `statusColor`. **NEVER** color alone — always pair with the status name | Dot / chip accent |
| `--color-text-black` | `#000000` | Page 07 section labels | Body |
| `--color-text-sheet-title` | `#111827` | Page 07 sheet title, selected option | Card title / Caption |
| `--color-text-slate` | `#4b5563` | Page 07 issue title, due date, compact link | Caption |
| `--color-text-muted-cool` | `#98a3b4` | Page 07 issue meta. Low contrast, see §1-3 | Micro |
| `--color-text-unselected` | `#b0b8c1` | Page 07 unselected sheet option. Low contrast, see §1-3 | Caption |
| `--color-settings-choice-unselected` | `#98a3b4` | Page 06 settings job-status sheet option, reference screenshot | Caption |
| `--color-settings-block-handle` | `#98a3b4` | Page 06 blocked-user handle, reference screenshot | Meta |
| `--color-status-overdue` | `#e62e00` | Overdue due date on the issue rows of 07 and 11: the date alone in this color, no "마감 지남" text (07 decision). Low contrast, see §1-3 | Caption |
| `--color-text-placeholder-search` | `#a3a3a8` | Page 19 scroll-revealed search input placeholder. Low contrast, see §1-3 | Caption |
| `--color-text-title-cool` | `#111827` | Page 11 section titles, current team tab, search text | Card title / Caption |
| `--color-text-placeholder-cool` | `#a3a3a8` | Page 11 search and page 32 email/password placeholders on `#f3f4f6`. Low contrast, see §1-3 | Body |
| `--color-progress-done` / `-active` / `-blocked` | `#158000` / `#007be6` / `#e62e00` | Page 11 status card counts and trend lines, always with the status word. `-active`, `-blocked` low contrast, see §1-3 | Caption |

How the palette's text names map here (the palette's own text colors are **not** tokens):

| Palette name | Becomes |
| --- | --- |
| Ink `#141414` (text) | `--color-text-heading` / `-title` / `-body` by role |
| Soft Ink `#262626` | `--color-text-title` |
| Muted `#707070` | `--color-text-meta` (white) or `--color-text-subtle-on-tint` (tint) |
| Faint `#adadad` | `--color-text-inverse-secondary` (dark surface only) |

### 1-3. Contrast rules (WCAG 2.2 AA, 4.5:1 for text)

Measured ratios, so nobody has to recompute:

| Text | Surface | Ratio | Verdict |
| --- | --- | --- | --- |
| `#737373` placeholder/meta | white | 4.74 | pass |
| `#737373` | `#f0f0f0` field / `#f3f3f3` soft | 4.16 / 4.27 | **fail** → use `--color-text-subtle-on-tint` |
| `#666666` subtle-on-tint | `#f0f0f0` / `#f3f3f3` | 5.04 / 5.17 | pass |
| `#adadad` (palette "Faint") | white | 2.24 | **fail** → never on a light surface |
| `#adadad` inverse-secondary | `#141414` | 8.21 | pass |
| `#0066ff` accent text | white / `#f3f3f3` | 4.83 / 4.36 | accent text only on white |
| `#2563eb` GNB current text | `#f5f5f5` | 4.74 | pass; use `--color-gnb-current` for the active tab |
| `#878a92` GNB inactive text | `#f5f5f5` | 3.17 | **fail** for 14px text by itself — accepted only because every tab always shows an icon + label, never color alone |
| `#ffffff` on accent badge | `#0066ff` | 4.83 | pass |
| `#4b5563` slate | white / `#f3f4f6` | 7.56 / 6.87 | pass |
| `#6b7280` profile work stat | white | 4.83 | pass; page 04 work card counts (Figma uses `#98a3b4`, but page 04 has no decision to keep it) |
| `#ffffff` on profile work pin | `#2563eb` | 5.17 | pass |
| `#e62e00` overdue | white | 4.42 | **below 4.5**, Figma value kept (team decision, page 07) |
| `#98a3b4` muted-cool | white | 2.55 | **below 4.5**, Figma value kept (team decision, page 07) |
| `#b0b8c1` unselected | white | 2.01 | **below 4.5**, Figma value kept (team decision, page 07) |
| `#a3a3a8` search placeholder | white | 2.52 | **below 4.5**, Figma value kept (team decision, page 19 — a placeholder, not required reading content) |
| `#98a3b4` muted-cool (team tabs) | white | 2.55 | **below 4.5**, Figma 11 value kept (page 11 "Figma first" decision; team tabs also show on B's 09, B review pending) |
| `#a3a3a8` placeholder-cool | `#f3f4f6` | 2.48 | **below 4.5**, Figma value kept (page 11) |
| `#158000` progress-done | white | 5.29 | pass |
| `#007be6` progress-active | white | 4.37 | **below 4.5**, Figma value kept (page 11) |
| `#e62e00` progress-blocked | white | 4.42 | **below 4.5**, Figma value kept (page 11) |
| `#98a3b4` muted-cool (14 count, repo, date, unchecked menu rows) | white / `#f5f5f5` / `#f2f2f2` / `#f3f4f6` | 2.55 / 2.34 / 2.28 / 2.32 | **below 4.5**, Figma 14 value kept (page 14 "Figma first") |
| `#98a3b4` muted-cool (23 @login, written date, comment date) | white | 2.55 | **below 4.5**, Figma 23 value kept (page 23 "Figma first") |
| `#aab0ba` comment placeholder | `#f3f4f6` | 2.0 | **below 4.5**, Figma 23 value kept (a placeholder, not required reading content) |

- **MUST** re-check contrast when text sits on any surface other than white and add a token if no existing one passes.
- Text lighter than `--color-text-meta` is **NEVER** used on a light surface. Exception: the page 07, 11, 14 and 23 Figma values marked above; do not reuse them elsewhere without the same team decision.
- Global `::placeholder` already uses `--color-text-subtle-on-tint` (darker is safe on white and on tint).

## 2. Typography

Font: Pretendard Variable (loaded in `app/layout.tsx`), token `--font-sans`. **App screens use one type scale (mobile sizes only)** — do not bump title sizes on wide browsers.

| Role | Size | Weight | Line height | Tokens |
| --- | --- | --- | --- | --- |
| Page title | 24px | 700 | 1.3 | `--font-size-page-title`, `--font-weight-bold`, `--line-height-page-title` |
| Section title | 20px | 600 | 1.4 | `--font-size-section-title`, `--font-weight-semibold`, `--line-height-title` |
| Card / group title | 18px | 600 | 1.4 | `--font-size-card-title`, `--font-weight-semibold`, `--line-height-title` |
| Body | 16px | 400 | 1.6 | `--font-size-body`, `--font-weight-regular`, `--line-height-body` |
| Medium | 16px | 500 | 1.6 | `--font-weight-medium` with the body, caption, or meta size |
| Caption (helper text) | 14px | 400 | 1.5 | `--font-size-caption`, `--line-height-caption` |
| Legal document body (page 03) | 14px | 500 | 1.3 | `--font-size-legal`, `--line-height-legal` |
| Meta (time, views) | 13px | 400 | 1.5 | `--font-size-meta`, `--line-height-caption` |
| Micro (page 07 issue meta) | 12px | 500 | 22px | `--font-size-micro`, `--font-weight-medium`, `--line-height-compact` |
| Caption, recruit card description (page 19) | 14px | 400 | 20px | `--font-size-caption`, `--font-weight-regular`, `--line-height-card-desc` |

- Medium (500) is Pretendard Medium for a clause title and its body (page 03) and for offer names, tabs, chips, and status labels (page 33). Other body copy stays 400.
- Buttons and inputs: 16px; button weight 600, input value weight 400. Inputs smaller than 16px make iOS zoom in.
- Error and notice messages: 14px at minimum, never the 13px meta size.
- Hierarchy comes from size, weight and spacing together, not from small gray differences alone.
- If Figma specifies a different size, update the token + this table in the same change.
- Placeholders never replace a visible label (blueprint §6-3).
- Heading elements are chosen for the document outline (blueprint ch. 6), then sized with these roles; the size does not decide `h1`–`h6`.

## 3. Spacing and layout

Tokens in `tokens/layout.css`. 8px base unit, 4px half-step.

| Token | Value | Typical use |
| --- | --- | --- |
| `--space-xxs` | 4px | Icon-to-text gap |
| `--space-xs` | 8px | Tight groups |
| `--space-sm` | 12px | Input vertical padding, gap between stacked rows |
| `--space-md` | 16px | Page side gutter, button horizontal padding, input horizontal padding |
| `--space-lg` | 24px | Card padding, gap between groups |
| `--space-xl` | 32px | Gap between form blocks |
| `--space-xxl` | 48px | Large gap inside a section |
| `--space-auth-start-section` / `--space-auth-start-inset` | 23px / 100px | Page 01 section gap and vertical inset (Figma 109:1932) |
| `--space-auth-start-policy` / `--space-auth-start-github-icon` | 14px / 10px | Page 01 legal rows and GitHub mark inset (Figma 109:1932) |
| `--space-section` | 48px | Gap between page sections |
| `--space-section-lg` | 80px | Gap between major blocks |
| `--auth-wordmark-width` / `--auth-wordmark-height` | 185px / 64px | Page 01 Linker wordmark |
| `--icon-size-auth-start-github` | 23px | Page 01 GitHub mark size (Figma 109:1932) |
| `--recruiter-login-wordmark-width` | 191px | Page 32 Linker wordmark (Figma 364:2013) |
| `--space-recruiter-login-top` / `--space-recruiter-login-gap` | 102px / 15px | Page 32 content top and vertical gaps (Figma 364:2013) |
| `--space-recruiter-login-brand` / `--space-recruiter-login-inline` | 9px / 15px | Page 32 logo-to-tagline gap and input inset (Figma 364:2013) |
| `--recruiter-login-field-height` / `--recruiter-login-submit-height` | 52px / 53px | Page 32 inputs and login button (Figma 364:2013) |
| `--space-profile-identity` | 10px | Page 04 profile avatar/info and name/meta gaps (Figma 301:572) |
| `--space-profile-block` | 20px | Page 04 profile header-to-feed gap (Figma 301:572) |
| `--space-row-inline` | 5px | Page 07 row side padding, title to meta (Figma, off the grid) |
| `--space-row-block` | 10px | Page 07 row vertical padding, meta gap (Figma) |
| `--space-list-action` | 15px | Page 07 list to the action below it (Figma) |
| `--space-group` | 20px | Page 07 selected team to its issues (Figma) |
| `--space-block` | 28px | Page 07 my issues to the team tabs (Figma) |
| `--space-sheet-block` | 15px | Page 07 sheet top and bottom padding (Figma) |
| `--space-sheet-action` | 30px | Page 07 sheet list to its CTA (Figma) |
| `--space-icon-text-compact` | 2px | Page 07 compact link, text to icon (Figma) |
| `--space-card-row` | 22px | Page 19 recruit card: gap between the info and meta blocks (Figma) |
| `--space-card-info` | 25px | Page 19 recruit card: chip/deadline row to title/description gap (Figma) |
| `--space-card-meta` | 13px | Page 19 recruit card: role chips row to "자세히 보기" gap (Figma) |
| `--space-chip-block` | 3px | Page 11 filter chip and page 19 role-count / search-panel filter chip vertical padding (Figma) |
| `--space-detail-block` | 14px | Page 19 recruit card "자세히 보기" detail panel top/bottom padding (Figma) |

### 3-1. App column (non-admin)

- **Supported width:** 360–600px for layout QA. Figma frames are the visual source; implement the frame, then verify at 360 and 600.
- **`< 600px`:** column = 100% of the viewport (minus nothing except gutters inside the column).
- **`≥ 600px`:** column = `--content-max-width` (**600px**), horizontally centered. Outside the column: `--color-canvas-outside` (dark `body`, Figma 472:415) only — **NEVER** stretch page content, header, or GNB to the full desktop width.
- **Page gutter** `--page-gutter`: **16px** inside the app column (match Figma; do not grow gutter just because the browser is wide).
- **Admin (25–27):** a separate, desktop-only tool with no mobile layout — own shell, two columns, aside `--admin-aside-width` (blueprint §6-6).

### 3-2. Safe areas and chrome clearance

The product ships as a Next.js web app inside a React Native WebView (`apps/mobile`). Design for a native-like mobile-first column; fixed chrome must not fight scroll.

Apply on app screens (WebView and mobile Safari):

| Layer | Rule |
| --- | --- |
| Top safe zone | `env(safe-area-inset-top)` on the sticky header / status area so content clears the notch |
| Bottom home indicator | `env(safe-area-inset-bottom)` on chat/composer bars, sheets, and toasts. The bottom GNB pill sits `max(26px, inset + 8px)` above the screen edge (`--space-gnb-bottom`, Figma 254:2124), so the gap and the indicator never add up |
| Header clearance | Main content top padding accounts for `--header-height` + top safe inset when the header is sticky |
| Tab / composer clearance | Main content (and toasts) sit above `--tab-bar-height` (or the composer height) + bottom safe inset |
| Sheets | Cap height with `--sheet-max-height`; respect top/bottom safe insets so grabber and actions stay tappable |
| Viewport height | Prefer `100dvh` over `100vh` so layout does not jump when the mobile browser chrome shows/hides |
| Viewport metadata | Root `export const viewport` in App Router: `width: 'device-width'`, `initialScale: 1`, `viewportFit: 'cover'` (see `apps/web/app/layout.tsx`). Do not fight an existing root export with a conflicting page-level viewport |

**NEVER** let fixed chrome cover primary actions or message input without compensating padding. Sticky header and bottom tabs **MUST** leave a clear scrollable content band; content that exceeds the band remains reachable by scroll (ch. 3-5).

### 3-3. Touch targets (WCAG 2.2 AA)

| Control | Minimum hit size | Visual size |
| --- | --- | --- |
| `--border-width-recruiter-login-focus` | 2px | Page 32 focused email/password border (Figma 364:2013) |
| Primary CTA, text buttons, list rows, bottom tabs, form controls | `--touch-target-min` (**44px**); buttons/inputs often `--control-height` (48px) | Per Figma |
| Dense header / toolbar **icon clusters** (bell, more, search, close in a tight group) | `--touch-target-icon` (**24px**) hit area | **Exactly Figma** (e.g. 24px icon). **NEVER** enlarge the visible icon box to 44px — that blows up gaps |
| Segmented controls | At least 44px high per option | Per Figma |

- Hit area may use transparent padding around a smaller glyph.
- Icon-cluster spacing follows **Figma gaps**; overlapping hit areas are allowed when needed to keep that spacing.
- Long-press-only actions **MUST** also have a visible control (e.g. “더보기”).

### 3-4. Other frame tokens

- **Whitespace groups content.** Separate sections with `--space-section`, not divider lines. Cards keep `--space-lg` padding so content stays off the edge.
- **Frame sizes:** `--header-height` 54px (stack header, Figma 364:1884 — every stack frame: white 90% `--color-header-stack-bg` + `--blur-chrome`, lucide arrow-left in a 24px box 12px from the edge, title at 64px in 18px semibold `--color-text-title-cool` via `--space-header-back-title` 28px, right inset `--space-header-stack-end` 6px); `--header-height-tab` 56px (tab screens' logo header, its own Figma pass pending); `--header-height-admin` 56px; `--search-input-height` 52px (mobile search field in the open panel, focus border `--color-focus-ring-search` — the one input that does **not** use the global `--color-focus-ring`); `--badge-dot-size` 6px; `--chip-size` 18px (GNB unread chip, Figma 455:350: `--color-gnb-current` fill, 1px `--color-canvas-soft` rim, `--font-size-micro` 12px regular white numeral at `--letter-spacing-tight`; grows into a pill past 2 digits); `--size-gnb-avatar` 27px (GNB 프로필 tab avatar, Figma 455:347) with `--space-tab-avatar-gap` 5px to its label; `--tab-bar-height` (content/toast clearance, plus safe-area separately); `--content-max-width` **600px**; `--sheet-max-width` 600px (same as the app column); `--form-max-width` 600px; `--sheet-max-height` 85dvh; `--dialog-max-width` 400px; `--admin-aside-width` 400px; `--icon-size` 24px; `--icon-size-sm` 16px; `--icon-size-lg` 26px (bottom GNB tab icon); `--icon-stroke-width` 2 (Solar Icons; overrides the linear style's own thinner 1.5 default to match Figma `strokeWeight` — the bottom GNB scopes this back to 1.5 locally, its own Figma value); `--space-tab-icon-gap` 6px (GNB icon↔label); `--tab-bar-gap-4` / `--tab-bar-gap-5` 36px / 20px (gap between GNB tabs below 600px, guest vs. signed-in with profile); `--tab-bar-padding-wide` 80px (GNB side padding at/above 600px, replacing the fixed gap with `space-between`); `--control-height-compact` 37px (page 07 link, hit area stays 44px); `--control-height-sheet` 53px; `--avatar-size-team` 50px; `--radio-size` 20px; `--radio-dot-size` 12.5px; `--separator-dot-size` 2px; `--blur-scrim` 6px (page 07 sheet); `--control-height-choice` 40px (page 07 sheet option row, below the 44px minimum: Figma value, front-end owner's decision); `--icon-size-add` 20px (page 07 add-issue icon, hit area stays 44px); `--icon-size-team-entry` 20px (page 07 team-card › / ∨ icon, Figma 5×12 with a 1.5px line, hit area stays 44px); `--control-height-chip` 30px (page 19 filter chip); `--tabs-row-height` 48px (page 19 segmented tabs row); `--recruit-search-panel-height` 119px (page 19 area B open height); `--fab-size` 40px (page 11 team-chat shortcut and page 19 write-recruit FAB; hit area stays 44px via `--touch-target-min`, see §3-3); `--detail-label-width` 80px (page 19 recruit card "자세히 보기" detail panel label column, Figma).
- **Page 04 profile:** both variants use a 60px avatar and 56px project tabs; the other-member profile identity row is 306px wide (Figma 301:572), while the self-profile row spans the 343px content width and includes a settings link (Figma 116:427). Both use 20px gaps between profile blocks, a cool-gray (`--color-canvas-cool`) work area and chips, and work cards with an 8px radius and the frame's subtle shadow (`--shadow-profile-work-card`, blur 10). Layout per Figma 116:427: identity row `--space-profile-top` 15px under the header; name 16px medium `--color-text-title-cool` with the status badge `--space-profile-badge` 6px after it (12px medium `--color-cta-cool` on its 10% tint, `--space-profile-badge-block` 2px / 4px padding, `--radius-profile-badge` 2px); follow line 8px below, 14px medium `--color-text-slate`, label to count `--space-profile-count` 2px; Solar settings icon 24px in `--color-profile-settings`, 4px in from the right; bio 14px medium `--color-text-slate`; tech chips 28px, 14px regular `--color-text-slate`; my "GitHub" button `--control-height-profile-github` 42px, `--color-github-mark` fill with a 1px `--color-hairline-cool` rim; project tabs under a `--border-width-profile-tabs` 2px `--color-canvas-cool` line, count over label 2px apart, both 14px medium (current `--color-text-slate` / `--color-text-title-cool`, other `--color-text-disabled-cool`); the gray feed runs to the screen bottom with cards `--space-profile-work` 15px under the tabs and 15px apart; work card per Figma 1179:17044 (page `디자인 (수정본)`): `--space-xs` 8px padding with `--space-profile-work-card` 10px at the bottom and between the cover, the text and the counts; cover 148:96, `--radius-profile-work-cover` 6px on `--color-profile-work-cover`; a pinned post shows "대표" on the cover (12px semibold white on `--color-profile-work-pin`, `--size-profile-work-pin-h` 20px high, `--space-profile-work-pin` 6px from the corner and as side padding, `--radius-xxs`); title 14px semibold `--color-text-title-cool`, one line; summary (the post excerpt) 12px regular `--color-text-slate` on `--line-height-profile-work-summary` 18px, at most two lines ending in "…", wrapping at word boundaries (`word-break: keep-all`); like/comment counts 12px `--color-profile-work-stat` after 12px Solar heart-bold / chat-round-linear icons (`--icon-size-profile-work-stat`, `--space-profile-work-stat-icon` 3px to the count, 8px between the pairs). Text sits `--space-profile-work-text` 2px in from the cover edge. Cards in a row share the tallest height and the counts sit at the bottom. The title link stretches over the card, so the whole card opens the post and the focus ring wraps the card. Team cards (진행 프로젝트) use the same frame, cover and title, and stop at the title. Someone else's profile (Figma 301:572): "GitHub" 42px on `--color-profile-github-quiet` with 16px medium `--color-text-title-cool`; "팔로우/팔로잉" 42px `--color-sheet-cta` with 16px semibold white and `--radius-profile-follow` 5px; chat FAB `--fab-size` 40px `--color-fab` with a 1px `--color-fab-border` rim and `--shadow-fab`, white Solar chat-round-add 24px, `--page-gutter` from the right and `--space-profile-fab-bottom` 24px (or the safe area) from the bottom.
- **Page 09 team settings (Figma 368:387; owner view 368:1563 keeps the same sizes and only adds member chevrons, the red repo remove and 팀 삭제):** "팀원 프로필" `--space-team-settings-top` 20px under the tabs with its "N/6명" count 16px medium `--color-text-disabled-cool`; member rows show the role line (12px) and, `--space-team-member-name` 3px below, the name 14px medium `--color-text-slate`; invite buttons `--space-team-invite` 11px apart and 11px above the hints; the gray band sits `--space-team-settings-band` 30px under the hints and "GitHub 저장소" (16px medium) `--space-team-repos-top` 22px under the band; repo rows are 29px (19px remove control + 5px padding). Sections use only the page gutter (16px). Owner member chevrons (24px) sit on the row's right edge, centered on the 40px avatar. "팀 삭제" (owner, `--control-height-team-delete` 45px, opaque `--color-team-delete-fill`) and "팀 나가기" (others) are pinned in the same spot, `--space-team-cta-bottom` 28px from the screen bottom (4px above the home indicator, or above the safe area), under the chat FAB; the page keeps `--space-team-cta-gap` 25px of room above it.
- **Page 11 sizes (Figma 197:66):** `--space-section-inset` 25px (progress band top padding); `--space-card-gap` 15px; `--space-search-icon` 14px (search inset and icon gap); `--space-chip-block` 3px; `--space-fab-bottom` 34px (chat shortcut from the bottom, incl. home indicator); `--radius-card-compact` 12px (status cards, search field); `--control-height-search` 42px; `--control-height-chip-sm` 28px (hit area stays 44px; separate from page 19's `--control-height-chip` 30px); `--control-height-tab` 48px (team tabs); `--icon-size-progress-sm` 20px / `--icon-size-progress-md` 22px (card icons, Figma frames); `--card-height-progress` 85px; `--chart-height` 223px; `--chart-point-size` 10px; `--legend-dot-size` 5px; `--divider-section` 6px (band between trend and list).
- **Page 06 settings job-status sheet (reference screenshot):** `--control-height-settings-choice` 34px for the compact option rows; the radio inputs remain keyboard accessible. Unselected labels use `--color-settings-choice-unselected`.
- **Page 16 sizes (Figma 247:1019, 321:2336, 321:2417):** tabs as page 18 (`--tabs-row-height`, `--color-tab-divider`, current tab 2px `--color-text-slate` underline with `--color-text-title-cool` semibold, others `--color-text-muted-cool`; the request count sits in the label, "요청 2"); `--space-chat-list-top` 15px (tabs to the first room); room row 75px (`--space-sm` padding, `--space-sm` photo gap, `--space-row-block` between lines, `--color-hairline-cool` divider), `--chat-list-avatar-size` 50px; name 16px medium `--color-text-title-cool` (+ "채용 제안" `--color-chat-accent`), time 12px `--color-text-muted-cool`, preview 14px `--color-text-slate`; unread count `--chat-list-badge-size` 18px circle, `--color-chat-unread-fill` with `--color-chat-accent` 12px text (low contrast, Figma); request rows have no "삭제" button (latest design, 2026-11-10).
- **Page 17 sizes (Figma 92:768, 346:243, 351:580):** `--chat-avatar-size` 46px; `--space-chat-avatar` 9px (photo to column); `--space-chat-name` 7px; `--space-chat-row` 20px (between messages); bubble padding `--space-row-block` × `--space-chat-bubble-inline` 14px, `--radius-chat-bubble` 14px, text `--font-size-micro` / `--line-height-chat` 18px; time `--font-size-chat-time` 10px; composer `--control-height-chat` 42px (photo button, pill input with a hidden scrollbar past three lines (user request 2026-11-10), send) with `--space-sm` above and the home-indicator area + `--space-xxs` below (4px more than Figma each way, user request 2026-11-10), `--space-chat-input-inline` 15px, `--icon-size-chat-attach` 32px (input text stays 16px, only the placeholder is 12px); photo panel (user design 2026-11-10): full-bleed over the composer with `--shadow-chat-request-panel`, "사진 업로드 N장" title (`--font-size-body` semibold, count in `--color-chat-accent`) `--space-profile-block` from the top and above the tiles, `--chat-photo-tile-size` 100px tiles (as many per row as fit, wrapping only when full, user request 2026-11-10; `--space-row-block` gap, `--radius-xxs`) with a `--chat-photo-remove-size` 24px × circle in `--color-chat-photo-remove-bg`, and the photo button turns into a "+"; photos in messages keep their shape within `--chat-image-max-size` 220 × 220px, and a photo-only message has no bubble; PR card `--space-chat-card` 14px, `--icon-size-chat-event` 32px; header search `--icon-size-chat-search` 23px; "AI 채팅 요약" button: floats over the timeline's bottom-right corner `--space-xs` above the composer, centered on send, and team rooms add `--fab-size` − `--space-chat-row` below the last message so it overlaps the button only slightly; its gradient label bubble (`--font-size-chat-time` 10px) shows only on hover or keyboard focus, never on touch (user request 2026-11-10), a `--fab-size` circle with the `--chat-ai-logo-size` 32px animated orb (the header's `ThinkingOrb`, light ink, busier while loading; Figma has a static 33px logo, user request 2026-11-10) (the floating gradient label covered messages and was dropped, user decision 2026-11-09); request panel `--chat-request-panel-height` 140px with `--space-chat-request-title` 19px / `--space-chat-request-guide` 6px / `--space-chat-request-actions` 22px / `--space-chat-request-button` 9px and `--shadow-chat-request-panel` (Figma exception); room info `--space-room-info-team` 15px, `--space-room-member` 15px, `--room-member-avatar-size` 44px. Colors: `--color-chat-bubble-mine` #121212, `--color-chat-bubble-other` #f3f4f6, `--color-chat-send` / `--color-chat-accent` #2563eb, `--color-chat-danger` #e00000, `--color-chat-photo-remove-bg` black 53%.
- **Page 18 sizes (Figma 248:1243):** `--space-notification-group` 25px (tabs to "전체 읽기", to the first day, and between days); `--space-notification-dot` 13px (dot to text); `--notification-dot-size` 8px (unread `--color-text-slate`, read `--color-text-muted-cool`). Rows reuse `--space-row-block` 10px (row padding, date to list) and `--space-row-inline` 5px (date to "오늘"); tabs reuse page 19's `--tabs-row-height` and tab colors.
- **Page 10 sizes (Figma 187:379):** slim centered landing only — wordmark `/textlogo.svg`, tagline, join CTA `--control-height-invite` 52px / `--invite-cta-max-width` 343px / `--radius-xs` / `--color-sheet-cta`, GitHub signup link `--color-cta-cool` underline; stack gap `--space-invite-stack` 23px. No header, tabs, or team preview.
- **Page 22 sizes (Figma 265:142 step 1):** `--stepper-height` 4px (two-segment progress under the header); `--space-post-intro` 10px (title to hint); `--space-post-search` 25px (hint to search); search `--control-height-search` / `--radius-card-compact`; bottom CTA `--control-height-sheet` / `--radius-control-md`, `--space-home-indicator` above the edge, shared `--color-cta-bottom` / `--color-cta-bottom-disabled` (gray, as on 02, 05, 08 and 31). Step 1 repo rows: 44px minimum, no extra block padding. Step 2 (Figma 274:283): fields and selects `--border-width-field` 2px `--color-hairline-cool` at rest, `--color-focus-ring-search` on focus; "게시하기" on the same shared bottom-CTA pair and offset. Fork chip "Fork" 14px medium `--color-status-overdue` on `--color-chip-fork-bg`, `--radius-xxs`. No public repo (Figma 1100:562): heading and search give way to a centered notice `--space-post-repo-empty` 180px below the step top — "저장소를 선택할 수 없습니다" 20px medium `--color-text-title-cool`, 10 above "사용자 프로필에 공개 된 저장소가 없습니다" 16px medium `--color-text-muted-cool`.
- **Page 28 sizes (Figma 288:471, 293:218):** `--space-plan-card` 20px (card padding, card sections, between cards); `--space-plan-intro` 25px (subtitle to toggle); `--space-plan-toggle` 30px (toggle to the first card); `--control-height-plan-toggle` 52px (월간/연간 toggle, 4px inset, pill); `--radius-plan-card` 14px; `--icon-size-plan-check` 18px (Solar check bold). Title 20px semibold, subtitle 14px medium `--color-text-muted-cool`; plan name 16px medium, pitch 12px, price 14px medium, billing line 12px `--color-text-slate`; benefits 14px/20px with a few words in Medium; "구독하기" button 14px medium, Figma 42px raised to `--touch-target-min`. Colors: `--color-plan-card` #f0f0f0, `--color-plan-toggle` #e7e7e7, `--color-plan-toggle-off` #a3a3a8 (low contrast, Figma), `--color-plan-ink` #121212 (selected toggle, button fill, name/price), `--color-plan-accent` #2563eb (benefit check, trial note, entry reason, "이용 중").
- **Page 29 sizes (Figma 294:306, 295:459, 364:1694):** `--space-manage-block` 15px (between plan card, info box and payment history); plan card `--space-manage-card` 13px padding, `--radius-manage-card` 6px, fill `--color-canvas-cool` with `--color-hairline-cool` border; label 12px `--color-plan-accent`, plan name 16px medium, description 12px `--color-text-slate` (`--space-manage-name` 7px below the name); "요금제 변경하기" `--color-plan-ink`, `--radius-xxs`, Figma 36px raised to `--touch-target-min`. Info box `--radius-xxs`, side padding `--space-manage-row` 17px, rows `--row-height-manage-info` 35px (tappable rows 44px) with `--color-manage-divider` #f1f1f1 between, 12px `--color-text-slate`; chevrons `--icon-size-manage-chevron` 20px. Payment rows 65px: date 14px `--color-text-slate`, plan line 14px `--color-text-muted-cool`, amount 14px medium `--color-text-title-cool`, `--color-hairline-cool` divider. Confirm modal `--dialog-width-manage` 320px, `--radius-manage-dialog` 10px, 20px padding, title 20px semibold, body 14px slate, text buttons 16px semibold ("취소하기" `--color-plan-accent`, action `--color-text-muted-cool`, low contrast as drawn), scrim `--color-scrim-team-picker` + `--blur-scrim`.
- **Page 23 sizes (Figma 285:154):** photo strip `--post-photo-height` 270px edge to edge, "1/5" pill `--space-photo-count` 14px from the bottom and `--page-gutter` from the right; author row `--space-post-author` 18px top/bottom, photos `--avatar-size-post` 44px (also commenters), "팔로우" `--space-post-follow-block` 6px / `--space-post-follow-inline` 8px padding, 14px medium on `--color-canvas-cool`, while following white `--color-on-primary` on `--color-cta-cool` (as 24's "팔로잉"); content `--space-post-section` 20px below the author row and `--space-post-block` 25px between blocks; role chips 14px regular, one per saved role, blue (`--color-chip-format-bg`) and green (`--color-chip-goal-bg`) in turn; title → date 5; tag and "프로젝트 주소" labels `--color-text-title-cool`; "프로젝트 주소" `--radius-post-link` 3px, `--space-row-inline` / `--space-post-link-inline` 11px padding, `--space-post-link-icon` 6px to the `--icon-size-post-link` 14px icon; repo card `--space-post-repo` 15px padding inside a 1px `--color-hairline-cool` line, `--radius-card-compact`, mark `--icon-size-post-github` 42px, repo name 16px medium, Solar alt-arrow-right 24 (stroke 1.5, `--color-text-slate`) on the right edge; `--divider-section` 6px band `--space-comment-block` 30px below the card; reactions `--icon-size-reaction` 20px (stroke 1.5, hit 24px); comment input `--control-height-comment` 46px (send button `--space-comment-send-inset` 6 from the edges), `--radius-control-md`, outside outline `--border-width-field` 2px `--color-hairline-cool` → `--color-focus-ring-search` on focus (Figma 287:317 outside stroke, 364:1950; an outline, so the text and button never move), send button `--size-comment-send` 34px (`--radius-control-lg`, `--color-cta-cool`, arrow `--icon-size-comment-send` 24px (Figma 14px, enlarged by the page owner)); each comment `--space-comment-block` 30px top/bottom with a `--color-hairline-cool` line; @login and date 14px regular, name → @login `--space-comment-name` 3.
- **Page 24 feed (Figma 785:770):** "추천" / "팔로잉" tabs run edge to edge under the header, `--control-height-feed-tab` 51px each half (Figma 785:1211), 16px label (current semibold `--color-text-title-cool` over a 2px `--color-text-slate` line, other medium `--color-text-muted-cool` over a 2px `--color-canvas-cool` line); `--space-feed-top` 25px from the tabs to the first card, `--space-feed-card` 35px between cards. Card author (Figma 785:772): job status 14px medium `--space-feed-status` 2px above the login — "구직 중" `--color-cta-cool`, "제안 받기" `--color-accent`, "구직 안 함" `--color-job-status-off`; follow chip `--control-height-feed-follow` 29px, 14px medium, "팔로우" `--color-on-feed-follow` on `--color-feed-follow`, "팔로잉" white on `--color-cta-cool`. Cover (Figma 1176:15154): full shell width at `--feed-cover-ratio` 308:162 (about 1200×630, so a 1200×640 README image loses only a few px top and bottom), `--radius-card-compact`, `object-fit: cover`; a ratio, not a fixed height, so every width crops alike (311×164 at 375). The loading skeleton (Figma 1176:15271) takes its card height from that ratio, `--radius-control-md` corners, rows `--space-feed-skeleton` 17px apart.
- **Page 24 share drawer (Figma 1176:15096, bottom sheet since 2026-12-16):** white bottom sheet in the app column (`--sheet-max-width`), top corners `--radius-lg` 20px, padding `--space-share-sheet-block` 20px / `--space-md` (+ the home indicator at the bottom), at most `--sheet-max-height` (only the room list scrolls, scrollbar hidden), over `--color-scrim-team-picker` with `--blur-scrim`; title row to search `--space-share-search` 15px, search to list `--space-share-list` 10px, list to "링크 복사하기" `--space-group` 20px; title 18px semibold `--color-text-title-cool` with a 24px × in `--color-sheet-close`; search `--control-height-search` 42px on `--color-canvas-cool`, `--radius-card-compact`, 24px `--color-text-slate` magnifier, placeholder 14px semibold `--color-text-placeholder-cool` at `--letter-spacing-tight` (typed text 16px), focus border 1px `--color-focus-ring-search`; rows `--control-height-share-row` 54px with a 1px `--color-tab-divider` underline, `--size-share-room-avatar` 30px photo, 14px medium `--color-text-slate` name, `--color-share-team` "팀", "공유하기" chip 14px medium `--color-text-slate` on `--color-field`, 4/6 padding (25 tall, Figma 800:1344), `--radius-xxs`; "링크 복사하기" `--control-height-share-copy` 47px, `--color-sheet-cta` / `--color-on-sheet-cta`, `--radius-control-md`. Icon and chip sizes follow Figma, not 44px (front-end owner's decision).
- **Page 02 profile step:** top body inset `--space-xs`; fields follow `--space-md`; name and selects are `--touch-target-min` high; bio uses `--textarea-height-onboarding-bio` (108px); the disabled "완료" button stays at the bottom with `--space-xs` clearance plus the safe area.
- **Page 21 sizes (Figma 92:578):** "더보기" is the app bar action (lucide ellipsis-vertical 24, 24×24 hit, as on 23). Body starts 25 under the app bar; chips row (27 high, 5/10 padding, 14px regular `--color-text-title-cool`, 8 apart) with the deadline 14px regular `--color-text-muted-cool` on its right, title 16px medium `--space-card-head` 15 below; chips/title → intro (14px, `--line-height-recruit-detail` 22) → tech chips (12px medium on a 22 line, 3/8 padding, `--radius-xxs`) `--space-card-info` 25 apart. Sections sit `--space-recruit-detail-section` 30 inside the 6px `--color-canvas-cool` bands, title 16px medium 12 above a white box (1px `--color-hairline-cool`, `--radius-control-md`, `--space-recruit-detail-box` 15 padding, rows `--space-row-block` 10 apart with a 1px line 10 under each). Roles meta "전체 N명 중" `--color-gnb-inactive` + "M명 모집 완료" `--color-cta-cool`. Members: 40 avatar, `--space-recruit-member-text` 7 to the text, role line `--space-recruit-member-lines` 6 above the name. Bottom CTA 53 / `--radius-control-md` / 16px semibold, `--space-home-indicator` above the edge: "지원하기" `--color-cta-bottom`, "지원 취소 하기" `--color-cta-danger`.
- **Page 20 sizes (Figma 600:625, 629:508, 301:1549):** fields `--control-height` 48px (intro `--textarea-height-intro` 120px minimum, then grows with its text — no inner scroll), `--color-canvas-cool` fill, `--radius-control-md`, text inset `--space-recruit-field-inline` 15px, placeholders `--font-size-placeholder` 14px (typed text stays 16px), no shadow, a `--border-width-field` 2px `--color-hairline-cool` border at rest that turns `--color-focus-ring-input` on focus (border-box, so fields stay 48px; an open select draws the same blue border around trigger and option box); 예상 기간 takes digits only with a fixed "개월" unit inside the right edge; intro counter `--space-recruit-field-block` 17px from the bottom; fields `--space-field-gap` 20px apart, every label (including the 진행 방식 legend) 12px above its control. Select (629:508): 12px text, `--color-text-disabled-cool` chevron at stroke 1.5, the option box joins the trigger (trigger loses its bottom corners), items `--space-row-block` / `--space-row-inline`, chosen option medium `--color-selection`, others `--color-text-placeholder-cool`. CTA (600:729): fixed to the bottom of the app column on a see-through bar, `--space-home-indicator` 24px above the edge (or the safe area if larger), `--control-height-sheet` 53px, `--radius-control-md`, 18px semibold; shared bottom-CTA tokens — `--color-cta-bottom-disabled` / `--color-on-cta-bottom-disabled` until the required fields are filled, then `--color-cta-bottom` / `--color-on-cta-bottom`. Role rows (Figma 361:1113): disabled "+" / "−" keep their gray box and only the icon turns `--color-text-disabled-cool`; a disabled "역할 추가" keeps its white box and border and only the label and icon turn `--color-text-disabled-cool`; delete is Solar forbidden-circle-linear 24px, stroke 2, `--color-role-remove`, no box. Tech stack sheet `filled` variant (301:1549): `--radius-lg` top corners, `--space-board-column` / `--page-gutter` padding, `--sheet-header-height-tech` 60px title row (18px semibold, 10px in, 24px close in `--color-text-wheel`), chips 28px (`--space-chip-block` / `--space-xs`, `--radius-xxs`, `--color-canvas-cool`, picked `--color-sheet-cta`), rows 10 / chips 8 apart, `--space-sheet-action` 30px to a `--color-sheet-cta` "완료"; scrim `--color-scrim-team-picker` + `--blur-scrim`. 마감일 opens the shared `DatePickerSheet` (`app/(developer)/_components/date-picker-sheet`, 22's look: `--wheel-row-height` 37px), the same sheet as 22's 시작일 / 마감일; one wheel or trackpad gesture moves one row.
- **Page 14 sizes (Figma 200:1028):** `--board-column-width` 240px; `--board-column-gap` 20px (between columns, tabs → toolbar → columns); `--board-column-line` 4px (status-colored top line); `--space-board-column` 15px; `--space-board-card-block` 12px / `--space-board-card-inline` 10px (card padding); `--space-board-card-head` 13px; `--space-board-label-gap` 10px; `--space-board-control-gap` 9px; `--space-board-control-block` 6px / `--space-board-control-inline` 10px / `--space-board-control-icon` 5px (buttons); `--space-board-menu-offset` 5px / `--space-board-status-menu-offset` 3px; `--radius-board-card` 5px; `--control-height-board` 30px (hit area stays 44px); `--control-height-board-status` 40px; `--board-menu-width` 111px; `--board-menu-row-height` 38px; `--board-status-dot-size` 8px; `--icon-size-board-chevron` 16px / `--icon-size-board-status-chevron` 12px. Type: `--font-size-board-control` 15px, `--line-height-board-control` 1.2.
- **Layers:** `--z-chrome` 10 (sticky header, bottom tabs) < `--z-overlay` 100 (scrim, sheets, dialogs) < `--z-toast` 200 (toasts, focused skip link).
- **Motion:** `--duration-overlay` 200ms with `--ease-standard` for sheets, dialogs and toasts; `--duration-chrome-collapse` 320ms (pages 19 and 24 scroll-driven header/tabs reveal, plus 19's search panel — one shared `useTabChromeCollapse` toggling `tab-chrome-collapsed` on `<html>`; slower than `--duration-overlay` so the slide reads as deliberate, not a snap); globals.css turns it off under `prefers-reduced-motion`. The sticky header is a frosted `--color-header-bg` + `--blur-chrome` (`--blur-header-open` when the mobile search panel is down) plate, not a solid fill — the header and open search panel share one frosted plate rather than two. The bottom GNB pill uses the same `--blur-chrome` frost over `--color-gnb-bg`.
- **Images:** keep a fixed aspect ratio and `--radius-md` corners unless Figma says otherwise. Use `next/image` (blueprint ch. 10).

### 3-5. Scroll and touch (WebView)

Goal: a native-like touch and scroll feel in the Expo / React Native WebView shell. Visual chrome stays clean; every overflowed region stays reachable.

#### 3-5-1. Default scroll policy

- Allow **both** vertical and horizontal scroll where the UI needs them.
- **MUST** hide scrollbars visually by default; **MUST** keep actual scrolling (touch, swipe, mouse wheel) working.
- Overflowed content **MUST** remain reachable — hiding the scrollbar is not the same as disabling scroll.
- Prevent **accidental** page-wide horizontal scroll (e.g. at 360px / 600px QA widths). Horizontal scroll is allowed only for intentional horizontal explorers (kanban boards, chip rows, media carousels).
- **NEVER** apply global `overflow: hidden` on `html` / `body` (or a full-page wrapper) in a way that blocks document scroll. Use `overflow: hidden` only on a local clip (avatar, ellipsis line, media crop).

#### 3-5-2. Scrollbar hiding

Default policy lives in global CSS (`apps/web/styles/globals.css`):

```css
* {
  scrollbar-width: none; /* Firefox */
}

*::-webkit-scrollbar {
  display: none; /* Chromium / WebKit / RN WebView */
}
```

| Do | Do not |
| --- | --- |
| Hide the scrollbar chrome only | Treat “no scrollbar” as “no scroll” |
| Keep `overflow: auto` / `overflow-x: auto` / `overflow-y: auto` on scroll regions | Replace needed `auto` with `hidden` just to hide bars |
| Verify scroll still works in iOS and Android WebView after the global rule | Assume desktop browser QA alone is enough |

Screen-specific scroll recipes stay in that screen’s module CSS; do not pile one-off scroll hacks into `globals.css`.

#### 3-5-3. Two-axis and nested scroll (e.g. kanban)

When a board needs horizontal column travel **and** vertical card lists:

| Axis | Rule |
| --- | --- |
| Horizontal (board) | The board surface swipes left/right when columns exceed the column width. Keep column widths and gaps consistent. |
| Vertical (per column) | Each column’s card list scrolls independently. Cap column height so a long list does not stretch the board forever. |
| Scrollbars | Hide both the board’s horizontal bar and each column’s vertical bar; keep both axes scrollable. |
| Isolation | Scrolling one column **MUST NOT** move another column’s scroll offset. |

#### 3-5-4. Gesture conflict avoidance

Nested horizontal → vertical scrollers fight touch gestures if axes are not separated. Design so that:

- Horizontal swipe moves board columns.
- Vertical swipe moves that column’s cards.
- Diagonal swipes do not produce stuck or fighting gestures.
- Reaching a scroll edge: review whether the event should chain to the parent (`overscroll-behavior` and related). Prefer intentional containment over accidental parent scroll.
- Use `touch-action`, `overscroll-behavior`, and `-webkit-overflow-scrolling` **only when needed**, after verifying on device WebViews — **NEVER** sprinkle them globally “just in case”.

#### 3-5-5. WebView verification (required)

Validate on **iOS React Native WebView** and **Android React Native WebView**:

1. Horizontal swipe moves kanban (or other) columns
2. Vertical swipe scrolls cards inside a column
3. Diagonal swipe does not lock or fight axes
4. Columns keep independent scroll positions
5. Edge / overscroll behavior is acceptable
6. No scrollbar chrome is visible
7. Touch scroll feels responsive (no unexpected jank or capture)
8. Sticky header / bottom tabs do not collide with the scroll band (ch. 3-2)

#### 3-5-6. Maintenance

- Mobile-first; account for iOS vs Android WebView rendering differences.
- Keep the existing token + CSS Modules structure; avoid drive-by global style changes.
- Give each scrollable region a clear responsibility (page / board / column / sheet).
- Page-only scroll policies stay next to that page; shared defaults stay in `globals.css` + this section.

## 4. Shape and elevation

| Token | Value | Use |
| --- | --- | --- |
| `--radius-none` | 0 | Full-bleed media |
| `--radius-xxs` | 4px | Offer cards, status chips, and the rectangular open-chat button on page 33 |
| `--radius-xs` | 8px | Floating mobile bottom GNB pill (if Figma uses it) |
| `--radius-control-sm` | 10px | Page 07 compact link |
| `--radius-control-md` | 14px | Page 07 sheet CTA (Figma) |
| `--radius-control-lg` | 12px | Page 19 recruit search field (Figma) |
| `--radius-sm` | 16px | Inputs, small cards, accordion rows |
| `--radius-lg` | 20px | Frosted pills when Figma uses them |
| `--radius-md` | 24px | Content cards, bottom sheet top corners, footer top corners |
| `--radius-full` | 9999px | Pills: buttons, badges, toggles |

Avatars are circles (`--radius-full`).

| Level | Treatment | Use |
| --- | --- | --- |
| 0 | Flat on `--color-canvas` | Default |
| 1 | `--color-canvas-soft` fill, no border | Nav pill, featured card, accordion row, soft pill |
| 2 | 1px `--color-hairline-soft` outline on white | Cards |
| Inverse | `--color-primary` fill, `--color-text-inverse` text | Footer, primary CTA |

- No drop shadow on cards, buttons or nav unless the page's Figma frame specifies one. The active segment of a segmented control uses `--shadow-segment-active`.
- Recorded exception: page 07 compact link uses `--shadow-compact-link` (`0 0 4px rgb(0 0 0 / 0.12)`). 07 Figma value, front-end owner's decision (Figma first). Do not reuse it elsewhere.
- Recorded exception: page 11 team chat shortcut and page 19 write-recruit-post FAB share `--shadow-fab` (`0 0 2px rgb(222 222 222 / 0.25)`). Figma values for those screens. Do not reuse it elsewhere.
- Recorded exceptions: page 14 columns use `--shadow-board-column` (`0 4px 10px rgb(0 0 0 / 0.15)`) and its dropdown menus `--shadow-board-menu` (`0 2px 4px rgb(0 0 0 / 0.15)`). 14 Figma values ("Figma first"). Do not reuse them elsewhere.
- Recorded exception: the bottom GNB pill uses `--shadow-gnb` (`0 2px 4px rgb(0 0 0 / 0.2)`) under its white frosted fill (Figma 800:1299, 455:316). Do not reuse it elsewhere.
- Recorded exception: page 04 work cards use `--shadow-profile-work-card` (`0 2px 10px rgb(18 18 18 / 0.10)`) as specified by Figma 116:427 and 301:572. Do not reuse it elsewhere.
- Bottom sheets, dialogs and drawers are separated from the page by `--color-scrim`, not by a shadow. Sheets use `--radius-md` on their top corners unless Figma specifies otherwise.

## 5. Components

Each item says the default Linker recipe. **When Figma for that screen conflicts, Figma wins** — update tokens if needed, then match the frame. Write components as `*.module.css` using tokens. A component not listed is composed from ch. 1–4 without new values. Prefer page `_components/` over growing a large shared kit during MVP.

**Button, primary** — the single CTA style.
- Fill `--color-primary`, label `--color-on-primary`, 16px / 600, `--radius-full`, height `--control-height`, padding `0 var(--space-md)`.
- Never use `--color-accent` as a CTA fill.

**Button, outline** — the quieter twin, for a second action next to the primary or for third-party login.
- Fill `--color-canvas`, label `--color-text-heading`, 1px `--color-hairline` border, same shape as primary.

**Button, soft pill** — tertiary link-style action ("더 보기" / Load more, outbound links).
- Fill `--color-canvas-soft`, label `--color-text-heading`, no border, `--radius-full`.

**Text input**
- Fill `--color-field`, no border, value `--color-text-body`, placeholder `--color-text-subtle-on-tint`, `--radius-sm`, padding `var(--space-sm) var(--space-md)`, height at least `--control-height`.
- Focus: the global 2px `--color-focus-ring` outline (never removed).
- Error: add a 1px `--color-status-error` border, set `aria-invalid`, and show the message below in `--color-status-error` at 14px or larger. Color is never the only signal.
- The field name is a visible `<label>` outside the input.

**Card**
- Default: `--color-canvas` fill, 1px `--color-hairline-soft` outline, `--radius-md`, padding `--space-lg`.
- Featured (selected plan, highlighted item): `--color-canvas-soft` fill, no outline. Emphasis by tint, not by outline or dark fill.
- Title `--color-text-title` at card-title size; supporting text `--color-text-secondary`; meta `--color-text-meta`.

**Team member count** — Write it as "멤버 N명". **NEVER** show it against capacity such as "5/6" (front-end owner's decision).

**Accordion row** (FAQ, collapsible group)
- Full-width `--color-canvas-soft` bar, `--radius-sm`, question in body size with a trailing chevron, rows `--space-sm` apart. It is a `<button>` with `aria-expanded` (blueprint ch. 6).

**Badge**
- Highlight badge: `--color-accent` fill, `--color-on-primary` label, `--radius-full`. The only blue element on a screen unless Figma adds more.
- Neutral badge (counts, status): `--color-canvas-soft` fill with `--color-text-secondary` label.

**Segmented control** (tab-like toggle)
- Track `--color-canvas-soft`, `--radius-full`. Active option is a `--color-canvas` pill with `--shadow-segment-active`; inactive label `--color-text-secondary`. Each option is at least 44px high.

**Top nav** — sticky, width capped with the app column (`--content-max-width`). Logo + icon actions per Figma (search, notifications, settings — no profile icon here). Icon clusters use §3-3 (24px hit, Figma visual). Unread: `--badge-dot-size` accent dot + sr-only text. **NEVER** switch to a desktop search-field layout on wide browsers.

**Footer**
- `--color-primary` band with `--radius-md` top corners when used. Wordmark and emphasis links in `--color-text-inverse`; tagline and ordinary links in `--color-text-inverse-secondary`. Focus ring inside it uses `--color-focus-ring-on-dark`.

**Bottom tab bar** — sits in the same centered app column; bottom safe-area inset. White frosted pill (`--color-gnb-bg` + `--blur-chrome`) with `--shadow-gnb` (Figma 800:1299, 455:316). Icon + label per Figma; active tab `--color-gnb-current`, inactive `--color-gnb-inactive`, both with a semibold label for the active tab (not color alone). Guests get 4 tabs (`--tab-bar-gap-4`); signed-in members add a 5th **프로필** tab — the viewer's own avatar image, not a Solar icon — and use `--tab-bar-gap-5`. At the **600px** upper bound the pill switches from a centered block with a fixed gap to edge-anchored tabs — fixed `--tab-bar-padding-wide` (80px) side padding, gap computed by `space-between` (Figma 476:563/593), same for 4- and 5-tab. **NEVER** replace icons with a desktop text-only GNB on wide browsers.

**Bottom sheet / dialog** — `--color-canvas` surface over `--color-scrim`. Sheets: `--radius-md` top corners, `--space-lg` padding, at most `--sheet-max-height`, safe-area aware. Dialogs: `--radius-md`, at most `--dialog-max-width`. Title in section-title type, description in caption `--color-text-secondary`. Close control: Figma visual + §3-3 hit rules.

**Loading** — each page uses its Figma `N-스켈레톤` frame in `loading.tsx` (real header/tabs/chrome where the frame shows them; light gray blocks for content). Page skeleton bones and avatars use `--color-skeleton-from` with a narrow `--color-skeleton-mid` band (stops 40/50/60% on a 200%-wide gradient; 11 and 14: `--color-skeleton-team`), `--radius-xxs` unless the frame rounds them, and a left-to-right gradient sweep; honor `prefers-reduced-motion` (flat `--color-skeleton-from`). Section placeholders use shared `Skeleton` bars with the same narrow `--color-skeleton-from` / `--color-skeleton-mid` sweep, so they also read as `#edeff2`. **Load timeout** (Figma 301:326) — white full screen over the app column with thinking-orbs stopped and a "돌아가기" button: `--control-height-sheet` 53px, `--radius-control-md` 14px, `--color-cta-cool` fill, 16px semibold `--color-on-load-timeout`, gutter to gutter, `--space-load-timeout-bottom` 24px (or the safe area) from the bottom.

**Toast** (Figma 877:415) — hugs its text, centered just under the header + top safe-area at eye level (default `placement: 'top'`; `bottom` rises above the bottom tab bar instead): `--control-height-toast` 33px, `--space-toast-inline` 18px side padding, `--radius-toast` 5px, `--color-toast-bg` (solid white; Figma's 20% was unreadable over photos) with `--shadow-toast`; 14px medium `--color-text-title-cool` text after an 8px `--toast-dot-size` dot — success `--color-cta-cool`, error `--color-toast-error`, persistent `--color-toast-persistent`, info none. An action toast (되돌리기, 채팅방으로 가기) has no dot and shows its label in 14px semibold `--color-cta-cool` after the message; the whole toast is the tap target. Which response gets which kind: frontend blueprint §5-5. Page 20 uses it for form validation and save/status errors (one toast, replaced by the next via a shared `key`) rather than messages under each field.

**Disabled button** — 50% opacity with `not-allowed` cursor; the reason is given in text, never by the dimming alone.

**Destructive button** — the outline button with a `--color-status-error` label (delete, leave, block). Never a red fill — except the page 21 bottom CTA "지원 취소 하기" (Figma 1095:391), which uses `--color-cta-danger` / `--color-on-cta-danger` by design.

**Not defined yet** — calendar cells, chat bubbles, dark mode. Prefer the screen’s Figma; otherwise compose from ch. 1–4 and add a token here in the same change when a value is new.

## 6. Mobbin reference — retired

The earlier Mobbin-based visual system is **no longer an authority**. Do not restore its desktop top-nav, text-only wide GNB, 1440px app shell, or 1024px type bumps for app screens.

Still kept on purpose:

- Token **infrastructure** (`color` / `typography` / `layout`) and the CSS Modules + `var(--token)` rule
- Minimal shared UI (`Button`, empty/error states, overlays shell, layout frames)
- Accessibility and Policy/Page TODO product rules

When implementing a page: match **Figma** first; put one-off UI in that page’s `_components/`.

## 7. Open points

- **Input boundary contrast.** The input fill (`#f0f0f0`) is 1.14:1 against white, below the 3:1 WCAG 1.4.11 asks for when a control's shape is the only cue. The visible label and the focus ring cover it today; if the team wants strict compliance, add a 1px border token of about `#8a8a8a` and update ch. 5. Decision pending.
- **Hairline outlines** (`#e0e0e0`, `#f0f0f0`) are decoration, not identification: every outlined control also carries a text label.
- **Figma ↔ token sync.** When a new frame introduces a color/size not in tokens, add the token in the same PR as the screen — do not leave raw values in the module.

## 8. Checklist before a screen is done

- [ ] Matched the page’s **Figma** frame (no invented desktop/tablet app layout)
- [ ] No raw hex, font size, spacing or radius in the module CSS; everything is `var(--…)`
- [ ] Text on tinted or dark surfaces uses the on-tint / inverse tokens (ch. 1-2)
- [ ] Accent is not used for text on a tinted surface or as a CTA fill
- [ ] App column works at **360** and **600**; above 600 the column stays **600 centered** (admin exempt)
- [ ] Top/bottom **safe-area** + header/tab (or composer) clearance applied; prefer `100dvh` / root `viewportFit: 'cover'`
- [ ] Scrollbars hidden without disabling scroll; no global `overflow: hidden` blocking the page
- [ ] Nested horizontal/vertical scroll (if any) keeps axes independent; checked in iOS and Android WebView
- [ ] UI icons come from **Solar Icons**, not Lucide as the default
- [ ] Primary controls ≥ 44px hit; icon clusters use **24px hit** without enlarging Figma visuals
- [ ] Input font is 16px; no hover-only interaction
- [ ] Error, success and warning states have a message, not color alone
- [ ] No shadow except a documented Figma-specific token
