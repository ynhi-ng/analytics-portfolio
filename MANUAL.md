# Manual: analytics-portfolio (the website)

How the site works, how to change it, and what the code is doing.

Live site: https://ynhi-ng.github.io/analytics-portfolio/

## 1. The big picture

The site is built with **Jekyll**, a tool that turns text files into web pages.
You edit files, push them to GitHub, and **GitHub Pages** builds the site for you.

| Language | What it does here |
|---|---|
| Markdown (`.md`) | Writing: headings, paragraphs, lists |
| HTML | The structure of a page |
| CSS | How it looks: colour, size, spacing |
| Liquid (`{{ }}` and `{% %}`) | Fills in content and repeats things |
| YAML (between `---` lines) | Settings for a file |

## 2. Where things live

| To change | Edit |
|---|---|
| Home page words | `index.html` |
| Flowers and sparkles | `_includes/decorations.html` |
| The girl with glasses | `_includes/avatar.html` |
| About | `_pages/about.md` |
| What I contribute | `_pages/contribute.html` |
| Projects page layout | `_pages/projects.html` |
| One project | `_projects/<name>.md` |
| Posts | `_posts/` |
| Menu | `_data/navigation.yml` |
| Contacts, resume, site title | `_config.yml` |
| Colours, fonts, spacing | `assets/css/main.css` |
| Frame shared by every page | `_layouts/default.html` |

`prototype/` is your local design sketchpad. It is not published or tracked by git.

## 3. How to publish a change

Run these in Terminal, one at a time.

```bash
cd "$HOME/Documents/DataScience Portfolio/analytics-portfolio"
```

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "Say what you changed"
```

```bash
git push
```

Wait a few minutes, then reload the site with **Cmd+Shift+R**.

If the page doesn't change, look at the repository's **Actions** tab on GitHub. A red
cross means the build failed, and the log names the file.

**Undo your last published change:**

```bash
git revert HEAD
```

```bash
git push
```

## 4. Common changes

### Add your email and resume
In `_config.yml`:

```yaml
contact_email: "you@example.com"
resume: "/assets/resume.pdf"
```

Save the PDF as `assets/resume.pdf`. Both become public, so remove your phone number
and home address from the resume.

### Add a post
Create `_posts/YYYY-MM-DD-short-title.md`:

```markdown
---
title: "My post title"
excerpt: "One sentence shown on the Posts page."
categories:
  - statistics
---

## First heading

Your text.
```

A post dated in the future is not shown until that date.

### Publish a draft
Files in `_drafts/` are not shown on the site (but anyone can read them in the public
repository). To publish one, move it into `_posts/` and add the date to its name:

```bash
mkdir -p _posts
git mv _drafts/statistics-foundations.md _posts/2026-12-27-statistics-foundations.md
```

Change the date to the day you publish. If `git mv` says the file is not tracked, run
`git add _drafts` first.

### Add a project
Copy a file in `_projects/` and change the top block:

```yaml
title: "Project name"
question: "The question it answers?"
tags: ["Analysis", "Python"]
tools: "Python, pandas"
visual_image: /assets/images/projects/my-picture.png
repo_url: "https://github.com/..."
colour: "#9bb89a"
order: 7
```

`order` sets its position on the Projects page. Put the picture in
`assets/images/projects/`. A shape of 8:5 (such as 1600 × 1000) fits best.

### Change the menu
Edit `_data/navigation.yml`. Each entry has a `title` and a `url`. The `url` must match
the `permalink` at the top of that page.

## 5. Changing the look (CSS)

A CSS rule says *which elements* and *what to do to them*:

```css
.hello h1 { font-size: 1.8rem; }
```

This means: headings (`h1`) inside anything with the class `hello` use this size.

| You want to change | Find in `main.css` |
|---|---|
| Page background colours | `.frame` |
| Outer border colour | `body` |
| Menu bar | `.pill` |
| Home greeting | `.hello` |
| White reading card | `.paper` |
| Project grid and cards | `.gallery`, `.card`, `.picture` |
| Tags | `.tags` |
| Contribute cards | `.offer` |
| Phone layout | the `@media (max-width: ...)` blocks |

Colours are **hex codes** such as `#f3a6c0`. Text colour is `#2b2a45`.

**Stop the home page movement:** delete the `animation: ...;` part from `.flower`,
`.sparkle`, `.hello .bubble` and `.eyes`.

**Fewer flowers:** each `<svg class="deco ...">` line in `decorations.html` is one
shape. `left` and `top` are its position as a percentage; `width` is its size.

## 6. Reading the Liquid

From `_pages/projects.html`:

```liquid
{% assign projects = site.projects | sort: "order" %}
{% for project in projects %}
  <h2>{{ project.title }}</h2>
{% endfor %}
```

1. Take all projects and sort them by `order`.
2. Repeat the middle part once per project.
3. `{{ }}` prints a value.

`{% if ... %} ... {% endif %}` shows something only when a condition is true. The email
link and the home-only contacts work this way. Every `for` needs an `endfor`, and every
`if` needs an `endif`.

## 7. Exercises, easiest first

1. Change the welcome bubble text in `_layouts/home.html`.
2. Change one tag colour: the `colour` line in a project file.
3. Add a flower by copying a line in `decorations.html`.
4. Add a fifth card to `contribute.html`.
5. Write a post.

Make one change at a time, publish it, and check it before the next.

## 8. Previewing on your computer (optional)

Jekyll is not installed on this Mac, so changes are checked on the live site. Installing
it needs a newer Ruby than the one that comes with macOS. The official guide is at
https://jekyllrb.com/docs/installation/macos/. After installing, run `bundle install`
then `bundle exec jekyll serve`.

## Learn more

- HTML and CSS: https://developer.mozilla.org/en-US/docs/Learn
- Jekyll: https://jekyllrb.com/docs/
- Liquid: https://shopify.github.io/liquid/
