# Project memory

## Product intent & audience

- **voidbow smp** — a classic, old-fashioned Minecraft SMP forum website styled after early 2000s–2010s phpBB forums.
- Single visitor-facing front-end site (no database/backend); all content is owner-editable.
- Audience: the site owner (non-coder) customizing content, plus forum readers.

## Brand personality & voice

- Nostalgic, understated, authentic vintage forum feel — must not read as a modern site imitating one.
- Understated, muted tone; avoid pure black text and loud modern styling.

## Visual design & UX direction

- Centered, narrow, information-dense layout on a subtly textured beige page (`#D8D5C4`); content area ivory (`#F1EFDF`).
- Dark forest-green header (`#29451F`) with bold cream title, muted green subtitle, thin border and darker bottom edge. **No icon next to the title**.
- Thin olive-green nav bar (`#526B37`) with small pale-cream links; Login/Register right-aligned (placeholder links).
- Breadcrumb line near top; section headers in dark olive green with small bold cream text.
- Rectangular tables: thin gray-beige borders (`#C9C6B3`), alternating ivory/`#E7E4D2` rows, compact rows, small left-column icons, narrow numeric/activity columns.
- Typography: small Verdana/Arial sans-serif; links muted steel-blue `#41668A`; secondary text `#777568`; timestamps desaturated small gray.
- Avoid: rounded cards, gradients, oversized typography, modern dashboard patterns.
- Responsive while preserving compact forum appearance.
- Pages: forum index (Announcements, General Discussion, Help & Support sections), topic/thread view, Rules. **FAQ and Server Info pages fully removed** (pages, nav links, config entries).
- Front page: welcome message, announcement titles with dates, forum tables. No "users online" box, no stats strip, no announcement body texts.
- Topic view shows only title, author, and date — no post content area exists at all.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt`: Vite + React, JSX, Tailwind, lucide-react only; `@/` path alias.
- **Config-first architecture**: all site text (name, subtitle, welcome message, announcements, sections, topics, timestamps, nav links, Rules content, footer) lives in a single `src/config.ts` with numbered, labeled sections and edit instructions — so the owner can customize without touching component code.
- Adding/removing forum rows = copy/delete a topic block in config; shared topic type defined in config file.
- Owner has repeatedly required removal of ALL placeholder/sample/dummy post content — do not reintroduce fake posts, post bodies, member/usernames, member counts, stats, or "users online" data. Owner supplies real content.
- Login/Register are non-functional placeholders for later wiring.
- Topic titles were cleaned of "placeholder" wording so they read as normal titles.

## Open questions & assumptions

- Assumes no authentication/backend needed yet; Login/Register may later need real auth (no credentials stored — keep any future secrets out of code/memory).
- Assumes config.ts remains the sole source of truth; if a database is added later, its relationship to config needs deciding.
- Welcome message, announcements, topics, and Rules content await owner-supplied real text (Rules currently has three example rule lines the owner can replace).
- Whether member counts/stats should return once real community data exists is undecided (currently fully removed).