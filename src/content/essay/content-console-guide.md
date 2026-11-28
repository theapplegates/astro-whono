---
title: Content Console Guide
description: Manage drafts, search posts, upload images, preview edits, and download or remove content in the local Content Console.
badge: Guide
date: 2026-06-13
updatedAt: 2026-08-10
tags: [ "Content Console", "Guide" ]
draft: false
---

The Content Console manages the writing on your site while the local development server is running.

Open `/admin/content/` to browse, search, edit, and preview Essays, Bits, Memo, and About. You can also create drafts, download source files, and delete entries without editing frontmatter by hand.

:::note[Development only]
The console and its editors are available in development. The production site shows a local-development notice without loading content data or editors. The `/api/admin/content/*` endpoints serve the local console only.
:::

## Start the console

Start the project locally.

```bash
npm install
npm run dev
```

By default, the server runs at `http://localhost:4321/`. Once it starts, open the following address.

```text
http://localhost:4321/admin/content/
```

If you use a different port, replace `4321` with that port.

The console reads files directly from `src/content/**`. Creating, saving, and deleting entries changes those files in your repository. Uploaded images go into the project or your configured S3-compatible storage.

## Image uploads and cloud storage

By default, images are saved locally. You can also configure S3-compatible object storage in development.

When enabled, uploads from Essays, Memo, and Bits go to your bucket. The editor inserts the public HTTPS URL. Existing local images stay in place. Browse cloud images and copy their URLs at `/admin/images/`.

Maintainers can run `npm run smoke:cloud-images` to test a real service. Network access is opt-in. With `ASTRO_WHONO_CLOUD_SMOKE=1` and dedicated test credentials, the command uploads a test object, pages through the listing, and cleans up afterward.

### R2, MinIO, and other custom endpoints

Add these settings to `.env.local` in the project root.

```dotenv
ASTRO_WHONO_IMAGE_STORAGE=s3
ASTRO_WHONO_S3_ENDPOINT=https://your-s3-endpoint
ASTRO_WHONO_S3_REGION=auto
ASTRO_WHONO_S3_BUCKET=your-bucket
ASTRO_WHONO_S3_ACCESS_KEY_ID=your-access-key
ASTRO_WHONO_S3_SECRET_ACCESS_KEY=your-secret-key
ASTRO_WHONO_S3_PUBLIC_BASE_URL=https://your-cdn-domain
# Optional: ASTRO_WHONO_S3_PREFIX=blog
# Optional: ASTRO_WHONO_S3_FORCE_PATH_STYLE=true (default for custom endpoints)
# Optional: ASTRO_WHONO_S3_SESSION_TOKEN=temporary-session-token
```

`ASTRO_WHONO_S3_ENDPOINT` identifies the storage service. `ASTRO_WHONO_S3_PUBLIC_BASE_URL` is the public HTTPS address used in content. These can be different. Custom endpoints default to `region=auto` and path-style addressing. Set `ASTRO_WHONO_S3_FORCE_PATH_STYLE` explicitly if your provider requires it.

### Native AWS S3

For AWS S3, omit `ASTRO_WHONO_S3_ENDPOINT` and use the bucket’s actual region. AWS does not accept `auto` here.

```dotenv
ASTRO_WHONO_IMAGE_STORAGE=s3
ASTRO_WHONO_S3_REGION=us-east-1
ASTRO_WHONO_S3_BUCKET=your-bucket
ASTRO_WHONO_S3_ACCESS_KEY_ID=your-access-key
ASTRO_WHONO_S3_SECRET_ACCESS_KEY=your-secret-key
ASTRO_WHONO_S3_PUBLIC_BASE_URL=https://your-cdn-domain
# Optional: ASTRO_WHONO_S3_PREFIX=blog
# Optional: ASTRO_WHONO_S3_SESSION_TOKEN=temporary-session-token
```

Git ignores `.env.local` by default. Keep access keys, secret keys, and session tokens out of the repository.

## Content types

The four content types support different actions.

| Type | Source | Create | Edit | Delete | Filter list |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Essays | `src/content/essay/` | Yes | Yes | Yes | Yes |
| Bits | `src/content/bits/` | Yes | Yes | Yes | Yes |
| Memo | `src/content/memo/index.md` | — | Yes | — | — |
| About | `src/content/about/index.md` | — | Yes | — | — |

Essays and Bits have multiple entries. Create drafts, edit or delete individual entries, and browse paginated, filterable lists. Memo and About each have a single fixed page whose body you can edit.

## Browse, filter, and search

Open `/admin/content/` for an overview grouped by Essays, Bits, Memo, and About. Use the toolbar to narrow the list.

- Search across titles, tags, and slugs.
- Select a collection or browse all content.
- Show all statuses, published entries, or drafts only.
- Sort by most recently updated or by title.
- Filter by year.

Status, sorting, year filters, and pagination apply to Essays and Bits. Drafts are marked `[draft]`. Essays excluded from the archive are marked `[archive off]`.

Select **Edit** to open an entry. Its **More** menu offers details, a public view, a source download, and deletion where available.

## Create and edit

### Essays

Choose **New article** in Essays. Enter the title and basic details to create a draft and open the editor.

The essay editor includes the following tools.

