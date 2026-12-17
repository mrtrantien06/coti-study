# FPT Study Hub — Warm Editorial Design System (`DESIGN.md`)

> Visual world: **Warm Alabaster Paper & Burnt Sienna Typography** — inspired by editorial technical books, Stripe Press, and tactile paper interfaces.
> Purpose: High-clarity bilingual (`VI ↔ EN`) study workspace tailored for FPT University Software Engineering students.

---

## 1. Color & Surface System

### Light Mode (`:root, [data-theme="light"]`)
- **Paper Ground (`--bg`)**: `#FAF8F4`
- **Subtle Surface (`--bg-subtle`)**: `#F3EFE8`
- **Elevated Card Surface (`--surface`)**: `#FFFFFF` (`--surface-hover`: `#F6F3EC`, `--inset`: `#ECE7DE`)
- **Frosted TopBar (`--topbar-glass`)**: `rgba(250, 248, 244, 0.84)`
- **Ink Hierarchy**:
  - `--ink`: `#181614`
  - `--ink-secondary`: `#3B3732`
  - `--ink-muted`: `#615B53`
  - `--ink-faint`: `#8E867B`
- **Precision Hairlines**: `--border`: `rgba(28, 24, 20, 0.09)`, `--border-strong`: `rgba(28, 24, 20, 0.16)`
- **FPT Burnt Sienna Accent**:
  - `--accent` / `--brand`: `#B93815` (`hover`: `#9A2E10`)
  - `--accent-soft`: `rgba(185, 56, 21, 0.08)`
  - `--accent-border`: `rgba(185, 56, 21, 0.22)`

### Dark Mode (`[data-theme="dark"]`)
- **Obsidian Ground (`--bg`)**: `#121110`
- **Subtle / Surface**: `#181715` / `#1D1C19` (`--inset`: `#0D0C0B`)
- **Frosted TopBar (`--topbar-glass`)**: `rgba(18, 17, 16, 0.84)`
- **Ink**: `--ink: #F4F1EA`, `--ink-secondary: #D6D1C7`, `--ink-muted: #9E988E`
- **Borders**: `--border: rgba(244, 241, 234, 0.09)`, `--border-strong: rgba(244, 241, 234, 0.16)`
- **Terracotta Accent**: `--accent: #E0562B` (`hover`: `#F0683D`), `--btn-solid-bg: #D94E24`

---

## 2. Typography & Scale

- **Editorial Display Serif (`--font-serif`, `h1`)**: `'Source Serif 4', 'Be Vietnam Pro', Georgia, serif`
- **Technical UI Sans (`--font-sans`, `h2`–`h4`, body)**: `'Be Vietnam Pro', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Monospace (`--font-mono`)**: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
- **Tabular Numerals**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) across counters, credits, and progress indicators.
- **Borderless Inline Code**: Soft tonal wash without hard outer boxes inside prose, headlines, and lead summaries.

---

## 3. Shell & Navigation Metrics

- **TopBar (`52px`)**: Frosted warm glass bar with 3 balanced zones — brand + semester breadcrumbs, centered Spotlight command bar (`Ctrl K`), and `VI | EN` switch, AI Summary, Admin toggle, theme toggle, and auth action.
- **Sidebar (`284px`)**: Accordion course tree expanding the active subject automatically, sentence-case chapter titles (`text-transform: none`), graceful 2-line wrapping, and a `2px` terracotta active indicator.
- **Lesson Reader**: `68ch` prose measure paired with a sticky `244px` right-hand outline rail (`Trên trang này` & reading utilities).

---

## 4. Motion Contract

- Custom easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
- Tactile press feedback (`140ms`) and `clip-path` active segment transitions
- Full support for `prefers-reduced-motion: reduce`
