# Yurii Potsiluienko – Portfolio Website

This is my personal portfolio website, hosted for free on GitHub Pages. It shows who I am, my skills, and my hardware/embedded projects.

Live site: https://yurii-potsiluienko.github.io

This README is mainly a reference for me, so I remember how everything works.

---

## Quick reference

| I want to…                        | Edit this                                       |
| --------------------------------- | ----------------------------------------------- |
| Change my name, tagline, status   | `_data/profile.yml`                             |
| Change skills shown on the page   | `_data/skills.yml`                              |
| Add or edit a project             | `_projects/<project>.md`                        |
| Change links (resume, LinkedIn…)  | `_config.yml`                                   |
| Change my profile photo           | replace `_static/img/profile.jpg`               |
| Add a project screenshot          | `_static/img/projects/`                         |
| Change colors / styling           | `_static/css/style.css`                         |
| Change page structure (header etc)| `_includes/` and `_layouts/`                    |
| Change the home page sections     | `index.html`                                    |

---

## How the site works (Jekyll in 2 minutes)

This site is built with **Jekyll**, a static site generator. Jekyll takes source files and turns them into plain HTML.

1. You write **Markdown** (`.md`) or **HTML** files, plus **YAML** data files (`.yml`).
2. Pages use **Liquid** template tags to insert data, e.g. `{{ site.title }}` or loops like `{% for ... %}`.
3. Jekyll combines them with **layouts** and **includes** to produce the final HTML in `_site/`.
4. GitHub Pages runs this build automatically every time you push to the repo.

Key Jekyll ideas used here:

- **Front matter**: the block between `---` lines at the top of a file. It holds variables for that file (e.g. `title`, `layout`).
- **Layouts** (`_layouts/`): the outer HTML shell (head, header, footer). `default.html` is the only one, and it wraps every page. `{{ content }}` is where each page's content goes.
- **Includes** (`_includes/`): reusable HTML chunks. Pulled into a page with `{% include name.html %}`.
- **Data files** (`_data/`): YAML files available as `site.data.<filename>`. For example, `_data/profile.yml` is read as `site.data.profile.name`.
- **Collections** (`_projects/`): a group of similar items. Each `.md` file is one project. The `projects` collection is defined in `_config.yml` with `output: false`, so Jekyll does **not** generate a separate page for each project. The projects are only shown as cards on the home page.
- **Site variables** (`_config.yml`): global settings, read as `site.<name>` (e.g. `site.github_url`).
- **Static files** (`_static/`): images, CSS and JS. Listed under `include:` in `_config.yml` so Jekyll copies them to the output.

### Important: Liquid inside HTML comments

Liquid runs **even inside HTML comments** (`<!-- -->`). If you comment out code that contains `{{ }}` or `{% %}`, it can still run and may break the build. To safely comment out Liquid, wrap it in a Liquid comment:

```liquid
{% comment %}
  <a href="{{ project.url }}">Read more</a>
{% endcomment %}
```

---

## Repository structure

```
.
├── _config.yml          # Site-wide settings: title, URL, links, collections
├── index.html           # Home page (pulls in hero, skills, projects)
├── favicon.ico          # Browser tab icon
│
├── _layouts/
│   └── default.html     # Page shell: <head>, header, footer, Bootstrap CDN links
│
├── _includes/           # Reusable HTML pieces
│   ├── header.html      # Top navbar + dark mode toggle
│   ├── hero.html        # Photo, name, tagline, social buttons
│   ├── skills.html      # Skill cards (from _data/skills.yml)
│   ├── projects.html    # Project section (loops over _projects)
│   ├── project-card.html# One project card
│   ├── about.html       # About section (see note below)
│   └── footer.html      # Footer with links
│
├── _data/               # Editable content as YAML (no HTML needed)
│   ├── profile.yml      # Name, tagline, status, about text, etc.
│   └── skills.yml       # Skill categories and items
│
├── _projects/           # One Markdown file per project
│   └── *.md
│
├── _static/             # Assets copied as-is to the site
│   ├── css/style.css    # Custom styles
│   ├── js/              # theme.js (dark mode), umami-tracking.js (analytics)
│   └── img/
│       ├── profile.jpg
│       ├── favicon/     # Favicon sizes used in the layout
│       └── projects/    # Project screenshots (+ water-alarm/ subfolder)
│
├── _site/               # Generated output. Do NOT edit. Git-ignored.
└── .jekyll-cache/       # Build cache. Git-ignored.
```

