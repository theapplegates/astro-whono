---
title: Admin Console Quick Start
description: Find your way around the local astro-whono Admin Console.
badge: Guide
date: 2026-04-24
updatedAt: 2026-08-10
tags: [ "Admin Console", "Guide" ]
draft: false
---

<cloudinary-picture
  src="assets/images/portraits-of-modern-dairy-bT1brkJbOgQ-unsplash"
  alt="A pretty cowgirl"
  width="5464"
  height="8192"
  devices="1200|40|original,992|60|16:9,768|70|4:3,0|100|1:1"
  breakpoints="50, 260, 393, 511, 667, 682, 722, 914, 984, 987, 1000"
  picture-class="responsive-picture"
/>


<cloudinary-picture
  src="assets/images/vaclav-pechar-d93fZPCQPCo-unsplash"
  alt="Olden days. Fun"
  width="4000"
  height="6000"
  devices="1200|40|original,992|60|16:9,768|70|4:3,0|100|1:1"
  breakpoints="50, 237, 363, 440, 515, 573, 627, 695, 746, 797, 830, 847, 929, 988, 997, 1000"
  picture-class="responsive-picture"
/>




After you fork, clone, or self-host the theme, open `/admin/` to manage your site and its content locally.

Saving in the console writes to the configuration and content files in your repository. Use Git to review a diff or restore an earlier version.

:::note[Local development]
The Admin Console writes files only while the development server is running.<br>
A production build can expose a read-only site overview. The `/api/admin/*` routes serve the local console only.
:::

## Quick start

Start the project locally.

```bash
npm install
npm run dev
```

The development server normally runs at `http://localhost:4321/`. If you use a different port, substitute it for `4321`.

| Route | Page | What you can do |
| :---: | :---: | :--- |
| `/admin/` | Site Overview | Check site statistics, content types, and recent posts |
| `/admin/theme/` | Theme Console | Edit site details, sidebar navigation, and page text |
| `/admin/content/` | Content Console | Write, preview, and manage posts |
| `/admin/images/` | Images Console | Browse images and copy paths |
| `/admin/data/` | Data Console | Import and export theme settings for backups or migrations |

## Console pages

### 📈 Site Overview

[Site Overview](/admin/) shows content counts and recent updates. In development, it also links to the other consoles.

To share this page with visitors, make the admin overview public in the Theme Console.

### 🛠️ Theme Console

Use the Theme Console to configure the site after forking or cloning it.

See the [Theme Console guide](/archive/theme-console-guide/).

### 📝 Content Console

Use the Content Console to write, preview, and maintain your site’s content in one place.

See the [Content Console guide](/archive/content-console-guide/).

### 🖼️ Images Console

Browse local and cloud images, inspect their details, and copy paths or URLs for use in settings or articles.

For object storage setup and verification, see the [Content Console guide](/archive/content-console-guide/).
To replace a local image, put the new file in the appropriate project directory, then select it or enter its path.

### 📤 Data Console

Export theme settings to back them up or migrate them. To import a snapshot, run the preflight check and review the changes before confirming.

Snapshots contain configuration managed by the Theme Console. Your articles live in their own Markdown files.

---
If you have an idea for the Admin Console, open an issue.
