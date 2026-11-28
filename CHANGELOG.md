# Changelog

All notable changes to this project will be documented in this file.

The format is based on Keep a Changelog, and this project aims to follow Semantic Versioning.


## [Unreleased]

### Changed
- Updated Astro to 7.4.12 and pinned fast-xml-parser to 5.12.1 to address dependency audit findings. Page rendering and RSS output are unchanged.
- Updated KaTeX to 0.19.1 after npm deprecated 0.18.11. Math rendering is unchanged.

## [0.6.0] - 2026-11-05

### Added
- Added Markdown highlights (`==text==`), click-to-reveal spoilers (`:spoiler[text]` and `:::spoiler`), and collapsible sections (`:::details[Heading]`). Bits support highlights and spoilers. Excerpts and search indexes omit spoiler text. The editor has highlight and spoiler buttons and inserts `:::details` for collapsible sections.
- Added clickable footer tags and sharing via X, Facebook, email, downloadable QR-code cards, and copy link. Article tags now appear in the footer by default. The Theme Console lets you show tags independently in lists, under titles, and in footers, toggle previous/next navigation, and enable Weibo, Telegram, and LinkedIn.
- Added a table of contents to the right of articles on screens at least 1440px wide. It numbers H2/H3 headings and highlights the current section as you scroll. Articles with numbered headings keep their own numbering.
- Added a Theme Console switch for the article table of contents. It is enabled by default.
- Added S3-compatible uploads for Essay, Memo, and Bits images. The Images Console can browse cloud images and copy their URLs. Local storage remains the default. [PR #38](https://github.com/cxro/astro-whono/pull/38) by [@Nilbug](https://github.com/Nilbug).
- Added a system theme setting that follows the device’s light or dark appearance. [PR #35](https://github.com/cxro/astro-whono/pull/35) by [@ZephyrCICD](https://github.com/ZephyrCICD).
- Added independent font selection for body text, copy, code, and branding. System and self-hosted fonts are supported, including Chinese subsets downloaded at build time. Pages serve fonts locally.
- Added square PNG uploads for browser tab and touch icons. Content-hashed filenames under `public/images/site/` avoid stale browser icons. Replace `public/favicon.svg` to customize the SVG.

### Changed
- Changed previous/next links to borderless arrows with a subtle hover movement. Table-of-contents labels also shift slightly on hover.
- Moved default article tags from the header to the footer. `articleMeta.showTags` now controls the home page and lists. To restore the previous layout, enable header tags and disable footer tags in the Theme Console.
- Grouped Theme Console settings into tabs with shared save controls and consistent form styling.
- Cloud image uploads and listings retry temporary connection errors and time out long requests. Error messages no longer expose raw storage-provider responses.
- Upgraded the framework to Astro 7 and the build chain to Vite 8. Updated dependencies to address upstream security advisories while preserving article and page rendering.
- Responsive styles use modern media query syntax supported in Chrome 104+, Safari 16.4+, and Firefox 102+.
- Updated Lucide. Some icons have slightly different shapes.
- Raised the minimum Node.js version to 22.23.4 for Astro 7.4+. Update `NODE_VERSION` on hosts that require an explicit version, including Cloudflare Pages when manually configured.
- Upgraded to Astro 7.4, Vite 8.3, Vitest 4.1.12, and KaTeX 0.18 to address audit findings, including an Astro AVIF processing vulnerability. Pinned fast-uri to 3.1.9 and aligned transitive KaTeX versions. Update custom selectors for internal KaTeX classes that gained a `katex-` prefix. [PR #65](https://github.com/cxro/astro-whono/pull/65) by [@Puureastar](https://github.com/Puureastar).
- Removed the Checks Console at `/admin/checks/`. Builds report invalid slugs and settings. Local saves reject tags without usable archive routes. The old image reference check was removed.

### Fixed
- Fixed missing article share previews by switching the default image to `og.png`.
- Fixed missing gallery images after building. Relative image paths in raw HTML, including gallery `<img>` elements, now enter the same build pipeline as Markdown images. Missing local files fail the build. [Issue #54](https://github.com/cxro/astro-whono/issues/54).
- Fixed root-relative image URLs in Markdown and HTML when deploying under a subpath.
- Fixed root-relative links in article bodies on subpath deployments. Links starting with `/` are treated as site links. Use a full HTTPS URL for another application on the same domain.
- Fixed out-of-range zip timestamps that broke bulk downloads in local time zones west of UTC.
- Fixed tall image previews overlapping dimensions, paths, and other details in the image browser. [PR #65](https://github.com/cxro/astro-whono/pull/65) by [@Puureastar](https://github.com/Puureastar).
- Fixed incorrect previews of figures with escaped text or rich captions and improved missing local image detection.
- Fixed the sitemap URL in `robots.txt` for subpath deployments.
- Stopped dependency updates from reintroducing third-party registry URLs into `package-lock.json`.
- Fixed theme switcher tooltips causing horizontal scrolling in narrow windows.


## [0.5.0] - 2026-06-16

### Added
- Added a friend links section to `/about/` with a link list, exchange request link, and instructions.
- Added a local Content Console to browse writing, create essay and bit drafts, and edit, export, or delete entries.
- Added bulk publishing, moving to drafts, downloading, and deleting for files in the current list.
- Added optional `updatedAt` to essays. The site displays the update date when provided. The editor validates date consistency on save. [PR #36](https://github.com/cxro/astro-whono/pull/36) by [@ZephyrCICD](https://github.com/ZephyrCICD).
- Added CodeMirror with five highlighting themes for editing longer articles.
- Added editor and preview layouts, outline and syntax panels, highlighting, line numbers, and toolbar actions for Markdown, math, emoji, images, and galleries.
- Added a Bits editor for text, metadata, images, and live card previews.
- Added a Memo editor for the body of `src/content/memo/index.md`, inline images, and page previews.
- Added an About editor for `src/content/about/index.md` with a full page preview.
- Added a collapsible admin sidebar, compact navigation rail for narrow windows, and interface preferences to free up editing space.

### Changed
- Changed the default About page to a site introduction. The previous theme overview, technology stack, and deployment FAQ have been removed from the default.
- Improved narrow desktop layouts to reduce horizontal scrolling, overlapping controls, and crowding.
- The Content Console now builds its lists from source files for more reliable refreshes after creating, saving, or deleting content.
- Combined Essay, Bits, Memo, and About in the Content Console. Memo and About remain fixed pages with no create or delete actions.
- The Memo editor can edit the introduction above `/memo/`. Put it before the first H2 in `src/content/memo/index.md`. Sites with the legacy introduction still display it.
- Place `::contact-links` in the About body to position the contact list. Omitting the directive hides the list. Links still come from Theme Console settings.

### Fixed
- Invalid image addresses now clear the source and hide the admin preview.
- Fixed empty Content Console lists during Astro content store synchronization after creating, editing, or deleting an entry.
- Fixed an error creating essays with Chinese titles and no explicit public slug.
- Fixed badges wrapping beside long titles in lists. [PR #32](https://github.com/cxro/astro-whono/pull/32) by [@dodola](https://github.com/dodolalorc).


## [0.4.1] - 2026-05-03

### Changed
- Theme and content image previews now wait for metadata validation. Manually entered paths are debounced.
- Improved live search in the image picker.

### Fixed
- Restored ISO 8601 datetime support in `essay.date` so older content still builds.
- Fixed admin previews using raw image paths from form inputs, which could trigger security scanner warnings.
- Aligned metadata checks for hero images, bit images, and default Bits avatars with public rendering rules.
- Fixed a missing default hero preview when its path was left blank.

## [0.4.0] - 2026-04-28

This release expanded `/admin/` into a local maintenance console with a site overview, theme settings, an image library, settings import/export, and pre-release checks. Production builds stay read-only and keep admin APIs private.


### Added
- Added Site Overview at `/admin/` with counts, archive tags, year distribution, writing activity, and recent posts.
- Added the Images Console at `/admin/images/` for browsing, searching, and paging through local images, copying paths, and choosing field values.
- Added a theme image picker for hero images and default Bits avatars.
- Added the Data Console at `/admin/data/` for settings snapshot exports, import validation, change previews, and confirmed writes.
- Added the Checks Console at `/admin/checks/` for settings, slugs, image paths, and tag route keys.
- Added a shared admin layout and navigation with consistent entry points, status messages, and read-only behavior.

### Changed
- Made `/admin/` the console home and moved Theme Console to `/admin/theme/`. Existing settings work without migration.
- Added confirmation before navigating away from unsaved Theme Console edits.
- Aligned development, preview, and production behavior for `/admin/**` and `/api/admin/**`. Development provides tools or explicit placeholders. Production provides read-only pages or private API shells.
- The Images Console prefers its local index when browsing, searching, or paging to reduce repeat requests.
- Adopted `@lucide/astro` for interface icons. Brand and contact icons still use the theme’s own assets, and older icon calls remain compatible.
- Upgraded to Astro `6.1.7` and updated dependency pins and overrides for static API routes in preview and production.

### Upgrade note for fork users

If you have edited `src/data/settings/*.json` since version `0.2.0`, export a settings snapshot before upgrading to this release.

Run these commands from the root of your fork. In PowerShell, keep each command on one line, including the output path after `-o`.

```powershell
curl.exe -fL "https://raw.githubusercontent.com/cxro/astro-whono/v0.4.0/scripts/export-astro-whono-settings.mjs" -o ".\export-astro-whono-settings.mjs"
node ".\export-astro-whono-settings.mjs"
```

If the project has only the legacy `site.config.mjs` and no `src/data/settings/*.json`, use these commands instead.

```powershell
node ".\export-astro-whono-settings.mjs" --include-legacy
```

Keep the generated `astro-whono-settings-backup-*.json`. After upgrading, import it at `/admin/data/` locally and run a dry run. A package marked `compatibility.dataConsoleDryRunCandidate = eligible` can be checked. The dry run determines whether it can be written.

If a dry run fails or the package is marked `needs-migration` or `legacy-only`, use `rawFiles` and `legacyRawFiles` for manual migration. The script backs up Theme Console settings only. Content, public files, and assets have separate sources.

### Fixed
- Corrected the Data Console manifest documentation to identify its fixed fields.
- Fixed inconsistent trailing slashes that caused image API 404s in the Theme and Images Consoles.
- Fixed duplicate image listing requests on the first visit and when switching directories.
- Fixed system asset filters hiding real attachments such as `src/content/**/preview-*.png`.
- Made lightbox pagination buttons discoverable by screen readers.
- Standardized `package-lock.json` tarball URLs on the official npm registry so CI installs no longer depend on an external mirror.

## [0.3.1] - 2026-03-24

### Changed
- Upgraded to Astro 6 and corresponding official packages, retaining the theme, collections, and build workflow.
- Clarified the production boundary. The admin page shows a read-only notice, and `/api/admin/settings/` is local-development only.
- Load code copy and line-number scripts only on article and Memo pages where needed.

### Fixed
- Fixed excess whitespace on the mobile home page and incorrect headings and metadata on mobile article and Memo pages.
- Fixed `npm run check:preview-admin` on Windows.
- Aligned hero and Bits avatar validation across the Theme Console, content settings, and public rendering.
- Fixed an injection risk while loading the initial settings into the local Theme Console.
- Fixed article tables rendering incorrectly in Markdown.
- Documented font subset build dependencies and steps. A missing `pyftsubset` now produces installation instructions.

## [0.3.0] - 2026-03-21

This release improved tag browsing, list search, and Bits navigation, and made the local Theme Console more reliable.

### Added
- Added a tag picker to `/archive/` with paginated static results for each tag.
- The home page introduction can link directly to tag browsing. Bits gained year filters and more detailed search results.
- Added Theme Console toggles for article word counts and estimated reading time.
- Added a year filter and improved search results on `/bits/`.

### Changed
- List search works on archive tag pages. Year groups collapse when no entries match.
- Added clearer descriptions to `/archive/` and `/essay/` for search engines and sharing.
- Paginated Bits and added highlighted search hits, snippets, keyboard controls, and direct links to matching entries.
- Unified article routes and slug rules to prevent collisions with `tag/` and `page/`.
- Moved Markdown smoke checks to dedicated fixture pages. Added `npm test` and lightweight regression coverage so replacing sample content in a fork does not cause unrelated CI failures.

### Fixed
- Fixed the archive tag picker without JavaScript and corrected tag display on result pages.
- Fixed filtering on archive and essay lists, dates across time zones, and stale search indexes in development.
- Kept Bits search and year filters in sync, fixed image previews with special characters, and removed a small layout shift when using the search box.
- Fixed Theme Console configuration caching, validation feedback, and ordering after manual JSON edits.
- Invalid archive tags now stop the build with a diagnostic instead of producing incorrect routes or statistics.


## [0.2.0] - 2026-03-13
This release introduced a local Theme Console to help people configure a fork or fresh clone.

### Added
- Added `/admin/` in development for site titles and descriptions, footer copyright, the home introduction, navigation, social links, page titles and subtitles, and the default Bits author.
- Added display settings for the reading-mode entry, code line numbers, and sidebar divider.
- Added independent visibility, ordering, and navigation ornament controls for the home introduction and sidebar.
- Added local settings persistence. The first save generates `src/data/settings/*.json`, and the theme can still read older configuration.

### Changed
- Connected the home page, sidebar, footer, and About page to Theme Console settings.
- Added custom hero images and configurable section titles and subtitles.
- Built-in and custom social links share a display order in the console and on the site.
- Kept production `/admin/` read-only and excluded it from the sitemap.
- Updated the release baseline and upgraded dependencies with security fixes.
- Reduced empty space above the fold when both the hero and introduction are hidden.
- Load Theme Console styles only on `/admin/` to reduce public HTML and CSS.
- Reduced repeated inline styles across public pages. Articles and Bits load page-specific styles that browsers can cache.
- Moved Home, About, and Memo styles into page-specific files and kept common styles together for easier customization.
- Prioritized critical home page styles and font declarations before shared styles to improve the first render.
- Load the Bits draft dialog and scripts on the first click of **New bit**.

### Fixed
- Fixed errors on the first visit to `/admin/` and intermittent settings save failures in development.
- Fixed layout shifts when hiding the sidebar divider. Improved save errors and API validation feedback.
- Prevented duplicate positions across built-in and custom social links by normalizing order and limiting available positions.
- Fixed custom social link names being overwritten on save. Built-in links keep their platform name and unclassified links use “Website”.
- Fixed duplicate base paths in archive and essay search index URLs on subpath deployments.
- Home page font declarations now respect `BASE_URL`, avoiding 404s and unnecessary font swaps on subpath deployments.
- Fixed single-image Bits cards failing to open the lightbox. Cards with one or several images now share the same controls.
- Improved expanded-state semantics and focus management for author settings in the Bits draft dialog.
- Fixed article and pagination routes under `/archive/{slug}/` and `/essay/{slug}/` becoming unavailable in development with server output enabled.
- Article lightboxes can now be opened from the keyboard and return focus to their trigger on close.
- Invalid language settings entered by hand now fall back to a valid default for `<html lang>`.


## [0.1.1] - 2026-02-07
This release improved search, image previews, multi-image Bits, and static deployment settings.

### Added
- Added a sitemap and build-time `robots.txt` with sitemap discovery when `SITE_URL` is configured.
- Added a shared lightbox for articles and `/bits/`.
- Added static search with on-demand indexes to `/archive/` and `/essay/`.
- Added lightweight image previews and Markdown examples to `/bits/`.
- Added per-bit author overrides and author inputs in the draft generator.
- Added basic deployment configuration for Cloudflare Pages and Netlify.

### Changed
- Added sanitization to the Markdown renderer to improve XSS protection while retaining the supported writing formats.
- Bits now render short posts in full and show excerpts for longer posts.
- Added search fields and match counts to the archive and essay lists.
- Improved multi-image Bits, including thumbnails, mobile grids, and the `+N` indicator.
- Optimized the home hero through `astro:assets` and adjusted its loading priority for LCP.
- Switched to self-hosted font subsets to reduce the initial font download.
- Consolidated the archive at `/archive/`, redirected `/essay/`, and replaced `/kids/` with `/memo/`.

### Fixed
- Fixed unresponsive `+N` controls on multi-image Bits.
- Fixed lightboxes overlapping other content or appearing before they were opened.
- Aligned slug filtering between lists and article pages to prevent 404s.
- Corrected a misleading sitemap comment in `robots.txt`.

### Maintenance
- Updated response headers, build parameters, and dependency management for deployments.
- Added `npm run audit:prod` to CI.
- Consolidated icon, path, and content helpers to reduce duplicate code.


## [0.1.0] - 2026-01-28 (Pre-release)
This prerelease established code blocks, callouts, search, mobile interactions, and reading features.

### Added
- Added code block toolbars with language labels, line numbers, and copying.
- Added Markdown callouts with consistent markup and styling.
- Added figures and captions for illustrated articles.
- Added a Bits search index and search feedback.
- Added a directory for client-side search, theme, and reading-mode scripts.
- Added a back-to-top button on phones and tablets.
- Added previous and next navigation on article pages.
- Added aggregate verification commands for local development and CI.

### Changed
- Reworked code block markup and CSS variables to improve line numbers and copying.
- Documented callouts and figures in the Markdown guide and README.
- Reorganized global typography, stylesheet entry points, and import order.
- Changed Bits search to load JSON on demand and added excerpts.
- Moved theme, reading mode, and search scripts into TypeScript modules.
- Refined mobile breakpoints and interactions for navigation, lists, images, and toolbars.
- Revised icon usage and documentation structure.

### Fixed
- Improved plain-text code block readability in dark mode.
- Fixed clipped code language icons.
- Fixed the position of the reading-mode exit button.
- Fixed broken backgrounds on wrapped inline code.
- Fixed long lines causing horizontal scrolling on small screens.

### Maintenance
- Added type checking and development dependencies.
- Organized stylesheet and script entry points for future releases.


## Prerelease history
These notes cover development before `0.1.0`, grouped by theme feature.

### Added
- Built the initial Astro theme with a fixed sidebar and content area.
- Introduced the `essay`, `bits`, and `memo` collections.
- Added the base routes `/`, `/archive/`, `/essay/`, `/bits/`, `/memo/`, and `/about/`.
- Added RSS links and the Bits draft generator.
- Added dark mode and reading mode.
- Added a minimal callout component with consistent output.

### Changed
- Refined callout structure, icons, and styles.
- Adjusted the color palette, quotations, and code block typography for dark mode.
- Standardized list page headers around a title and subtitle.
- Improved article image presentation, table-of-contents spacing, and sidebar interactions.
- Aligned navigation and hover feedback across the theme.

### Fixed
- Fixed early type-checking errors, documentation paths, and quotation styles.
- Fixed code block backgrounds and highlighting in dark mode.
- Cleaned up unused styles and remaining presentation issues.


[Unreleased]: https://github.com/cxro/astro-whono/compare/v0.6.0...HEAD
[0.6.0]: https://github.com/cxro/astro-whono/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/cxro/astro-whono/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/cxro/astro-whono/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/cxro/astro-whono/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/cxro/astro-whono/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/cxro/astro-whono/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/cxro/astro-whono/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/cxro/astro-whono/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/cxro/astro-whono/releases/tag/v0.1.0