Files starting with `_` (like `_data`, `_projects`) are **not** copied to the site as pages. They are only used as source material.

---

## How to add or change content

### Change my personal info (name, tagline, status)

Edit [`_data/profile.yml`](_data/profile.yml):

- `name`: used in the header and footer
- `greeting`, `tagline`, `current_status`: the hero text on the home page
- `availability`, `focus`, `notes_summary`: used in the About section
- `about_paragraphs`: list of About paragraphs. Each item starts with `- >` (folded text)
- `avatar`: path to profile photo

YAML tips: keep indentation with spaces (no tabs). Text after `- >` on new indented lines is joined into one paragraph.

### Change skills

Edit [`_data/skills.yml`](_data/skills.yml). Each `- category:` block becomes one card:

```yaml
- category: "Software"
  emoji: "💻"
  items:
    - "Python"
    - "C / C++"
```

- Add a new card by copying a block and changing the text.
- Each item shows as a grey badge.

### Add a new project

1. Add a screenshot to `_static/img/projects/` (e.g. `my-new-project.png`).
2. Create `_projects/my-new-project.md`:

```markdown
---
title: My New Project
subtitle:
summary: One or two sentences describing the project.
image: /_static/img/projects/my-new-project.png
skills:
  - Arduino
  - C++
repo_url: https://github.com/yurii-potsiluienko/my-new-project
order: 5
---
```

Field notes:

- `title`, `summary`: required for a useful card.
- `subtitle`: optional small text above the title. Leave it empty if not needed.
- `image`: path starting with `/_static/...`. If omitted, no image is shown.
- `skills`: grey badges on the card. Optional.
- `repo_url`: adds a "GitHub Repo" link on the card. Optional.
- `order`: controls the sort order on the home page. **Lower number = shown first.** Keep each value unique (the current projects use 1–5), so the order stays predictable.

The card is added to the home page automatically. No other file needs editing.

### Remove a project

Delete its `.md` file from `_projects/` and optionally its screenshot from `_static/img/projects/`.

### Change links (resume, LinkedIn, GitHub, email)

Edit [`_config.yml`](_config.yml):

```yaml
resume_url: "https://..."
linkedin_url: "https://..."
github_url: "https://github.com/..."
email_address: "..."
```

These are used in the header, hero buttons, and footer. Leave a value empty or delete the line to hide that link.

**Note:** `_config.yml` changes are only picked up after a rebuild. Restart `jekyll serve` if you run it locally.

### Change the profile photo

Replace `_static/img/profile.jpg` with a new file of the same name (or change `avatar` in `_data/profile.yml`).

### Change the look (colors, spacing)

Custom styles are in [`_static/css/style.css`](_static/css/style.css). The page uses **Bootstrap 5.3** (loaded from a CDN) and **Bootstrap Icons**. Many utility classes like `mt-4`, `text-primary`, `d-flex` come from Bootstrap, so check the Bootstrap docs before writing custom CSS.

Dark mode is handled by `_static/js/theme.js`, which is the only theme script loaded by the layout. The choice is saved in `localStorage`.

### Change the home page section order

Edit [`index.html`](index.html). It just includes the sections in order:

```liquid
{% include hero.html %}
{% include skills.html %}
{% include projects.html %}
```

Reorder or remove lines to change what appears.

---

## Analytics

