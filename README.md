# Resume

A clean, printable one-page resume built with **Astro** and **Bun**, deployed to GitHub
Pages.

**Live demo:** [f7cms.github.io/cv](https://f7cms.github.io/cv/)

## Features

- One JSON file holds the whole resume: `src/content/data.json`.
- "About Me" supports Markdown (bold, italic, links, paragraphs).
- Empty fields and sections are hidden, so a half-filled resume still publishes.
- Two views of the same content: the page has a photo, icons, hover effects and a "Copy" button for email and
  phone; **Download PDF** prints a one-column, ATS-friendly A4 version with every link written out.
- Font (Inter or Lora) and accent colour (Blue, Green or Ink) under `look`; fonts are bundled, nothing loads from
  Google Fonts.
- Works at the root of a domain or under a sub-path (`/<repo>/`).
- Editable in **F7CMS** through `f7cms.config.json`.

## Edit the content

Open `src/content/data.json` (or edit it in F7CMS):

| Key | What |
| --- | --- |
| `profile` | Name, job title, location, profile picture (`/images/...` from `public/`, or a full URL), `showPhoto`, `openToWork` |
| `about` | A short introduction in Markdown |
| `contact` | Email, phone, LinkedIn `url` (shown as /in/name), `links` (other profiles: GitHub, X, Behance…, shown as @handle) and website (`text` is shown, `url` is the link) |
| `experience` | Roles with company, period, location and key achievements (numbers like 40% are highlighted, `**bold**` works) |
| `education` | Schools and degrees |
| `certifications` | Certificates with the year and who issued them |
| `skills` | Technical and professional skills |
| `languages` | Languages with a level |
| `projects` | Featured projects with description, technologies (comma-separated) and an optional link |
| `look` | `font`: `inter` or `lora`; `accent`: `blue`, `green` or `ink` |

## Updates

F7CMS tells you when a new version of this template is out and shows what changed (`CHANGELOG.md`). An update
replaces only the template's own files, listed under `template.files` in `f7cms.config.json`; your content and
pictures stay as they are. If you changed one of those files yourself, F7CMS shows it and leaves it alone unless you
choose otherwise. The update is built with your content on an `f7cms/update-*` branch first and goes live only if
that build works.

## Development

Requires [Bun](https://bun.sh/) and Node.js 22.12 or newer.

```bash
bun install
bun run dev       # http://localhost:4321
bun run build     # static site in dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it with GitHub Pages
(Settings → Pages → Source: GitHub Actions).

## License

MIT