- A CodeMirror editor with syntax highlighting themes and optional line numbers
- Editor and preview layouts with a server-rendered preview
- A frontmatter panel for publication and update dates, tags, draft status, and archive settings
- Side panels for the outline and Markdown syntax
- A toolbar for Markdown, math, emoji, images, and galleries
- Image uploads to the entry’s attachments folder, or to your cloud bucket when configured. Cloud uploads insert the returned HTTPS URL.

### Bits

Choose **New bit** in Bits and select a publication time. The console creates a draft and opens it for editing.

The Bits editor has fields for the text, metadata, and `images` rows, including uploads. Its live preview shows the same card readers see on `/bits/`.

### Memo and About

Each fixed-page editor works on the body of its page.

- Memo edits `src/content/memo/index.md` and supports inline images, a page preview, and an outline.
- About edits `src/content/about/index.md`. Friend links and FAQs use their public styling in the preview. Place `::contact-links` wherever you want the contact list to appear.

Set page titles and subtitles in the Theme Console.

## Bulk actions

Select entries in the list and open **Bulk actions**.

- **Publish** and **Move to drafts** change the selected entries’ `draft` status.
- **Download** bundles their source files in a zip archive.
- **Delete** asks for confirmation and moves the files to the trash.

Only checked entries in the current list are affected. Filter or search first to narrow the selection.

## Download and delete

- Choose **Download source file** from an entry’s **More** menu to download its Markdown.
- Choose **Delete** and confirm to move the entry’s source file to the trash.

Downloads and deletions act on source files. Deletion is available for Essays and Bits. Memo and About are fixed pages.

## Fields and writing conventions

The console follows the same rules as files edited directly under `src/content/**`. The common fields are described below. The [Markdown formatting guide](/archive/markdown-guide/) shows rendered examples.

### Essays

```yaml
title: My Post
date: 2026-01-01
draft: false
archive: true
# slug: my-post
# publishedAt: 2026-01-01T12:00:00+08:00
# updatedAt: 2026-01-02
```

`title` and `date` are required. Other fields include `tags`, `description`, `cover`, and `badge`. Use `YYYY-MM-DD` or an ISO 8601 timestamp with a time zone for `date`. Set `publishedAt` to record the exact time. `updatedAt` must be on or after `date`. By default the file path determines the slug, so `2024/my-post` becomes `2024-my-post`. A custom slug must use lowercase kebab-case, be unique among essays, and avoid the reserved values `page`, `tag`, and `rss.xml`.

An essay marked `draft: true` appears only in local development. Production lists, feeds, and the sitemap exclude it. Setting `archive: false` removes it from `/archive/` and the archive feed. Readers can still reach it from `/essay/` or its article URL.

### Bits

```yaml
date: 2026-01-01T12:00:00+08:00
tags: [Reading]
images:
  - src: bits/demo-01.webp
    width: 800
    height: 600
    alt: Example image
# author:
#   name: Alice
#   avatar: author/alice.webp
```

`title`, `tags`, `images`, and `author` are optional. For `images[].src`, use an HTTPS URL or a path relative to `public/`, such as `bits/demo-01.webp`. Omit the `public/` prefix. Local paths cannot include `..`, query strings, or fragments. Plain HTTP URLs are unsupported. Positive integer `width` and `height` values reserve space while an image loads. Use `alt` for its description. Avatars also use paths relative to `public/`, such as `author/avatar.webp`. Bits have no individual detail page, so they normally do not need a slug.

### Memo and About

Keep `src/content/memo/index.md` published. In `src/content/about/index.md`, use directives for friend links, FAQs, and contact links. Configure both pages’ titles and subtitles in the Theme Console.

### Images, excerpts, and body text

- Essay and Memo images are saved beside the content. Local Bit images go in `public/bits/`. When cloud storage is enabled, new uploads go to the configured bucket and the editor inserts HTTPS URLs. Existing images stay in place.
- Lists show an excerpt from the cleaned body text. Place `<!-- more -->` where the excerpt should end. The `description` field supplies search and Open Graph metadata.
- See the [Markdown formatting guide](/archive/markdown-guide/) for callouts, figures, galleries, formulas, and code blocks.

New essays and bits start as drafts. Save and preview them locally to check the text, images, and frontmatter before publishing.

---

## A note from the author

:::info[Why build a local console?]
The Content Console took more work than any other part of the admin area. Since writing happens locally and you already have the dev server running, why build an editor when you could just open the Markdown file?

- Some Whono users are new to frontend development. Forms and buttons let them publish without memorizing field names, directories, or formatting conventions.
- When I’m writing, I want to see how the page will read. Server-rendered previews show articles, cards, and the About page before saving, without switching browser tabs.
- Toolbar buttons insert callouts, images, galleries, math, and emoji without a trip to the documentation.
- Memo and About used to require hand edits to the source. Now both can be edited and previewed in place.

I want people to be able to maintain their writing even if they have never written code. The command line and a favorite editor still work. A full CMS would be a much larger project and is outside the current plans.
:::

### 🔜 Progress and plans

Most of the features I originally wanted are in place. For now, the focus is maintenance and refinements. Suggestions are welcome.

:::tip[Looking ahead]
Comments are planned, with Waline under consideration. Adding comments to individual essays is fairly straightforward. Bits are short posts displayed in a stream, so their comment layout needs more design work. A release may take some time.
:::

---

If you encounter unexpected content or save errors, or have an idea for the console, please open an issue.