This site uses [Umami](https://umami.is/) for privacy-friendly analytics. Umami doesn't use cookies and doesn't collect personal data. It only counts page views and the link clicks listed below.

### Tracked events

Clicks on these links are sent as custom events. The events are matched by the link's URL, so any link to one of these URLs is tracked wherever it appears on the page.

| Link | Event name |
| --- | --- |
| Resume (`resume_url`) | `Resume Opened` |
| LinkedIn (`linkedin_url`) | `LinkedIn Profile Click` |
| GitHub (`github_url`) | `GitHub Profile Click` |
| Email (`mailto:` + `email_address`) | `Email Click` |

The URLs come from [`_config.yml`](_config.yml). The event names are set in the JSON block in [`_layouts/default.html`](_layouts/default.html), and the click handler is in [`_static/js/umami-tracking.js`](_static/js/umami-tracking.js).

To track a new link, add its URL and event name to that JSON block. Don't add `data-umami-event` attributes to the HTML.

### Opting out in your browser

To stop your own visits from being tracked in a specific browser, run this in the browser console on the site:

```js
localStorage.setItem('umami.disabled', 1);
```

To turn tracking back on in that browser, run:

```js
localStorage.removeItem('umami.disabled');
```

The setting applies only to the browser where you run it.

---

## Notes and known quirks

- **About section is hidden.** `_includes/about.html` exists, but `index.html` does not include it, and the "About" link in `header.html` is commented out to match. To show About again, add `{% include about.html %}` to `index.html` (e.g. above the skills include) and uncomment the nav link in `header.html`.
- **Project pages are disabled.** The `projects` collection has `output: false`, so there are no individual project pages. The card's "Read More" link is commented out in `project-card.html`. To enable project pages, set `output: true` in `_config.yml`, add `layout: default` to each project's front matter, and uncomment the link.
- **Stale `_site/` folder.** It is generated output and ignored by git. It may contain old pages (e.g. `_site/projects/`). Ignore it. Rebuilding will refresh it.
- **Dark mode toggle** is in the header. Its state is saved in the browser.
- **Fonts and CSS** load from Google Fonts and jsDelivr CDNs, so an internet connection is needed to see the styles correctly.

---

## Running the site locally (optional)

There is no `Gemfile`, so you use your installed Jekyll directly.

```bash
# One-time setup (needs Ruby installed)
gem install jekyll

# From the repo folder: build and serve with live reload
jekyll serve
```

Then open http://localhost:4000. Stop the server with `Ctrl+C`.

To only build the site without serving it:

```bash
jekyll build
```

If something breaks after a change, check the terminal output for the file and line number of the error.

---

## Deploying

GitHub Pages deploys automatically on every push to the default branch:

```bash
git add .
git commit -m "Update projects"
git push
```

Wait a minute or two, then refresh the live site. If the site does not update, check the **Actions** or **Settings → Pages** tab on GitHub for build errors.

**Common cause of build failures:** a typo in YAML front matter or Liquid tags (`{{ }}`, `{% %}`) that Jekyll cannot parse. Check the error message on the GitHub Pages build.

---

## Troubleshooting

| Problem                                  | Likely fix                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| Change not showing up                    | Hard refresh (`Ctrl+Shift+R`), or wait for the GitHub Pages build          |
| Image is broken                          | Check the path starts with `/_static/...` and the file name matches exactly (case-sensitive) |
| Project missing from home page           | Check the `.md` file is in `_projects/` and has `---` front matter lines   |
| Project cards in wrong order             | Adjust `order` numbers in the project front matter                         |
| YAML error                               | Check indentation (spaces only) and quotes                                 |
| Build fails with Liquid error            | Look for `{{` or `{%` in a comment or text that isn't valid Liquid        |
| Styles look broken locally               | Check internet connection (Bootstrap is loaded from a CDN)                 |

---

## Useful links

- Jekyll docs: https://jekyllrb.com/docs/
- Liquid template language: https://shopify.github.io/liquid/
- GitHub Pages docs: https://docs.github.com/en/pages
- Bootstrap 5.3 docs: https://getbootstrap.com/docs/5.3/
- Bootstrap Icons: https://icons.getbootstrap.com/
- Kramdown (Markdown engine used here): https://kramdown.gettalk.org/
