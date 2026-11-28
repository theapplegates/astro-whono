---
title: Markdown Formatting Guide
description: Examples of headings, lists, code, tables, quotations, and other Markdown features in Whono
date: 2026-01-15
updatedAt: 2026-11-05
badge: Example
tags: [ "Markdown", "Typography" ]
draft: false
---

This article demonstrates the Markdown formats supported by the theme.

This first paragraph appears in the list preview.
<!-- more -->
The article continues after the excerpt break.

## Text formatting

This is ordinary text. **This is bold**, *this is italic*, and ***this is bold italic***. Use ~~strikethrough~~ for text that no longer applies.

Wrap inline code in backticks, like `const hello = 'world'`. This works well for variable names and commands.

## Quotations

> The value of a design extends beyond the moment it is built. Good design stands the test of time and keeps its character and usefulness as the years go by.

A quotation can span several paragraphs.

> The first paragraph of a quotation.
>
> A second paragraph in the same quotation.

To credit the source, put `<cite>` on the last line inside the blockquote.

> The value of a design extends beyond the moment it is built.
>
> <cite>— Dieter Rams</cite>

Use `blockquote.pullquote` for a pull quote.

<blockquote class="pullquote">
  You hated those people and fought them for so long that in the end you became like them. No ideal in this world is worth such a fall.
  <cite>— One Hundred Years of Solitude</cite>
</blockquote>

## Callouts

Use `note`, `tip`, `info`, or `warning` to add a callout. Start with a short directive, or use HTML to control the markup.

~~~md
:::note[Heading]
This is the body.
:::
~~~

For finer control, write the HTML directly.

~~~html
<div class="callout note">
  <p class="callout-title" data-icon="none">Heading</p>
  <p>This is the body.</p>
</div>
~~~

Icon options
- Each type supplies its own icon. You can omit `<span class="callout-icon">`.
- Set `data-icon="none"` on `.callout-title` to hide the icon.
- Set an attribute such as `data-icon="✨"` for a custom icon.

### Callout examples

These examples show different callout types, titles, and body content as a reader sees them.

:::note
A note can have no title.
:::

:::note[A note with a title]
An ordinary paragraph inside a note.
:::

:::tip[Tip]
Include inline code such as `npm run dev`, emphasis, or a [link](https://astro.build).
:::

:::info[Info]
```ts
const hello = 'world';
```
:::

:::warning[Warning]
> A callout can hold a quotation.
>
> The quotation can have multiple paragraphs.
:::

The general form is shown below.

~~~text
:::type[Optional title]
Body text
:::
~~~

The supported callout types are `note`, `tip`, `info`, and `warning`. Unknown types such as `:::foo[...]` fall back to a note. The next section covers the separate `details` and `spoiler` directives.

## Highlights, spoilers, and collapsible sections

Use `==text==` to ==draw attention to a phrase==.

Use `:spoiler[text]` to hide a detail until the reader selects it. At the end of the story, :spoiler[he was still waiting in the same place]. For a whole paragraph, use a block.

:::spoiler
This whole paragraph stays blurred until selected. Use it for an answer, an Easter egg, or a plot twist.
:::

Use `:::details[Heading]` for material the reader can expand on demand.

:::details[When should I use a collapsible section?]
FAQs, extra notes, and longer examples can be tucked away to keep the main text easy to read.
:::

:::details[Open by default]{open}
Add `{open}` after the title to expand the section when the page loads.
:::

Syntax at a glance

~~~md
==Highlighted text==

:spoiler[Inline spoiler]

:::spoiler
A whole paragraph under a spoiler
:::

:::details[Heading]{open}
Collapsible content
:::
~~~

Notes
- Spoilers hide text visually. Anyone can read the page source, so keep passwords and other secrets out of them. Spoiler text is excluded from excerpts and search results.
- A double equals sign between letters or digits, as in `a==b`, does not create a highlight. Wrap code in backticks.
- Bits support highlights and spoilers. Bits over 180 characters show a plain-text excerpt, with highlights removed and spoilers replaced by “[Hidden content]”.

## Lists

### Bulleted lists

- First item
- Second item
  - Nested item A
  - Nested item B
- Third item

### Numbered lists

1. Prepare the project
2. Install dependencies
3. Run the project
   1. Development mode
   2. Production build

### Task lists

- [x] Finish the design
- [x] Build the home page
- [ ] Write the documentation
- [ ] Publish the site

## Code blocks

The toolbar shows the language, line count, and a copy button. Line numbers are on by default.

### JavaScript

```javascript
// A simple JavaScript example
const greeting = 'Hello, World!';

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55
```

### Python

```python
def quick_sort(arr):
    """Sort an array using quicksort."""
    if len(arr) <= 1:
        return arr
    
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    
    return quick_sort(left) + middle + quick_sort(right)

# Example
numbers = [3, 6, 8, 10, 1, 2, 1]
print(quick_sort(numbers))
```

### CSS

```css
.card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}
```

### Shell

```bash
# Install dependencies and start the development server
npm install
npm run dev

# Build for production
npm run build
```

## Tables

| Feature | Status | Notes |
|:----:|:----:|:----:|
| Responsive layout | ✅ | Adapts to mobile screens |
| Dark mode | 🚧 | In development |
| RSS feeds | ✅ | Multiple feeds supported |
| Internationalization | ❌ | Planned |

## Links and images

This [external link](https://astro.build) opens in a new tab.

### Figure / Caption

**Example A. An image with a caption**

<figure class="figure">
  <img src="/images/archive/demo-archive-01.webp" alt="Example of a captioned image" />
  <figcaption class="figure-caption">A short description beneath the image.</figcaption>
</figure>

**Example B. An image without a caption**

<figure class="figure">
  <img src="/images/archive/demo-archive-02.webp" alt="Example without a caption" />
</figure>

**Example C. A picture element with an optional caption**

<figure class="figure">
  <picture>
    <source srcset="/images/archive/demo-archive-03.webp" type="image/webp" />
    <img src="/images/archive/demo-archive-02.webp" alt="Example image inside a picture element" />
  </picture>
  <figcaption class="figure-caption">A caption for the picture element.</figcaption>
</figure>

> The theme gives `img` and `picture` the same appearance. Use `picture` to offer several versions of an image so the browser can choose a smaller image on mobile, a larger one on desktop, or a format such as WebP or AVIF. Use `img` if one file is enough.

### Gallery

**Example. Two images with optional captions**

<ul class="gallery">
  <li>
    <figure>
      <img src="/images/archive/demo-archive-01.webp" alt="First gallery example" />
      <figcaption>Optional caption for the first image.</figcaption>
    </figure>
  </li>
  <li>
    <figure>
      <img src="/images/archive/demo-archive-02.webp" alt="Second gallery example" />
      <figcaption>Optional caption for the second image.</figcaption>
    </figure>
  </li>
</ul>

## Horizontal rule

Some text above the rule.

---

More text below the rule.

## Math and special characters

Common mathematical symbols include π ≈ 3.14159 and e ≈ 2.71828.

Special characters include © 2026 · ™ · ® · € · £ · ¥ · → · ← · ↑ · ↓.

## A sample paragraph

> The best way to predict the future is to invent it. — Alan Kay

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.

## Mixed formatting

A paragraph can combine **bold text**, *italics*, `code`, and [a link](/). Mix them wherever they help a reader follow the text.

---

If you find a rendering problem with any of these examples, please open an issue.
