---
title: Theme Console Guide
description: Configure the theme locally, find the right settings, and understand how your changes are saved.
badge: Guide
date: 2026-04-26
updatedAt: 2026-11-05
tags: [ "Theme Console", "Guide" ]
draft: false
---

Use the local Theme Console to manage theme-wide settings during development.

Open `/admin/theme/` after forking or cloning the project. You can change site details, the sidebar, the home page, section text, and options for reading and code display.

:::note[Development only]
The Theme Console is editable in development. On a production site, this route displays a notice about running the local server.
:::

## Open the console

Start the project locally.

```bash
npm install
npm run dev
```

The server normally runs at `http://localhost:4321/`. Once it starts, visit the following address.

```text
http://localhost:4321/admin/theme/
```

If your development server uses another port, substitute it for `4321`.

Open `/admin/` for a snapshot of the site. Go to `/admin/theme/` to edit settings.

## Development and production

What you can do depends on where the console runs.

- In development, `/admin/theme/` can read and save settings.
- In production, the page shows a local-development notice.
- `/api/admin/settings/` is available only to the local development site.

## What you can configure

The Theme Console covers the following settings.

- Site title, default language, and default SEO description
- Browser tab and mobile touch icons
- Footer years and copyright text
- Public visibility of `/admin/` and its message when private
- Social links and their order
- Sidebar site name, quotation, navigation order, and visibility
- Sidebar actions for reading mode, RSS, theme switching, and the site overview
- Home page hero image, introduction, and internal links
- Titles and subtitles for `/essay/`, `/archive/`, `/bits/`, `/memo/`, and `/about/`
- Article metadata
- Table of contents on the right side of article pages
- Footer tags, previous and next links, and share buttons
- Code block line numbers
- Fonts for body text, copy, code, and branding


## Settings files

The console saves each group to its own file under `src/data/settings/`.

```text
src/data/settings/
  site.json
  shell.json
  home.json
  page.json
  ui.json
```

> If these JSON files do not yet exist, the first save in `/admin/theme/` creates them.

Git tracks these settings alongside your project, so you can review or revert changes.

The theme reads `src/data/settings/*.json` first, then legacy settings from `site.config.mjs` and component constants, then the project defaults.<br>
A fresh clone works with the defaults. Saving in the console creates settings files you can commit.

## Settings tabs

The console has six tabs for Site, Sidebar, Home, Page, Article, and Typography. Switching tabs keeps your edits. **Save**, **Check settings**, and **Reset changes** apply across all tabs.

The address includes the active tab, such as `/admin/theme/#sidebar`, so refreshing reopens it.

### Site

The Site tab contains the following settings.

- Site title
- Default language
- Default SEO description
- Footer years and copyright text
- Public visibility and private message for the admin overview
- Browser tab and mobile touch icons
- Social links

Upload a square PNG between 16 and 512 pixels per side, up to 256 KB, for either icon. Files are saved under `public/images/site/` with a content hash in the name so browsers pick up replacements. A custom tab icon replaces the theme’s tab icons. The touch icon falls back independently. Missing icons fall back to the theme defaults and the build can continue. To use a custom SVG, replace `public/favicon.svg` manually. Browsers may cache that fixed path.

> ![Site settings in the Theme Console](./theme-console/theme-console-site.webp)

### Sidebar

Use the Sidebar tab to configure the navigation and the surrounding layout.

- Site name in the sidebar
- Sidebar quotation
- Divider style
- Visibility of the reading mode, RSS, theme switcher, and overview icons
- Navigation labels, order, suffixes, and visibility

> ![Sidebar settings in the Theme Console](./theme-console/theme-console-sidebar.webp)

### Home

The Home tab controls the first page readers see.

- Hero image source and alt text
- Hero image visibility
- Main introduction
- Additional introduction text
- First and optional second link in the additional text

> ![Home settings in the Theme Console](./theme-console/theme-console-home.webp)

The additional line combines your text with links in a fixed order. Choose destinations from `archive`, `essay`, `bits`, `memo`, `about`, and `tag`.


### Page

The Page tab sets section titles, subtitles, and the default Bits author.

- `/essay/` title and subtitle
- `/archive/` title and subtitle
- `/bits/` title and subtitle
- `/memo/` title and subtitle
- `/about/` title and subtitle
- `/bits/` default author name and avatar

> ![Page settings in the Theme Console](./theme-console/theme-console-page.webp)

### Article

Use the Article tab to choose what appears alongside your writing.

- Show the publication date, tags, word count, and estimated reading time.
- Choose tag placement separately for the header, footer, and lists. By default, an article shows its tags in the footer.
- Turn previous and next article links on or off.
- Choose share buttons for X, Facebook, Weibo, Telegram, LinkedIn, email, share cards, and copying links. Clear all to hide them. Without `SITE_URL`, only share cards and copying links are available.
- Show a table of contents beside `/archive/` articles. It appears at widths of 1440px and above when there are at least two section headings.
- Show line numbers in code blocks.

> ![Article settings in the Theme Console](./theme-console/theme-console-article.webp)

### Typography

Choose a font for each of the four roles.

- Body font for article text and headings
- Copy font for introductions and the About page
- Monospace font for code blocks and inline code
- Brand font for the sidebar name and quotation

Saving writes these choices to `src/data/settings/ui.json`. They take effect on the next build. The next section explains font sources, sizes, and custom options.

> ![Typography settings in the Theme Console](./theme-console/theme-console-typography.webp)


## Fonts and typography

Each font card shows a sample in the actual typeface and identifies its source. Fonts come from three places.

- **System fonts** use typefaces already installed on the reader’s device.
- **Self-hosted fonts** ship with your site. The browser loads them from your own domain.
- **Fonts downloaded at build time** come from Fontsource or Google Fonts. The finished site serves local copies. The build machine needs access to the font provider.

A single weight of a Chinese font is often over 1 MB. System fonts need no download, so weigh the appearance against the transfer size.

### Add a font

The cards come from `src/lib/fonts/registry.ts`. Add an entry to `THEME_FONT_REGISTRY` to make a typeface available to the picker, validation, and page styles.

Registering fonts ahead of time keeps builds reproducible and lets the site serve fonts itself. Choose an acquisition method below. The registry documents the fields.

| Method | Use case | Configuration |
|---|---|---|
| `system` | System font stack | Set `fallbacks`. No download is needed. |
| `astro-fonts-api` | Open-source web font | Set `provider` and `familyName`. Fontsource is generally more accessible in mainland China. Google requires access to fonts.google.com. For Chinese glyphs include the appropriate `subsets`, such as `['chinese-simplified', 'latin']`. |
| `astro-fonts-api` with `provider: 'local'` | Offline builds | Put the files in `src/assets/fonts/` and set `localVariants`. |
| `subset-pipeline` | Subsetted Chinese fonts | Supply source fonts and configure `scripts/font-subset.mjs` and `global.css`, following the built-in fonts. |

If a font download fails, the build continues with a system fallback. Run `SITE_URL=... npm run check:prod-artifacts` to flag the fallback. Restart the dev server after switching to a build-time font.


## Saving changes

- Changes are written to the `site`, `shell`, `home`, `page`, and `ui` settings files.
- Most fields offer an immediate preview or identify where their value appears.
- Fields are validated before saving. The console opens the first tab with an error and marks affected tabs with a red dot.
- Save requests include a revision so concurrent edits cannot silently overwrite each other.
- A failed multi-file write rolls back to keep the files consistent.

---

If a setting behaves unexpectedly or a save fails, please open an issue.
