# Resume

A clean, printable one-page resume built with **Astro**, **Tailwind CSS v4** and **Bun**, deployed to GitHub
Pages.

**Live demo:** [f7cms.github.io/resume](https://f7cms.github.io/resume/)

## Features

- One JSON file holds the whole resume: `src/content/data.json`.
- "About Me" supports Markdown (bold, italic, links, paragraphs).
- Empty fields and sections are hidden, so a half-filled resume still publishes.
- **Download PDF** button: the print layout fits the resume on paper.
- Works at the root of a domain or under a sub-path (`/<repo>/`).
- Editable in **F7CMS** through `f7cms.config.json`.

## Edit the content

Open `src/content/data.json` (or edit it in F7CMS):

| Key | What |
| --- | --- |
| `profile` | Name, job title, location and profile picture (`/images/...` from `public/`, or a full URL) |
| `about` | A short introduction in Markdown |
| `contact` | Email, phone, LinkedIn and website (`text` is shown, `url` is the link) |
| `experience` | Roles with company, period and key achievements |
| `education` | Schools and certificates |
| `skills` | Technical and professional skills |
| `languages` | Languages with a level |
| `projects` | Featured projects with description, technologies and an optional link |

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
